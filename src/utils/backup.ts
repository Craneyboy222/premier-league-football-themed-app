import { exec } from 'child_process';
import { Logger } from './logger';

export const backupDatabase = (backupPath: string) => {
  const command = `pg_dump ${process.env.DATABASE_URL} -f ${backupPath}`;
  exec(command, (error, stdout, stderr) => {
    if (error) {
      Logger.error('Database backup failed', error);
      return;
    }
    Logger.info('Database backup successful', stdout);
  });
};