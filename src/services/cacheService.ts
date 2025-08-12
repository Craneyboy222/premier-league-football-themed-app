import Redis from 'ioredis';
import { logger } from '../utils/logger';

const redisClient = new Redis();

export class CacheService {
  public static async get(key: string): Promise<string | null> {
    try {
      return await redisClient.get(key);
    } catch (error) {
      logger.error('Error in getting cache: ', error);
      return null;
    }
  }

  public static async set(key: string, value: string, ttl: number): Promise<void> {
    try {
      await redisClient.set(key, value, 'EX', ttl);
    } catch (error) {
      logger.error('Error in setting cache: ', error);
    }
  }
}