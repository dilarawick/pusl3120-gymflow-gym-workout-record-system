import http from 'node:http';
import { Server } from 'socket.io';
import { createApp } from './app.js';
import { connectDatabase } from './config/db.js';
import { env } from './config/env.js';

async function bootstrap() {
  await connectDatabase();

  const app = createApp();
  const httpServer = http.createServer(app);

  const io = new Server(httpServer, {
    cors: {
      origin: env.clientOrigin,
      methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE']
    }
  });

  app.set('io', io);

  httpServer.listen(env.port, () => {
    console.log(`GymFlow API & WebSocket server listening on port ${env.port}`);
  });
}

bootstrap().catch((error) => {
  console.error('Failed to bootstrap GymFlow server:', error);
  process.exit(1);
});
