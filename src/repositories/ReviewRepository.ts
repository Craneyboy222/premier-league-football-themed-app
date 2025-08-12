import { Pool } from 'pg';
import { IReview } from '../models/Review';
import { BaseRepository } from './BaseRepository';

export class ReviewRepository extends BaseRepository<IReview> {
  constructor(pool: Pool) {
    super(pool, 'reviews');
  }

  async findByProductId(productId: number): Promise<IReview[]> {
    try {
      const result = await this.pool.query('SELECT * FROM reviews WHERE product_id = $1', [productId]);
      return result.rows;
    } catch (error) {
      console.error('Error fetching reviews by product ID:', error);
      throw new Error('Database query failed');
    }
  }
}