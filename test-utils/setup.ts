import { Pool } from 'pg';

const pool = new Pool({ connectionString: process.env.DATABASE_URL });

beforeAll(async () => {
  await pool.query('CREATE TABLE IF NOT EXISTS users (id SERIAL PRIMARY KEY, username VARCHAR(255) UNIQUE NOT NULL, password_hash VARCHAR(255) NOT NULL, email VARCHAR(255) UNIQUE NOT NULL, favorite_team INT, created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP);');
});

afterAll(async () => {
  await pool.query('DROP TABLE IF EXISTS users;');
  await pool.end();
});