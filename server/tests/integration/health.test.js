import request from 'supertest';
import { createApp } from '../../src/app.js';

describe('GymFlow API Health Smoke Tests', () => {
  const app = createApp();

  test('GET /api/health returns 200 healthy service payload', async () => {
    const response = await request(app).get('/api/health');

    expect(response.statusCode).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.service).toBe('gymflow-api');
  });

  test('Unknown endpoint returns standardized 404 JSON error', async () => {
    const response = await request(app).get('/api/non-existent-endpoint');

    expect(response.statusCode).toBe(404);
    expect(response.body.success).toBe(false);
  });
});
