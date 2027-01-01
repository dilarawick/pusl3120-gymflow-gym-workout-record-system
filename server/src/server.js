import http from 'node:http';
import { Server } from 'socket.io';
import { createApp } from './app.js';
import { connectDatabase } from './config/db.js';
import { env } from './config/env.js';

async function bootstrap() {
  // Connect to MongoDB before starting the server
  await connectDatabase();

  // Create the Express application
  const app = createApp();

  // Create the HTTP server
  const httpServer = http.createServer(app);

  // Initialize Socket.IO
  const io = new Server(httpServer, {
    cors: {
      origin: env.clientOrigin,
      methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE']
    }
  });

  // Make Socket.IO accessible to Express routes and controllers
  app.set('io', io);

  // Start the backend server
  httpServer.listen(env.port, () => {
    console.log(`GymFlow API & WebSocket server listening on port ${env.port}`);
  });
}

// Handle server startup errors
bootstrap().catch((error) => {
  console.error('Failed to bootstrap GymFlow server:', error);
  process.exit(1);
});
