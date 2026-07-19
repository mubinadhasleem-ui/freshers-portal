/**
 * Simple client-side token helpers for storing and evaluating JWT strings.
 */
export const getToken = () => localStorage.getItem('token');
export const setToken = (token) => localStorage.setItem('token', token);
export const removeToken = () => localStorage.removeItem('token');

export const isTokenExpired = (token) => {
  if (!token) return true;
  try {
    const [, payloadBase64] = token.split('.');
    const decodedClaims = JSON.parse(atob(payloadBase64));
    const currentUnixTime = Math.floor(Date.now() / 1000);
    return decodedClaims.exp < currentUnixTime;
  } catch (error) {
    return true; // Assume corrupted or invalid tokens are expired safely
  }
};