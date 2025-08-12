import { Pool } from 'pg';
import { createUser, getUserById, updateUser, deleteUser } from '../src/database/users';

const pool = new Pool({ connectionString: process.env.DATABASE_URL });

beforeAll(async () => {
  await pool.query('CREATE TABLE IF NOT EXISTS users (id SERIAL PRIMARY KEY, username VARCHAR(255) UNIQUE NOT NULL, password_hash VARCHAR(255) NOT NULL, email VARCHAR(255) UNIQUE NOT NULL, favorite_team INT, created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP);');
});

afterAll(async () => {
  await pool.query('DROP TABLE IF EXISTS users;');
  await pool.end();
});

describe('User Database Services', () => {
  test('createUser should add a user to the database', async () => {
    const user = await createUser(pool, 'testuser', 'hashedpassword', 'test@example.com');
    expect(user).toHaveProperty('id');
  });

  test('getUserById should retrieve a user from the database', async () => {
    const user = await createUser(pool, 'anotheruser', 'hashedpassword', 'another@example.com');
    const fetchedUser = await getUserById(pool, user.id);
    expect(fetchedUser).toMatchObject({ username: 'anotheruser', email: 'another@example.com' });
  });

  test('updateUser should modify user details in the database', async () => {
    const user = await createUser(pool, 'updateuser', 'hashedpassword', 'update@example.com');
    await updateUser(pool, user.id, { email: 'updated@example.com' });
    const updatedUser = await getUserById(pool, user.id);
    expect(updatedUser.email).toBe('updated@example.com');
  });

  test('deleteUser should remove a user from the database', async () => {
    const user = await createUser(pool, 'deleteuser', 'hashedpassword', 'delete@example.com');
    await deleteUser(pool, user.id);
    const deletedUser = await getUserById(pool, user.id);
    expect(deletedUser).toBeNull();
  });
});