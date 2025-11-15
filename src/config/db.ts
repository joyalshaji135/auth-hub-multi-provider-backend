import mongoose from 'mongoose';
import config from './config';

const { MONGO_URI, DB_NAME } = config;

let db: mongoose.Connection;
let connectionAttempts = 0;
const MAX_RETRIES = 5;
const RETRY_DELAY_MS = 5000;

const connectDB = async () => {
  try {
    if (!MONGO_URI || !DB_NAME) {
      throw new Error('MONGO_URI and DB_NAME must be defined in config');
    }

    if (db) {
      console.log('Using existing database connection');
      return;
    }

    connectionAttempts++;
    console.log(
      `Attempting to connect to MongoDB (attempt ${connectionAttempts})...`,
    );

    await mongoose.connect(MONGO_URI, {
      dbName: DB_NAME,
      serverSelectionTimeoutMS: 5000, // 5 seconds timeout for initial connection
    });

    db = mongoose.connection;

    db.on('error', (error) => {
      console.error('MongoDB connection error:', error);
    });

    db.once('open', () => {
      console.log('✅ Successfully connected to MongoDB');
      connectionAttempts = 0; // Reset counter on successful connection
    });

    db.on('connecting', () => {
      console.log('Connecting to MongoDB...');
    });

    db.on('connected', () => {
      console.log('MongoDB connection established');
    });

    db.on('disconnected', () => {
      console.warn('MongoDB disconnected');
      if (connectionAttempts < MAX_RETRIES) {
        console.log(
          `Attempting to reconnect in ${RETRY_DELAY_MS / 1000} seconds...`,
        );
        setTimeout(connectDB, RETRY_DELAY_MS);
      } else {
        console.error(
          `Max reconnection attempts (${MAX_RETRIES}) reached. Please check your MongoDB service.`,
        );
      }
    });

    db.on('reconnected', () => {
      console.log('MongoDB reconnected');
    });
  } catch (error) {
    console.error('❌ Error connecting to MongoDB:', error);

    if (connectionAttempts < MAX_RETRIES) {
      console.log(`Retrying connection in ${RETRY_DELAY_MS / 1000} seconds...`);
      setTimeout(connectDB, RETRY_DELAY_MS);
    } else {
      console.error(
        `Max connection attempts (${MAX_RETRIES}) reached. Exiting...`,
      );
      process.exit(1);
    }
  }
};

const getDB = () => {
  if (!db) {
    throw new Error('Database not initialized. Call connectDB first.');
  }
  return db;
};

export { connectDB, getDB };
