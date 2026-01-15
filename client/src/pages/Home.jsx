
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import StartupForm from '../components/StartupForm';
import Layout from '../components/Layout';
import { motion } from 'framer-motion';

const Home = () => {
    const navigate = useNavigate();
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');

    const handleAnalyze = async (formData) => {
        setIsLoading(true);
        setError('');


        try {
            const response = await axios.post('http://localhost:5000/api/analyze', formData);
            navigate('/results', { state: { data: response.data, formData: formData } });
        } catch (err) {
            console.error(err);
            setError(err.response?.data?.error || 'Failed to connect to the AI service. Please check your API Key.');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <Layout showHeader={false} showFooter={false}>
            <div className="container section-padding flex-col flex-center" style={{ minHeight: '100vh' }}>
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8 }}
                    style={{ textAlign: 'center', marginBottom: '3rem' }}
                >
                    <h1 style={{ marginBottom: '1rem', color: 'var(--color-primary)' }}>
                        Startup Insight AI
                    </h1>
                    <p style={{
                        fontSize: '1.25rem',
                        color: 'var(--color-text-muted)',
                        maxWidth: '600px',
                        margin: '0 auto'
                    }}>

                        Transform your vision into market reality with advanced AI analytics.
                    </p>

                    {/* Background Glow Element */}
                    <div style={{
                        position: 'absolute',
                        top: '50%',
                        left: '50%',
                        transform: 'translate(-50%, -50%)',
                        width: '800px',
                        height: '800px',
                        background: 'radial-gradient(circle, rgba(37,99,235,0.03) 0%, transparent 70%)',
                        zIndex: -1,
                        pointerEvents: 'none'
                    }} />
                </motion.div>

                <div style={{ width: '100%', maxWidth: '600px' }}>
                    <StartupForm onSubmit={handleAnalyze} isLoading={isLoading} />

                    {error && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            style={{
                                marginTop: '1.5rem',
                                padding: '1rem',
                                backgroundColor: '#fee2e2',
                                color: '#991b1b',
                                borderRadius: '8px',
                                textAlign: 'center',
                                border: '1px solid #f87171'
                            }}
                        >
                            {error}
                        </motion.div>
                    )}
                </div>
            </div>
        </Layout>
    );
};

export default Home;
