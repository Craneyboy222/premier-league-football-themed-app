import request from 'supertest';
import app from '../app';
describe('API Endpoints', () => {
  test('GET /api/v1/users/:id should return user data', async () => {
    const response = await request(app).get('/api/v1/users/1');
    expect(response.status).toBe(200);
    expect(response.body).toHaveProperty('username');
  });

  test('POST /api/v1/users should create a new user', async () => {
    const newUser = { username: 'newuser', password: 'password123', email: 'newuser@example.com' };
    const response = await request(app).post('/api/v1/users').send(newUser);
    expect(response.status).toBe(201);
    expect(response.body).toHaveProperty('id');
  });
});