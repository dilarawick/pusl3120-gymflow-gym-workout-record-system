import express from 'express';
import cors from 'cors';
import { env } from './config/env.js';
import apiRouter from './routes/index.js';
import {
  notFoundHandler,
  globalErrorHandler
} from './middleware/error.middleware.js';

export function createApp() {
  const app = express();

  app.use(
    cors({
      origin: env.clientOrigin,
      credentials: true
    })
  );

  app.use(express.json());

  // Backend health check
  app.get('/', (req, res) => {
    res.status(200).json({
      success: true,
      message: 'GymFlow Backend is running!'
    });
  });

  app.get('/api/health', (req, res) => {
    res.status(200).json({
      success: true,
      service: 'gymflow-api',
      status: 'healthy',
      timestamp: new Date().toISOString()
    });
  });

  app.use('/api', apiRouter);

  app.use(notFoundHandler);
  app.use(globalErrorHandler);

  return app;
}