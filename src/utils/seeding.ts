import { query } from './database';
import { Logger } from './logger';

export const seedDatabase = async (seedData: Array<{ text: string, params?: any[] }>) => {
  try {
    for (const seed of seedData) {
      await query(seed.text, seed.params);
    }
    Logger.info('Seeding successful');
  } catch (err) {
    Logger.error('Seeding failed', err);
    throw err;
  }
};