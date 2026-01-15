
import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Layout from '../components/Layout';
import axios from 'axios';
import { motion } from 'framer-motion';

const ForecastPage = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const { data: analysisResult, formData: startupData } = location.state || {};

    const [forecast, setForecast] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');


    useEffect(() => {
        if (!analysisResult || !startupData) {
            console.warn("ForecastPage: Missing data, redirecting.", { analysisResult, startupData });
            navigate('/');
            return;
        }

        const fetchForecast = async () => {
            try {
                const response = await axios.post('http://localhost:5000/api/forecast', {
                    startupData,
                    analysisResult
                });
                setForecast(response.data);
            } catch (err) {
                console.error("Forecast Error:", err);
                // Extract detailed error message if available
                const msg = err.response?.data?.error || err.message || 'Unknown error';
                setError(`Failed to gaze into the future: ${msg}`);
            } finally {
                setLoading(false);
            }
        };

        fetchForecast();
    }, [analysisResult, startupData, navigate]);

    if (!analysisResult) return <div />; // Or loading spinner

    return (
        <Layout showHeader={false} showFooter={false}>
            <div className="container section-padding">
                <button
                    onClick={() => navigate('/results', { state: location.state })}
                    className="btn btn-outline"
                    style={{ marginBottom: '2rem' }}
                >
                    &larr; Back to Analysis
                </button>

                {loading ? (
                    <div style={{ textAlign: 'center', padding: '4rem' }}>
                        <div className="loader" style={{ width: '3rem', height: '3rem', borderWidth: '4px', borderColor: 'var(--color-primary)' }}></div>
                        <h2 style={{ marginTop: '2rem', color: 'var(--color-secondary)' }}>Consulting the Oracle...</h2>
                        <p>Analyzing market trajectories and future timelines.</p>
                    </div>
                ) : error ? (
                    <div className="card" style={{ textAlign: 'center', borderColor: '#fca5a5', color: '#7f1d1d' }}>
                        <h3>Error</h3>
                        <p>{error}</p>
                        <button onClick={() => window.location.reload()} className="btn btn-primary">Try Again</button>
                    </div>
                ) : (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="flex-col"
                        style={{ gap: '2rem' }}
                    >
                        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
                            <h1 style={{
                                background: 'linear-gradient(135deg, #1e40af 0%, #2563eb 100%)',
                                WebkitBackgroundClip: 'text',
                                WebkitTextFillColor: 'transparent',
                                fontSize: '4rem'
                            }}>
                                Future Forecast
                            </h1>
                            <p style={{ fontSize: '1.25rem', color: 'var(--color-text-muted)' }}>
                                5-Year Strategic Vision for {startupData.startupName}
                            </p>
                        </div>

                        <div className="results-grid">
                            {/* Year 1 */}
                            <motion.div
                                className="card glass-panel"
                                style={{ gridColumn: 'span 12', borderLeft: '6px solid var(--color-primary)' }}
                                initial={{ x: -20, opacity: 0 }}
                                animate={{ x: 0, opacity: 1 }}
                                transition={{ delay: 0.1 }}
                            >
                                <h3 style={{ color: 'var(--color-primary)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                    <span style={{ fontSize: '1.5rem' }}>①</span> Year One: Ignition
                                </h3>
                                <div style={{ whiteSpace: 'pre-line' }}>{forecast.year_one}</div>
                            </motion.div>

                            {/* Year 3 */}
                            <motion.div
                                className="card glass-panel"
                                style={{ gridColumn: 'span 12', borderLeft: '6px solid #8b5cf6' }} // Violet
                                initial={{ x: -20, opacity: 0 }}
                                animate={{ x: 0, opacity: 1 }}
                                transition={{ delay: 0.2 }}
                            >
                                <h3 style={{ color: '#7c3aed', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                    <span style={{ fontSize: '1.5rem' }}>③</span> Year Three: Expansion
                                </h3>
                                <div style={{ whiteSpace: 'pre-line' }}>{forecast.year_three}</div>
                            </motion.div>

                            {/* Year 5 */}
                            <motion.div
                                className="card glass-panel"
                                style={{ gridColumn: 'span 12', borderLeft: '6px solid #ec4899' }} // Pink
                                initial={{ x: -20, opacity: 0 }}
                                animate={{ x: 0, opacity: 1 }}
                                transition={{ delay: 0.3 }}
                            >
                                <h3 style={{ color: '#db2777', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                    <span style={{ fontSize: '1.5rem' }}>⑤</span> Year Five: Market Maturity
                                </h3>
                                <div style={{ whiteSpace: 'pre-line' }}>{forecast.year_five}</div>
                            </motion.div>

                            {/* Risks & Odds */}
                            <div className="card" style={{ gridColumn: 'span 6', background: 'linear-gradient(to bottom right, #fff, #fef2f2)' }}>
                                <h3 style={{ color: '#b91c1c' }}>⚠️ Critical Risks</h3>
                                <ul style={{ paddingLeft: '1.2rem' }}>
                                    {forecast.risks.map((risk, i) => <li key={i} style={{ marginBottom: '0.5rem' }}>{risk}</li>)}
                                </ul>
                            </div>

                            <div className="card" style={{ gridColumn: 'span 6', background: 'linear-gradient(to bottom right, #fff, #f0fdf4)' }}>
                                <h3 style={{ color: '#15803d' }}>🚀 Growth Vectors</h3>
                                <ul style={{ paddingLeft: '1.2rem' }}>
                                    {forecast.opportunities.map((opp, i) => <li key={i} style={{ marginBottom: '0.5rem' }}>{opp}</li>)}
                                </ul>
                            </div>
                        </div>

                    </motion.div>
                )}
            </div>
        </Layout>
    );
};

export default ForecastPage;
