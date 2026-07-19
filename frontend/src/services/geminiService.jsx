import API from './api';
export const sendChatMessage = async (message, history = []) => {
  console.log("sending request to: ",API.defaults.baseURL + "/gemini/chat");
  try {
    const response = await API.post('/gemini/chat', { message, history });
    console.log("Response: ",response.data);
    return response.data;
  } catch (error) {
    console.error('Error in gemini chatbot service:', error.response|| error);
    throw error;
  }
};
export const getSmartEventRecommendations = async (interests) => {
  try {
    const response = await API.post('/gemini/recommend-events', { interests });
    return response.data;
  } catch (error) {
    console.error('Error getting event recommendations:', error);
    throw error;
  }
};
export const getSmartClubRecommendations = async (interests) => {
  try {
    const response = await API.post('/gemini/recommend-clubs', { interests });
    return response.data;
  } catch (error) {
    console.error('Error getting club recommendations:', error);
    throw error;
  }
};