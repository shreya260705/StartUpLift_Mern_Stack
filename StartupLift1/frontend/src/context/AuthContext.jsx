import React, { createContext, useState, useContext, useEffect } from 'react';
import axios from 'axios';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    checkAuthStatus();
  }, []);

  const checkAuthStatus = async () => {
    try {
      const token = localStorage.getItem('token');
      
      // Prepare headers
      const headers = {};
      if (token) {
        headers['Authorization'] = `Bearer ${token}`;
      }

      const response = await axios.get(
        `${import.meta.env.VITE_BACKEND_URL || 'http://localhost:5000'}/api/auth/auth-status`,
        {
          withCredentials: true,
          headers: headers
        }
      );

      if (response.data.success && response.data.user) {
        setUser(response.data.user);
        console.log('✅ User authenticated via:', response.data.authMethod);
      } else {
        setUser(null);
        localStorage.removeItem('token');
        localStorage.removeItem('user'); // Also remove user from localStorage
      }
    } catch (error) {
      console.log('❌ Authentication check failed');
      setUser(null);
      localStorage.removeItem('token');
      localStorage.removeItem('user'); // Also remove user from localStorage
    } finally {
      setLoading(false);
    }
  };

  // ✅ ADD THIS FUNCTION - For OTP and regular login
  const login = (token, userData) => {
    console.log('🔄 AuthContext login called with:', { token, userData });
    
    // Store in localStorage
    localStorage.setItem('token', token);
    localStorage.setItem('user', JSON.stringify(userData));
    
    // Set axios default header
    axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
    
    // Update state
    setUser(userData);
    
    console.log('✅ User logged in via AuthContext:', userData);
  };

  const loginWithGoogle = () => {
    window.location.href = `${import.meta.env.VITE_BACKEND_URL || 'http://localhost:5000'}/api/auth/google`;
  };

  const logout = async () => {
    try {
      await axios.post(
        `${import.meta.env.VITE_BACKEND_URL || 'http://localhost:5000'}/api/auth/logout`, 
        {}, 
        { withCredentials: true }
      );
    } catch (error) {
      console.log('Logout endpoint error (might be expected)');
    } finally {
      setUser(null);
      localStorage.removeItem('token');
      localStorage.removeItem('user'); // Also remove user from localStorage
      delete axios.defaults.headers.common['Authorization']; // Remove axios header
      window.location.href = '/login';
    }
  };

  // Set user manually after login (keep this for compatibility)
  const setUserData = (userData) => {
    setUser(userData);
  };

  const value = {
    user,
    loading,
    login, // ✅ ADD THIS
    loginWithGoogle,
    logout,
    checkAuthStatus,
    setUserData
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};