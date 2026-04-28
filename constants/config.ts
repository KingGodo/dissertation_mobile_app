export const CONFIG = {
  API_BASE_URL: process.env.EXPO_PUBLIC_API_URL ?? 'http://192.168.1.100:5000/api',
  APP_NAME: 'CreditAI',
  APP_VERSION: '1.0.0',
  TOKEN_KEY: 'auth_token',
  REFRESH_TOKEN_KEY: 'refresh_token',
  OTP_EXPIRY_SECONDS: 300,
};