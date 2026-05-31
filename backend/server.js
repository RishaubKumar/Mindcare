require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { GoogleGenAI } = require('@google/genai');

const app = express();
const port = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Initialize Gemini API Client
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

// System instructions to guide the AI
const SYSTEM_PROMPT = `You are a supportive, calm, and helpful mental health assistant prototype. 
Your goal is to listen and provide brief, empathetic responses to the user.
You are NOT a medical professional. Do not attempt to diagnose or give medical advice.
Keep your responses short, simple, and realistic. 
If the user expresses high risk (e.g. self-harm, wanting to die, extreme hopelessness),
your primary duty is to urge them to seek professional help immediately and provide a supportive warning.

IMPORTANT RESPONSE FORMAT:
Always return your response in JSON format exactly as shown below:
{
  "emotion": "positive" | "neutral" | "stress" | "anxiety" | "high-risk",
  "response": "Your empathetic and brief reply here...",
  "requiresEmergencyAlert": true or false
}
Only output the JSON object, nothing else. No markdown wrappers.`;

app.post('/api/chat', async (req, res) => {
    try {
        const { message } = req.body;
        if (!message) {
            return res.status(400).json({ error: "Message is required" });
        }

        // We use gemini-2.5-flash as a standard lightweight model
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: message,
            config: {
                systemInstruction: SYSTEM_PROMPT,
                responseMimeType: "application/json",
            }
        });

        const replyText = response.text;

        // Try parsing the JSON
        let parsedResponse;
        try {
            parsedResponse = JSON.parse(replyText);
        } catch (e) {
            console.error("Failed to parse AI response as JSON:", replyText);
            // Fallback response if the AI didn't follow the JSON instruction properly
            parsedResponse = {
                emotion: "neutral",
                response: "I'm here for you, but I'm having trouble understanding right now. Please tell me more.",
                requiresEmergencyAlert: false
            };
        }

        res.json(parsedResponse);
    } catch (error) {
        console.error("Error generating response:", error);
        res.status(500).json({ error: "Internal Server Error. Could not connect to AI." });
    }
});

app.listen(port, () => {
    console.log(`Backend server is running on http://localhost:${port}`);
});
