import request from 'supertest';
import app from '../app';
describe('Authentication Integration Tests', () => {
  test('should login with valid credentials', async () => {
    const response = await request(app).post('/api/v1/login').send({ username: 'user1', password: 'password1' });
    expect(response.status).toBe(200);
    expect(response.body).toHaveProperty('token');
  });

  test('should fail login with invalid credentials', async () => {
    const response = await request(app).post('/api/v1/login').send({ username: 'user1', password: 'wrongpassword' });
    expect(response.status).toBe(401);
  });
});