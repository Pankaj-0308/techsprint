
import React, { useState } from 'react';
import { motion } from 'framer-motion';

const StartupForm = ({ onSubmit, isLoading }) => {
    const [formData, setFormData] = useState({
        startupName: '',
        industry: '',
        category: '',
        region: '',
        description: ''
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        onSubmit(formData);
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-panel"
            style={{ maxWidth: '600px', margin: '0 auto' }}
        >
            <h2 style={{ textAlign: 'center', marginBottom: '2rem', color: 'var(--color-primary-dark)' }}>Submit Your Vision</h2>

            <form onSubmit={handleSubmit}>
                <div>
                    <label>Startup Name</label>
                    <input
                        name="startupName"
                        value={formData.startupName}
                        onChange={handleChange}
                        placeholder="e.g. GreenEats Delivery"
                        required
                    />
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
                    <div>
                        <label>Industry</label>
                        <input
                            name="industry"
                            value={formData.industry}
                            onChange={handleChange}
                            placeholder="e.g. FoodTech"
                            required
                        />
                    </div>
                    <div>
                        <label>Category</label>
                        <select
                            name="category"
                            value={formData.category}
                            onChange={handleChange}
                            required
                        >
                            <option value="">Select Category</option>
                            <option value="SaaS">SaaS</option>
                            <option value="E-Commerce">E-Commerce</option>
                            <option value="AI/ML">AI/ML</option>
                            <option value="HealthTech">HealthTech</option>
                            <option value="FinTech">FinTech</option>
                            <option value="EdTech">EdTech</option>
                            <option value="CleanTech">CleanTech</option>
                            <option value="Consumer Goods">Consumer Goods</option>
                            <option value="Other">Other</option>
                        </select>
                    </div>
                </div>

                <div style={{ marginBottom: '1rem' }}>
                    <label>Target Region</label>
                    <input
                        name="region"
                        value={formData.region}
                        onChange={handleChange}
                        placeholder="e.g. Austin, TX"
                        required
                    />
                </div>

                <div>
                    <label>Description</label>
                    <textarea
                        name="description"
                        value={formData.description}
                        onChange={handleChange}
                        rows="4"
                        placeholder="Describe your product and unique value proposition (min 50 chars)..."
                        required
                    />
                </div>

                <button
                    type="submit"
                    disabled={isLoading}
                    className="btn btn-primary"
                    style={{ width: '100%' }}
                >
                    {isLoading ? (
                        <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
                            <span className="loader"></span> Analyzing...
                        </span>
                    ) : 'Analyze Potential'}
                </button>
            </form>
        </motion.div>
    );
};

export default StartupForm;
