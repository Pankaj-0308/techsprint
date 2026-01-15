
// Global Error Handling for Uncaught Exceptions
process.on('uncaughtException', (err) => {
    console.error('UNCAUGHT EXCEPTION! 💥 Shutting down...');
    console.error(err.name, err.message);
    process.exit(1);
});

require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const { analyzeStartup } = require('./services/aiService');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose.connect(process.env.MONGODB_URI)
    .then(() => console.log('MongoDB Connected'))
    .catch(err => console.error('MongoDB Connection Error:', err));

// Routes
app.post('/api/analyze', async (req, res) => {
    try {
        const { startupName, industry, category, region, description } = req.body;

        // --- Validation Logic ---
        if (!process.env.GEMINI_API_KEY) {
            console.error("❌ CRITICAL ERROR: GEMINI_API_KEY is missing in server/.env");
            return res.status(503).json({
                error: 'Service Unavailable: API Key is missing. Please add GEMINI_API_KEY to server/.env'
            });
        }

        if (!startupName || !industry || !category || !region || !description) {
            return res.status(400).json({ error: 'All fields are required (Name, Industry, Category, Region, Description).' });
        }

        if (description.length < 50) {
            return res.status(400).json({ error: 'Description is too short. Please provide at least 50 characters for a valid analysis.' });
        }

        // --- AI Analysis ---
        const analysis = await analyzeStartup({ startupName, industry, category, region, description });

        // --- Save to Database ---
        try {
            const Startup = require('./models/Startup');
            const newStartup = new Startup({
                startupName,
                industry,
                category,
                region,
                description,
                analysisResult: analysis
            });
            await newStartup.save();
        } catch (dbError) {
            console.error("Database Save Error (Non-Critical):", dbError);
            // We don't block the response if DB save fails, but we log it.
        }


        res.json(analysis);
    } catch (error) {
        console.error('SERVER ERROR during analysis:', error);
        res.status(500).json({
            error: 'Internal Server Error. Check server logs for details.',
            details: error.message
        });
    }
});

app.post('/api/forecast', async (req, res) => {
    try {
        const { startupData, analysisResult } = req.body;

        if (!startupData || !analysisResult) {
            return res.status(400).json({ error: 'Missing startup data or previous analysis.' });
        }

        const { generateForecast } = require('./services/aiService');
        const forecast = await generateForecast(startupData, analysisResult);

        res.json(forecast);
    } catch (error) {
        console.error('FORECAST ERROR:', error);
        res.status(500).json({ error: 'Failed to generate forecast.' });
    }
});

const server = app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});

// Handle Unhandled Rejections
process.on('unhandledRejection', (err) => {
    console.error('UNHANDLED REJECTION! 💥 Shutting down...');
    console.error(err.name, err.message);
    server.close(() => {
        process.exit(1);
    });
});
