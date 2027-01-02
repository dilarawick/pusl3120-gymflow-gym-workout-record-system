// Authentication and user management against an in-memory MongoDB.
import request from 'supertest';
import { MongoMemoryServer } from 'mongodb-memory-server';
import { createApp } from '../../src/app.js';
import { connectDatabase, disconnectDatabase } from '../../src/config/db.js';
import { hashPassword } from '../../src/controllers/auth.controller.js';
import User from '../../src/models/User.model.js';

let mongo;
const app = createApp();

const addUser = async (email, role, password = 'password123') =>
  User.create({ name: `${role} Test`, email, role, passwordHash: await hashPassword(password) });

const signIn = async (email, role, password = 'password123', remember = false) => {
  const agent = request.agent(app);
  const response = await agent.post('/api/auth/login').send({ email, role, password, remember });
  return { agent, response };
};

beforeAll(async () => {
  mongo = await MongoMemoryServer.create();
  await connectDatabase(mongo.getUri());
  await User.init();
}, 120000);

afterAll(async () => {
  await disconnectDatabase();
  await mongo.stop();
});

beforeEach(async () => {
  await User.deleteMany({});
  await addUser('admin@test.com', 'Admin');
  await addUser('member@test.com', 'Member');
});

describe('login', () => {
  test('signs in with an HTTP-only token and hides the password hash', async () => {
    const { agent, response } = await signIn('member@test.com', 'Member');
    expect(response.statusCode).toBe(200);
    expect(response.body.data.user.role).toBe('Member');
    expect(response.body.data.user.passwordHash).toBeUndefined();
    expect(response.headers['set-cookie'][0]).toMatch(/HttpOnly/);
    expect(response.headers['set-cookie'][0]).not.toMatch(/Max-Age/);

    const me = await agent.get('/api/auth/me');
    expect(me.body.data.user.email).toBe('member@test.com');
  });

  test('Remember me keeps the cookie for 30 days', async () => {
    const { response } = await signIn('member@test.com', 'Member', 'password123', true);
    expect(response.headers['set-cookie'][0]).toMatch(/Max-Age=2592000/);
  });

  test('rejects a wrong password or a wrong role', async () => {
    expect((await signIn('member@test.com', 'Member', 'wrongpass1')).response.statusCode).toBe(401);
    expect((await signIn('member@test.com', 'Admin')).response.statusCode).toBe(401);
  });

  test('blocks an email after 10 failed attempts', async () => {
    await addUser('locked@test.com', 'Member');
    for (let i = 0; i < 10; i += 1) await signIn('locked@test.com', 'Member', 'wrongpass1');
    expect((await signIn('locked@test.com', 'Member')).response.statusCode).toBe(429);
  }, 30000);

  test('has no public registration', async () => {
    const response = await request(app).post('/api/auth/register').send({});
    expect(response.statusCode).toBe(404);
  });

  test('refuses requests that are not JSON', async () => {
    const response = await request(app).post('/api/auth/login').type('form').send('email=a');
    expect(response.statusCode).toBe(415);
  });

  test('logout ends the session', async () => {
    const { agent } = await signIn('member@test.com', 'Member');
    await agent.post('/api/auth/logout').send({});
    expect((await agent.get('/api/auth/me')).body.data.user).toBeNull();
  });
});

describe('password change', () => {
  test('signs out other devices but keeps this one', async () => {
    const { agent: here } = await signIn('member@test.com', 'Member');
    const { agent: there } = await signIn('member@test.com', 'Member');

    const response = await here.post('/api/auth/password')
      .send({ currentPassword: 'password123', newPassword: 'brandnew123' });

    expect(response.statusCode).toBe(200);
    expect((await here.get('/api/auth/me')).body.data.user).not.toBeNull();
    expect((await there.get('/api/auth/me')).body.data.user).toBeNull();
    expect((await signIn('member@test.com', 'Member', 'brandnew123')).response.statusCode).toBe(200);
  });

  test('checks the current password and the new length', async () => {
    const { agent } = await signIn('member@test.com', 'Member');
    const change = (currentPassword, newPassword) =>
      agent.post('/api/auth/password').send({ currentPassword, newPassword });

    expect((await change('wrongpass1', 'brandnew123')).statusCode).toBe(400);
    expect((await change('password123', 'short')).statusCode).toBe(400);
  });
});

describe('user management (role-based access)', () => {
  test('needs a signed-in Admin', async () => {
    expect((await request(app).get('/api/auth/users')).statusCode).toBe(401);
    const { agent } = await signIn('member@test.com', 'Member');
    expect((await agent.get('/api/auth/users')).statusCode).toBe(403);
  });

  test('Admin can create, read, update and delete an account', async () => {
    const { agent } = await signIn('admin@test.com', 'Admin');
    const trainer = { name: 'New Trainer', email: 'New@Test.com', role: 'Trainer', password: 'start12345' };

    const created = await agent.post('/api/auth/users').send(trainer);
    expect(created.statusCode).toBe(201);
    expect(created.body.data.user.email).toBe('new@test.com');
    expect((await agent.post('/api/auth/users').send(trainer)).statusCode).toBe(409);
    expect((await signIn('new@test.com', 'Trainer', 'start12345')).response.statusCode).toBe(200);

    const list = await agent.get('/api/auth/users?role=Trainer');
    expect(list.body.data.users).toHaveLength(1);

    const { id } = created.body.data.user;
    const updated = await agent.patch(`/api/auth/users/${id}`).send({ status: 'Inactive' });
    expect(updated.body.data.user.status).toBe('Inactive');

    expect((await agent.delete(`/api/auth/users/${id}`).send({})).statusCode).toBe(200);
    expect((await agent.delete(`/api/auth/users/${id}`).send({})).statusCode).toBe(404);
  });

  test('Admin cannot delete or demote their own account', async () => {
    const { agent, response } = await signIn('admin@test.com', 'Admin');
    const { id } = response.body.data.user;
    expect((await agent.delete(`/api/auth/users/${id}`).send({})).statusCode).toBe(400);
    expect((await agent.patch(`/api/auth/users/${id}`).send({ role: 'Member' })).statusCode).toBe(400);
  });
});
