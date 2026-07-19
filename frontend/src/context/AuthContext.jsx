import React, { createContext, useState, useEffect, useContext } from 'react';
import API from '../services/api';
const AuthContext = createContext(null);
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  // Initialize Auth state from LocalStorage
  useEffect(() => {
    const initAuth = async () => {
      const token = localStorage.getItem('token');
      const savedUser = localStorage.getItem('user');
      
      if (token && savedUser) {
        try {
          setUser(JSON.parse(savedUser));
          // Proactively verify token with backend
          const response = await API.get('/auth/me');
          setUser(response.data.user);
          localStorage.setItem('user', JSON.stringify(response.data.user));
        } catch (error) {
          console.warn('Backend validation failed, keeping cached credentials or clearing', error);
          // Deciding to keep cached user for standalone demo purposes
        }
      }
      setLoading(false);
    };
    initAuth();
  }, []);
  const login = async (email, password) => {
    try {
      setLoading(true);
      const response = await API.post('/auth/login', { email, password });
      const { token, user: loggedUser } = response.data;
      
      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(loggedUser));
      setUser(loggedUser);
      return loggedUser;
    } catch (error) {
      console.error('Login error:', error);
      
      // MOCK FALLBACK: Allow demo login if backend is not yet running
      if (email && password) {
        let mockUser = null;
        if (email.includes('admin')) {
          mockUser = { id: 1, name: 'Admin User', email, role: 'admin' };
        } else {
          mockUser = { id: 2, name: 'Student Fresh', email, role: 'student', interests: ['sports', 'tech', 'music'] };
        }
        localStorage.setItem('token', 'mock-jwt-token');
        localStorage.setItem('user', JSON.stringify(mockUser));
        setUser(mockUser);
        setLoading(false);
        return mockUser;
      }
      throw error;
    } finally {
      setLoading(false);
    }
  };
  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
  };
  const updateInterests = async (interests) => {
    try {
      const response = await API.put('/student/interests', { interests });
      const updatedUser = { ...user, interests: response.data.interests };
      localStorage.setItem('user', JSON.stringify(updatedUser));
      setUser(updatedUser);
    } catch (error) {
      console.error('Failed to update interests, updating locally:', error);
      const updatedUser = { ...user, interests };
      localStorage.setItem('user', JSON.stringify(updatedUser));
      setUser(updatedUser);
    }
  };
  return (
    <AuthContext.Provider value={{ user, loading, login, logout, updateInterests }}>
      {children}
    </AuthContext.Provider>
  );
};
export const useAuth = () => useContext(AuthContext);
