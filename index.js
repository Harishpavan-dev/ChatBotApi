const express = require('express');
const cors = require('cors');
const OpenAI = require('openai');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors()); 
app.use(express.json());

// NVIDIA configuration
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
  baseURL: 'https://integrate.api.nvidia.com/v1',
});

// Routes
app.get('/', (req, res) => {
    res.json({ status: "running", service: "SLIATE LMS AI Chatbot" });
});

app.post('/api/chat', async (req, res) => {
    try {
        const { messages } = req.body;
        
        if (!messages || !Array.isArray(messages)) {
            return res.status(400).json({ error: "No valid messages provided" });
        }

        const completion = await openai.chat.completions.create({
            model: "google/gemma-2-2b-it",
            messages: messages, // Now provided by the PHP file
            temperature: 0.2,
            top_p: 0.7,
            max_tokens: 1024,
        });

        res.json(completion);

    } catch (error) {
        console.error("AI Error:", error);
        res.status(500).json({ 
            error: "Failed to fetch AI response",
            details: error.message 
        });
    }
});

// Start Server
app.listen(PORT, () => {
    console.log(`Chatbot Server running on port ${PORT}`);
});
