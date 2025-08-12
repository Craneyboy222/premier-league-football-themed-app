import { Pool } from 'pg';
import { processEnv } from './utils';

const pool = new Pool({
  user: processEnv('DB_USER'),
  host: processEnv('DB_HOST'),
  database: processEnv('DB_NAME'),
  password: processEnv('DB_PASSWORD'),
  port: parseInt(processEnv('DB_PORT') || '5432'),
});

export const query = async (text: string, params?: any[]): Promise<any> => {
  const client = await pool.connect();
  try {
    const result = await client.query(text, params);
    return result.rows;
  } catch (err) {
    console.error('Database query error', err);
    throw err;
  } finally {
    client.release();
  }
};

export const closePool = async (): Promise<void> => {
  await pool.end();
};
