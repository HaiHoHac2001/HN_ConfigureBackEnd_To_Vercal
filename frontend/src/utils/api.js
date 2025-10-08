import axios from 'axios';

// Helper function to get token from localStorage
const getTokenFromStorage = () => {
  try {
    const accessToken = localStorage.getItem('accessToken');
    return {
      access_token: accessToken,
      instance_url: "https://japanese-listening-dev-ed.develop.my.salesforce.com",
    };
  } catch (error) {
    console.error('Error reading token from localStorage:', error);
    return {
      access_token: null,
      instance_url: "https://japanese-listening-dev-ed.develop.my.salesforce.com",
    };
  }
};

// Read the token from localStorage
const token = getTokenFromStorage();

console.log("token", token);

// Create axios instance for Salesforce
const salesforceApi = axios.create({
  baseURL: token.instance_url,
  headers: {
    'Authorization': `Bearer ${token.access_token}`,
    'Content-Type': 'application/json'
  }
});

// Function to update token dynamically
export const updateToken = (newToken) => {
  if (newToken) {
    localStorage.setItem('accessToken', newToken);
    salesforceApi.defaults.headers['Authorization'] = `Bearer ${newToken}`;
    console.log('Token updated successfully');
  }
};

// Function to get current token
export const getCurrentToken = () => {
  return getTokenFromStorage();
};

// Create axios instance for general API calls
const api = axios.create({
  headers: {
    'Content-Type': 'application/json'
  }
});

// Error handler
const handleApiError = (error) => {
  if (error.response) {
    // The request was made and the server responded with a status code
    // that falls out of the range of 2xx
    console.error('API Error Response:', error.response.data);
    throw {
      status: error.response.status,
      message: error.response.data.message || 'An error occurred',
      data: error.response.data
    };
  } else if (error.request) {
    // The request was made but no response was received
    console.error('API Request Error:', error.request);
    throw {
      status: 500,
      message: 'No response received from server'
    };
  } else {
    // Something happened in setting up the request that triggered an Error
    console.error('API Setup Error:', error.message);
    throw {
      status: 500,
      message: error.message
    };
  }
};

// Salesforce API methods
export const salesforce = {
  get: async (endpoint) => {
    try {
      const response = await salesforceApi.get(endpoint);
      return response.data;
    } catch (error) {
      handleApiError(error);
    }
  },

  post: async (endpoint, data) => {
    try {
      const response = await salesforceApi.post(endpoint, data);
      return response.data;
    } catch (error) {
      handleApiError(error);
    }
  },

  put: async (endpoint, data) => {
    try {
      const response = await salesforceApi.put(endpoint, data);
      return response.data;
    } catch (error) {
      handleApiError(error);
    }
  },

  delete: async (endpoint) => {
    try {
      const response = await salesforceApi.delete(endpoint);
      return response.data;
    } catch (error) {
      handleApiError(error);
    }
  }
};

// General API methods
export const apiClient = {
  get: async (url, config = {}) => {
    try {
      const response = await api.get(url, config);
      return response.data;
    } catch (error) {
      handleApiError(error);
    }
  },

  post: async (url, data, config = {}) => {
    try {
      const response = await api.post(url, data, config);
      return response.data;
    } catch (error) {
      handleApiError(error);
    }
  },

  put: async (url, data, config = {}) => {
    try {
      const response = await api.put(url, data, config);
      return response.data;
    } catch (error) {
      handleApiError(error);
    }
  },

  delete: async (url, config = {}) => {
    try {
      const response = await api.delete(url, config);
      return response.data;
    } catch (error) {
      handleApiError(error);
    }
  }
};

// Example usage:
/*
import { salesforce, apiClient } from './utils/api';

// For Salesforce API calls:
const getSalesforceData = async () => {
  try {
    const data = await salesforce.get('/services/data/v57.0/query?q=SELECT+Id,Name+FROM+Account');
    console.log(data);
  } catch (error) {
    console.error(error);
  }
};

// For general API calls:
const getExternalData = async () => {
  try {
    const data = await apiClient.get('https://api.example.com/data');
    console.log(data);
  } catch (error) {
    console.error(error);
  }
};
*/
