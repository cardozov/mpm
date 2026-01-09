import axios, { AxiosInstance, AxiosError } from 'axios';
import { ApiResponse } from '@mpm/shared-types';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

// Create axios instance with default config
const axiosInstance: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: true, // Include credentials for CORS
});

// Validate that response matches ApiResponse structure
function validateApiResponse<T>(data: unknown): ApiResponse<T> {
  if (typeof data !== 'object' || data === null) {
    throw new Error('Invalid response: Expected an object');
  }

  const response = data as ApiResponse<T>;
  
  if (typeof response.success !== 'boolean') {
    throw new Error('Invalid response: Missing or invalid "success" field');
  }

  return response;
}

// Response interceptor to handle errors and validate response structure
axiosInstance.interceptors.response.use(
  (response) => {
    // Validate response structure matches ApiResponse
    const validatedResponse = validateApiResponse(response.data);
    
    // If response indicates failure, throw error
    if (!validatedResponse.success) {
      throw new Error(validatedResponse.error || 'Request failed');
    }
    
    return {
      ...response,
      data: validatedResponse,
    };
  },
  (error: AxiosError) => {
    if (error.response) {
      // Server responded with error status
      try {
        const apiError = validateApiResponse(error.response.data);
        throw new Error(apiError.error || `HTTP error! status: ${error.response.status}`);
      } catch (validationError) {
        // If response doesn't match ApiResponse structure, use generic error
        throw new Error(`HTTP error! status: ${error.response.status}`);
      }
    } else if (error.request) {
      // Request made but no response received
      throw new Error('Network error: No response from server');
    } else {
      // Something else happened
      throw new Error(error.message || 'An unexpected error occurred');
    }
  }
);

export const apiClient = {
  async get<T>(endpoint: string): Promise<ApiResponse<T>> {
    const response = await axiosInstance.get<ApiResponse<T>>(endpoint);
    return response.data;
  },

  async post<T>(endpoint: string, data?: unknown): Promise<ApiResponse<T>> {
    const response = await axiosInstance.post<ApiResponse<T>>(endpoint, data);
    return response.data;
  },

  async put<T>(endpoint: string, data?: unknown): Promise<ApiResponse<T>> {
    const response = await axiosInstance.put<ApiResponse<T>>(endpoint, data);
    return response.data;
  },

  async delete<T>(endpoint: string): Promise<ApiResponse<T>> {
    const response = await axiosInstance.delete<ApiResponse<T>>(endpoint);
    return response.data;
  },
};
