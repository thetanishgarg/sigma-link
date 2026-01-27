import React, { createContext, useContext, useState, useEffect } from 'react';
import axiosClient from '../api/axiosClient';

const AuthContext = createContext();

import { useOnboarding } from './OnboardingContext';

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Check if user is logged in
  useEffect(() => {
    const checkUserLoggedIn = async () => {
      const token = localStorage.getItem('token');
      if (token) {
        try {
          const res = await axiosClient.get('/auth/me');
          setUser(res.data.data);
        } catch (err) {
          console.error("Auth check failed:", err);
          localStorage.removeItem('token');
          setUser(null);
        }
      }
      setLoading(false);
    };

    checkUserLoggedIn();
  }, []);

  const login = async (email, password) => {
    setLoading(true);
    setError(null);
    try {
      const res = await axiosClient.post('/auth/login', { email, password });

      const { token } = res.data;
      localStorage.setItem('token', token);

      // Fetch user data after login
      const userRes = await axiosClient.get('/auth/me');
      setUser(userRes.data.data);
      setLoading(false);
      return userRes.data.data;
    } catch (err) {
      setLoading(false);
      const msg = err.response?.data?.error || 'Login failed';
      setError(msg);
      throw new Error(msg);
    }
  };

  const register = async (userData) => {
    setLoading(true);
    setError(null);
    try {
      // Backend expects: name, email, password
      const res = await axiosClient.post('/auth/register', userData);

      const { token } = res.data;
      localStorage.setItem('token', token);

      // Fetch user data
      const userRes = await axiosClient.get('/auth/me');
      setUser(userRes.data.data);
      setLoading(false);
      return userRes.data.data;
    } catch (err) {
      setLoading(false);
      const msg = err.response?.data?.error || 'Registration failed';
      setError(msg);
      throw new Error(msg);
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    setUser(null);
  };

  const updateProfile = async (profileData) => {
    setLoading(true);
    setError(null);
    try {
      const res = await axiosClient.put('/auth/updatedetails', profileData);
      setUser(res.data.data);
      setLoading(false);
      return res.data.data;
    } catch (err) {
      setLoading(false);
      const msg = err.response?.data?.error || 'Update failed';
      setError(msg);
      throw new Error(msg);
    }
  };

  return (
    <AuthContext.Provider value={{ user, loading, error, login, register, logout, updateProfile }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
