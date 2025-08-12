import { Pool } from 'pg';
import { processEnv } from '../lib/utils';

export class DatabaseService {
  private pool: Pool;

  constructor() {
    this.pool = new Pool({
      user: processEnv('DB_USER'),
      host: processEnv('DB_HOST'),
      database: processEnv('DB_NAME'),
      password: processEnv('DB_PASSWORD'),
      port: parseInt(processEnv('DB_PORT') || '5432'),
    });
  }

  public async query(text: string, params?: any[]): Promise<any> {
    const client = await this.pool.connect();
    try {
      const result = await client.query(text, params);
      return result.rows;
    } catch (err) {
      console.error('Database query error', err);
      throw err;
    } finally {
      client.release();
    }
  }

  public async closePool(): Promise<void> {
    await this.pool.end();
  }
}
