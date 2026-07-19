const { GoogleGenerativeAI } = require('@google/generative-ai');
const dotenv = require('dotenv');

dotenv.config();

const apiKey = process.env.GEMINI_API_KEY;

if (!apiKey) {
  console.warn('GEMINI_API_KEY is not set. Gemini chatbot features will be unavailable.');
}

const genAI = apiKey ? new GoogleGenerativeAI(apiKey) : null;
const model = genAI ? genAI.getGenerativeModel({ model: 'gemini-1.5-flash' }) : null;

const generateResponse = async (prompt) => {
  try{
  if (!model) {
    throw new Error('Gemini API is not configured.');
  }

  const result = await model.generateContent(prompt);
  const response = await result.response;
  return response.text();
} catch (err) {
  console.error("gemini API error: ",err);
  throw err;
}
};

module.exports = {
  generateResponse,
};
