import request from 'supertest';
import app from '../src/app';

let userId;

beforeAll(async () => {
  const response = await request(app)
    .post('/api/v1/users')
    .send({ username: 'integrationUser', password: 'password123', email: 'integration@example.com' });
  userId = response.body.id;
});

afterAll(async () => {
  await request(app)
    .delete(`/api/v1/users/${userId}`);
});

describe('User API Endpoints', () => {
  test('GET /api/v1/users/:id should retrieve user profile information', async () => {
    const response = await request(app).get(`/api/v1/users/${userId}`);
    expect(response.status).toBe(200);
    expect(response.body).toHaveProperty('username', 'integrationUser');
  });

  test('PUT /api/v1/users/:id should update user profile', async () => {
    const response = await request(app)
      .put(`/api/v1/users/${userId}`)
      .send({ email: 'updatedintegration@example.com' });
    expect(response.status).toBe(200);
    expect(response.body.email).toBe('updatedintegration@example.com');
  });

  test('DELETE /api/v1/users/:id should delete user account', async () => {
    const response = await request(app).delete(`/api/v1/users/${userId}`);
    expect(response.status).toBe(204);
  });
});