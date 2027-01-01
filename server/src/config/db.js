import mongoose from 'mongoose';
import { env } from './env.js';

// Connect to MongoDB Atlas or the configured MongoDB instance
export async function connectDatabase(uri = env.mongoUri) {
  mongoose.set('strictQuery', true);

  await mongoose.connect(uri);

  console.log('=================================');
  console.log('MongoDB Connected Successfully!');
  console.log(`Database: ${mongoose.connection.name}`);
  console.log('=================================');

  return mongoose.connection;
}

// Disconnect from MongoDB
export async function disconnectDatabase() {
  if (mongoose.connection.readyState !== 0) {
    await mongoose.disconnect();
    console.log('MongoDB disconnected successfully.');
  }
}
