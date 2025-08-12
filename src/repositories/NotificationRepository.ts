import { Pool } from 'pg';
import { INotification } from '../models/Notification';
import { BaseRepository } from './BaseRepository';

export class NotificationRepository extends BaseRepository<INotification> {
  constructor(pool: Pool) {
    super(pool, 'notifications');
  }

  async findByUserId(userId: number): Promise<INotification[]> {
    try {
      const result = await this.pool.query('SELECT * FROM notifications WHERE user_id = $1', [userId]);
      return result.rows;
    } catch (error) {
      console.error('Error fetching notifications by user ID:', error);
      throw new Error('Database query failed');
    }
  }
}