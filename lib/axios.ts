import axios from 'axios';
import * as SecureStore from 'expo-secure-store';
import { Platform } from 'react-native';

// Your backend IP (use the same as you tested with Postman)
const BACKEND_IP = '10.60.24.250';
const BACKEND_PORT = '5000';

// For physical devices – use the actual IP of your machine
// For Android emulator – use 10.0.2.2:5000
// For iOS simulator – use localhost:5000
const API_BASE_URL = Platform.select({
  ios: `http://${BACKEND_IP}:${BACKEND_PORT}/api`,
  android: `http://${BACKEND_IP}:${BACKEND_PORT}/api`,
  default: `http://${BACKEND_IP}:${BACKEND_PORT}/api`,
});

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: { 'Content-Type': 'application/json' },
});

api.interceptors.request.use(async (config) => {
  const token = await SecureStore.getItemAsync('auth_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export default api;