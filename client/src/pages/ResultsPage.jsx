

import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import AnalysisResults from '../components/AnalysisResults';
import Layout from '../components/Layout';
import axios from 'axios';
import { motion } from 'framer-motion';

const ResultsPage = () => {
    const location = useLocation();

    const navigate = useNavigate();
    const data = location.state?.data;
    const startupData = location.state?.formData; // Fixed: Reading from 'formData' key passed by Home.jsx

    const [forecast, setForecast] = useState(null);
    const [loadingForecast, setLoadingForecast] = useState(false);

    useEffect(() => {
        if (!data) {
            navigate('/'); // Redirect if no data
        }
    }, [data, navigate]);


    const handleForecast = () => {
        // Navigate to forecast page, passing current state
        navigate('/forecast', {
            state: {
                data: data,
                formData: startupData // Passing form data from state
            }
        });
    };

    if (!data) return null;

    return (
        <Layout showHeader={false} showFooter={false}>
            <div className="container section-padding">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                    <button
                        onClick={() => navigate('/')}
                        className="btn btn-outline"
                    >
                        &larr; Analyze Another Idea
                    </button>

                    <button
                        onClick={handleForecast}
                        className="btn btn-primary"
                    >
                        Predict Future 🔮
                    </button>
                </div>

                <AnalysisResults data={data} />
            </div>
        </Layout>
    );
};

export default ResultsPage;
