import React, { createContext, useContext, useState, useEffect } from 'react';
import { authAPI } from '../services/api';
import { updateToken } from '../utils/api';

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
  const [invalidLogin, setInvalidLogin] = useState(null);

  useEffect(() => {
    const initializeAuth = async () => {
      const savedUser = localStorage.getItem('user');
      const savedToken = localStorage.getItem('accessToken');
      
      if (savedUser && savedToken) {
        try {
          const userData = JSON.parse(savedUser);
          setUser(userData);
        } catch (error) {
          localStorage.removeItem('user');
          localStorage.removeItem('accessToken');
        }
      }
      setLoading(false);
    };

    initializeAuth();
  }, []);

  const loginWithCredentials = async (email, password) => {
    try {
      setLoading(true);
      setInvalidLogin(null);
      
      const tokenResponse = await authAPI.getToken();
      
      if (!tokenResponse.success) {
        throw new Error("Failed to get access token");
      }
      
      const accessToken = tokenResponse.accessToken;
      const response = await authAPI.login(email, password, accessToken);
      
      if (response.data.success) {
        const userData = response.data;
        setUser(userData);
        
        localStorage.setItem('user', JSON.stringify(userData));
        localStorage.setItem('accessToken', accessToken);
        
        // Update token in API client
        updateToken(accessToken);
        
        setLoading(false);
        return true;
      } else {
        const errorMessage = response.data.message || "Login failed";
        setInvalidLogin(errorMessage);
        throw new Error(errorMessage);
      }
    } catch (error) {
      setLoading(false);
      throw error;
    }
  };

  const registerWithCredentials = async (firstName, lastName, level, email, password) => {
    try {
      setLoading(true);
      setInvalidLogin(null);
      
      const tokenResponse = await authAPI.getToken();
      
      if (!tokenResponse.success) {
        throw new Error("Failed to get access token");
      }
      
      const accessToken = tokenResponse.accessToken;
      const response = await authAPI.register(email, password, firstName, lastName, level, accessToken);
      
      if (response.data.success) {
        const userData = response.data;
        setUser(userData);
        
        localStorage.setItem('user', JSON.stringify(userData));
        localStorage.setItem('accessToken', accessToken);
        
        // Update token in API client
        updateToken(accessToken);
        
        setLoading(false);
        return true;
      } else {
        const errorMessage = response.data.message || "Registration failed";
        setInvalidLogin(errorMessage);
        throw new Error(errorMessage);
      }
    } catch (error) {
      setLoading(false);
      throw error;
    }
  };

  const handleOAuthCallback = async (code) => {
    try {
      setLoading(true);
      
      const jsforce = await import('jsforce');
      
      const connection = new jsforce.default.Connection({
        oauth2: {
          clientId: process.env.REACT_APP_SALESFORCE_CLIENT_ID,
          clientSecret: process.env.REACT_APP_SALESFORCE_CLIENT_SECRET,
          redirectUri: `${window.location.origin}/login`
        }
      });

      const userInfo = await connection.oauth2.requestToken(code);
      await connection.identity();
      
      const userData = {
        id: userInfo.id,
        name: userInfo.display_name,
        email: userInfo.email,
        instanceUrl: userInfo.instance_url,
        accessToken: userInfo.access_token
      };

      setUser(userData);
      
      localStorage.setItem('user', JSON.stringify(userData));
      localStorage.setItem('accessToken', userInfo.access_token);
      
      // Update token in API client
      updateToken(userInfo.access_token);
      
      setLoading(false);
      return true;
    } catch (error) {
      setLoading(false);
      return false;
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
    localStorage.removeItem('accessToken');
  };

  const getCurrentToken = () => {
    return localStorage.getItem('accessToken');
  };

  const value = {
    user,
    loading,
    loginWithCredentials,
    registerWithCredentials,
    logout,
    handleOAuthCallback,
    invalidLogin,
    getCurrentToken
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
