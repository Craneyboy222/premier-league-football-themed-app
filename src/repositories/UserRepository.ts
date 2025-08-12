import { Pool } from 'pg';
import { IUser } from '../models/User';
import { BaseRepository } from './BaseRepository';

export class UserRepository extends BaseRepository<IUser> {
  constructor(pool: Pool) {
    super(pool, 'users');
  }

  async findByUsername(username: string): Promise<IUser | null> {
    try {
      const result = await this.pool.query('SELECT * FROM users WHERE username = $1', [username]);
      return result.rows[0] || null;
    } catch (error) {
      console.error('Error fetching user by username:', error);
      throw new Error('Database query failed');
    }
  }

  async findByEmail(email: string): Promise<IUser | null> {
    try {
      const result = await this.pool.query('SELECT * FROM users WHERE email = $1', [email]);
      return result.rows[0] || null;
    } catch (error) {
      console.error('Error fetching user by email:', error);
      throw new Error('Database query failed');
    }
  }
}