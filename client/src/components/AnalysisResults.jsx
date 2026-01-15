
import React from 'react';
import { motion } from 'framer-motion';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const AnalysisResults = ({ data }) => {
    if (!data) return null;

    // Animation variants
    const containerVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.8, ease: "easeOut", staggerChildren: 0.2 }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0 }
    };

    return (
        <motion.div
            className="results-container"
            initial="hidden"
            animate="visible"
            variants={containerVariants}
        >
            <div className="results-header">
                <h2 className="results-title">Market Analysis Report</h2>
                <div className="results-subtitle">Strategic Intelligence & Forecasts</div>
            </div>

            <div className="results-grid">

                {/* Demand Score */}
                <motion.div className="result-card" style={{ gridColumn: 'span 12', textAlign: 'center', border: 'none', boxShadow: 'none' }} variants={itemVariants}>
                    <div className="card-heading" style={{ border: 'none' }}>Product Demand Index</div>
                    <div className="demand-score-display">{data.product_demand?.score || 0}</div>
                    <p style={{ fontStyle: 'italic', color: 'var(--color-text-muted)', marginTop: '1rem' }}>
                        "{data.product_demand?.summary}"
                    </p>
                </motion.div>

                {/* Customer Preferences */}
                <motion.div className="result-card" variants={itemVariants}>
                    <div className="card-heading">Consumer Preferences</div>
                    <ul className="pref-list">
                        {data.customer_preferences?.map((pref, idx) => (
                            <li key={idx} className="pref-item">{pref}</li>
                        ))}
                    </ul>
                </motion.div>

                {/* Demand Trend Graph */}
                <motion.div className="result-card" style={{ height: '400px' }} variants={itemVariants}>
                    <div className="card-heading">Projected Demand Trajectory (12 Months)</div>
                    <ResponsiveContainer width="100%" height="85%">
                        <LineChart data={data.demand_trend || []}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                            <XAxis dataKey="month" stroke="#64748b" style={{ fontFamily: 'var(--font-sans)', fontSize: '0.8rem' }} />
                            <YAxis stroke="#64748b" style={{ fontFamily: 'var(--font-sans)', fontSize: '0.8rem' }} />
                            <Tooltip
                                contentStyle={{ backgroundColor: '#fff', border: '1px solid #cbd5e1', borderRadius: '8px', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)' }}
                                itemStyle={{ color: '#2563eb' }}
                            />
                            <Line
                                type="monotone"
                                dataKey="demand"
                                stroke="#2563eb"
                                strokeWidth={3}
                                dot={{ fill: '#fff', stroke: '#2563eb', strokeWidth: 2, r: 4 }}
                                activeDot={{ r: 6, fill: '#2563eb', stroke: '#fff' }}
                            />
                        </LineChart>
                    </ResponsiveContainer>
                </motion.div>

                {/* Seasonal Trends */}
                <motion.div className="result-card col-half" variants={itemVariants}>
                    <div className="card-heading">Seasonal Analysis</div>
                    <p style={{ lineHeight: '1.7', color: 'var(--color-text-main)' }}>{data.seasonal_trends}</p>
                </motion.div>

                {/* Marketing Strategy */}
                <motion.div className="result-card col-half" variants={itemVariants}>
                    <div className="card-heading">Strategic Recommendations</div>
                    <p style={{ lineHeight: '1.7', color: 'var(--color-text-main)' }}>{data.marketing_advice}</p>
                </motion.div>

            </div>
        </motion.div>
    );
};

export default AnalysisResults;
