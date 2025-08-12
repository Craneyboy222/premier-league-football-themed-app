import { Pool } from 'pg';

export class ConnectionPoolService {
  private static instance: Pool;

  private constructor() {}

  public static getInstance(): Pool {
    if (!ConnectionPoolService.instance) {
      ConnectionPoolService.instance = new Pool({
        user: process.env.DB_USER,
        host: process.env.DB_HOST,
        database: process.env.DB_NAME,
        password: process.env.DB_PASSWORD,
        port: parseInt(process.env.DB_PORT || '5432'),
        max: 20,
        idleTimeoutMillis: 30000,
        connectionTimeoutMillis: 2000,
      });
    }
    return ConnectionPoolService.instance;
  }
}
