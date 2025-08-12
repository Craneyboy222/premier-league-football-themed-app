import { Pool } from 'pg';
import { ICategory } from '../models/Category';
import { BaseRepository } from './BaseRepository';

export class CategoryRepository extends BaseRepository<ICategory> {
  constructor(pool: Pool) {
    super(pool, 'categories');
  }

  async findAll(): Promise<ICategory[]> {
    try {
      const result = await this.pool.query('SELECT * FROM categories');
      return result.rows;
    } catch (error) {
      console.error('Error fetching categories:', error);
      throw new Error('Database query failed');
    }
  }
}