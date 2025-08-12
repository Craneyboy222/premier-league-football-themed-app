import { Pool } from 'pg';
import { IProduct } from '../models/Product';
import { BaseRepository } from './BaseRepository';

export class ProductRepository extends BaseRepository<IProduct> {
  constructor(pool: Pool) {
    super(pool, 'products');
  }

  async findByCategory(categoryId: number): Promise<IProduct[]> {
    try {
      const result = await this.pool.query('SELECT * FROM products WHERE category_id = $1', [categoryId]);
      return result.rows;
    } catch (error) {
      console.error('Error fetching products by category:', error);
      throw new Error('Database query failed');
    }
  }
}