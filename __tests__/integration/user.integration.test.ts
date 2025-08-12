import request from 'supertest';
import app from '../app';
describe('User Integration Tests', () => {
  test('should get user profile', async () => {
    const response = await request(app).get('/api/v1/users/1');
    expect(response.status).toBe(200);
    expect(response.body).toHaveProperty('username');
  });

  test('should update user profile', async () => {
    const updateData = { favorite_team: 2 };
    const response = await request(app).put('/api/v1/users/1').send(updateData);
    expect(response.status).toBe(200);
    expect(response.body.favorite_team).toBe(2);
  });
});