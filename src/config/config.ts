import dotenv from 'dotenv';
dotenv.config();

const config = {
  PORT: process.env.PORT || 5000,
  NODE_ENV: process.env.NODE_ENV || 'development',
  APP_NAME: process.env.APP_NAME,

  // Database
  MONGO_URI: process.env.MONGO_URI,
  DB_NAME: process.env.DB_NAME,

  // Client
  CLIENT_API: process.env.CLIENT_API,

  // Admin defaults
  DEFAULT_ADMIN_EMAIL: process.env.DEFAULT_ADMIN_EMAIL,
  DEFAULT_ADMIN_PASSWORD: process.env.DEFAULT_ADMIN_PASSWORD,

  // Portal
  PORTAL_PASSWORD: process.env.PORTAL_PASSWORD,
  PORTAL_STATUS: process.env.PORTAL_STATUS,

  // App Keys
  X_API_KEY: process.env.X_API_KEY,
  X_APP_VERSION: process.env.X_APP_VERSION,

  // JWT
  JWT_SECRET: process.env.JWT_SECRET,
};

export default config;
