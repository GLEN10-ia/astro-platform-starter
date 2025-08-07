import axios from 'axios';

// Define the base URL for our backend API
const API_URL = 'http://localhost:3001/api';

// Create an axios instance with default settings
const api = axios.create({
  baseURL: API_URL,
});

// Define the TypeScript type for a Vehicle based on our backend model
export interface Vehicle {
  id: string;
  name: string;
  type: string;
  license_plate: string;
  maintenance_schedule: Record<string, any>;
  created_at: string;
  updated_at: string;
}

// --- API Functions ---

/**
 * Fetches all vehicles from the backend.
 * @returns A promise that resolves to an array of vehicles.
 */
export const getVehicles = async (): Promise<Vehicle[]> => {
  try {
    const response = await api.get('/vehicles');
    return response.data;
  } catch (error) {
    console.error('Failed to fetch vehicles:', error);
    // In a real app, you'd want better error handling
    return [];
  }
};

export default api;
