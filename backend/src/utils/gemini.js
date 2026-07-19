const { GoogleGenAI } = require('@google/genai');
const config = require('../config/geminiConfig');

// Verify that the key exists cleanly on initial boot
if (!config.apiKey) {
  console.warn("WARNING: GEMINI_API_KEY environment variable is not explicitly configured.");
}

const ai = new GoogleGenAI({ apiKey: config.apiKey });

/**
 * Helper utility to run basic textual content prompts matching your system architecture
 * @param {string} prompt - Raw query string sent from the fresher frontend chat interface
 * @returns {Promise<string>} Clean, parsed conversational text output from the Gemini engine
 */
const generateResponse = async (prompt) => {
  try {
    const response = await ai.models.generateContent({
      model: config.defaultModel,
      contents: prompt,
      config: {
        systemInstruction: config.systemInstruction
      }
    });

    return response.text || "I was unable to process that. Could you try rephrasing your question?";
  } catch (error) {
    console.error("Gemini SDK Core execution error handling request:", error.message);
    throw new Error(`AI processing failure: ${error.message}`);
  }
};

module.exports = {
  ai,
  generateResponse
};