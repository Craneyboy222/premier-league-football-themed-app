import { Pool } from 'pg';
import { IOrder } from '../models/Order';
import { BaseRepository } from './BaseRepository';

export class OrderRepository extends BaseRepository<IOrder> {
  constructor(pool: Pool) {
    super(pool, 'orders');
  }

  async findByUserId(userId: number): Promise<IOrder[]> {
    try {
      const result = await this.pool.query('SELECT * FROM orders WHERE user_id = $1', [userId]);
      return result.rows;
    } catch (error) {
      console.error('Error fetching orders by user ID:', error);
      throw new Error('Database query failed');
    }
  }
}