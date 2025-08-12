import { Pool } from 'pg';
import { Logger } from './logger';

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false }
});

export const query = async (text: string, params?: any[]) => {
  const client = await pool.connect();
  try {
    const res = await client.query(text, params);
    return res.rows;
  } catch (err) {
    Logger.error('Database query error', err);
    throw err;
  } finally {
    client.release();
  }
};

export const transaction = async (queries: Array<{ text: string; params?: any[] }>) => {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    for (const query of queries) {
      await client.query(query.text, query.params);
    }
    await client.query('COMMIT');
  } catch (err) {
    await client.query('ROLLBACK');
    Logger.error('Transaction error', err);
    throw err;
  } finally {
    client.release();
  }
};