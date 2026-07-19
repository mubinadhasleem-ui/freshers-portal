const { generateResponse } = require('../config/geminiConfig');

exports.handleChat = async (req, res, next) => {
  try {
    const { message, history = [] } = req.body;
    if (!message) {
      return res.status(400).json({ message: 'Message is required' });
    }

    const recentHistory = history.slice(-6).map((item) => `${item.role}: ${item.parts?.[0]?.text || ''}`).join('\n');
    const prompt = `You are a friendly campus assistant for college freshers. Help the student with practical guidance about admissions, registration, clubs, events, scholarships, internships, complaints, and campus life. Keep answers short, helpful, and conversational. If the user asks for a specific action, give a clear next step.\n\nConversation history:\n${recentHistory}\n\nLatest user message: ${message}`;

    const reply = await generateResponse(prompt);
    res.json({ reply });
  } catch (error) {
    next(error);
  }
};

exports.chat = exports.handleChat;