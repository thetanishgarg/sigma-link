const { GoogleGenerativeAI } = require("@google/generative-ai");

// Helper to generate content with fallback
const generateWithFallback = async (genAI, prompt, preferredModel = "gemini-2.5-flash-lite") => {
    try {
        // Try preferred model
        const model = genAI.getGenerativeModel({ model: preferredModel });
        return await model.generateContent(prompt);
    } catch (err) {
        console.warn(`[AI] Model ${preferredModel} failed (${err.message}). Fallback to gemini-1.5-flash.`);
        // Fallback
        const fallbackModel = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
        return await fallbackModel.generateContent(prompt);
    }
};

exports.askAI = async (req, res, next) => {
    try {
        const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
        const { prompt } = req.body;
        
        const result = await generateWithFallback(genAI, prompt, "gemini-2.5-flash-lite");
        const response = await result.response;
        const text = response.text();
        
        res.status(200).json({ 
            success: true, 
            data: {
                reply: text,
                timestamp: new Date()
            }
        });
    } catch (err) {
        console.error("Gemini API Error:", err);
        res.status(200).json({ 
            success: true, 
            data: {
                reply: "I'm having trouble connecting to my brain right now. Please check your API Key.",
                timestamp: new Date()
            }
        });
    }
};

exports.generateShout = async (req, res, next) => {
    try {
        const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
        const { mode, userContext } = req.body; 
        
        let prompt = "";
        const role = userContext?.profession || 'content creator';
        
        if (mode === 'promotional') {
            prompt = `Write a short, engaging promotional social media post for a ${role}. Include emojis and hashtags. Max 280 chars.`;
        } else if (mode === 'educational') {
            prompt = `Write a short, valuable educational tip for a ${role}. Share a quick insight. Include emojis. Max 280 chars.`;
        } else if (mode === 'viral') {
            prompt = `Write a funny, relatable, or controversial social media post for a ${role} that could go viral. Max 280 chars.`;
        } else {
            prompt = `Write a generic social media update for a ${role}.`;
        }

        const result = await generateWithFallback(genAI, prompt, "gemini-2.5-flash-lite");
        const response = await result.response;
        const text = response.text();

        res.status(200).json({
            success: true,
            data: {
                content: text
            }
        });
    } catch (err) {
        console.error("Gemini API Error:", err);
        res.status(400).json({ success: false, error: err.message });
    }
};

// @desc    Rewrite bio using AI
// @route   POST /api/ai/rewrite-bio
// @access  Private
exports.rewriteBio = async (req, res, next) => {
    try {
        const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
        const { bio, tone } = req.body;
        
        if (!bio) {
             return res.status(400).json({ success: false, error: 'Bio is required' });
        }

        const prompt = `Rewrite the following bio for a social media profile link hub. 
        Current Bio: "${bio}"
        Tone: ${tone || 'professional'}
        Keep it under 80 characters. Catchy and engaging. Return ONLY the rewritten bio text.`;

        const result = await generateWithFallback(genAI, prompt, "gemini-2.5-flash-lite");
        const response = await result.response;
        const text = response.text().trim().replace(/^"|"$/g, '');

        res.status(200).json({ success: true, data: text });
    } catch (err) {
        console.error("AI Rewrite Bio Error:", err);
        res.status(500).json({ success: false, error: 'Failed to rewrite bio' });
    }
};
