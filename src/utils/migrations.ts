import { query } from './database';
import { Logger } from './logger';

export const runMigration = async (migrationSQL: string) => {
  try {
    await query(migrationSQL);
    Logger.info('Migration successful');
  } catch (err) {
    Logger.error('Migration failed', err);
    throw err;
  }
};