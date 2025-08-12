import { Pool } from 'pg';

export abstract class BaseRepository<T> {
  protected pool: Pool;
  protected tableName: string;

  constructor(pool: Pool, tableName: string) {
    this.pool = pool;
    this.tableName = tableName;
  }

  async findById(id: number): Promise<T | null> {
    try {
      const result = await this.pool.query(`SELECT * FROM ${this.tableName} WHERE id = $1`, [id]);
      return result.rows[0] || null;
    } catch (error) {
      console.error(`Error fetching from ${this.tableName} by ID:`, error);
      throw new Error('Database query failed');
    }
  }

  async create(entity: T): Promise<T> {
    // Implement create logic
    throw new Error('Create method not implemented');
  }

  async update(id: number, entity: T): Promise<void> {
    // Implement update logic
    throw new Error('Update method not implemented');
  }

  async delete(id: number): Promise<void> {
    try {
      await this.pool.query(`DELETE FROM ${this.tableName} WHERE id = $1`, [id]);
    } catch (error) {
      console.error(`Error deleting from ${this.tableName} by ID:`, error);
      throw new Error('Database query failed');
    }
  }
}