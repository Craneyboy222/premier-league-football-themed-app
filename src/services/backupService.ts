import { exec } from 'child_process';

export class BackupService {
  public async backupDatabase(filePath: string): Promise<void> {
    const command = `pg_dump -U $DB_USER -h $DB_HOST -d $DB_NAME -F c -b -v -f ${filePath}`;
    exec(command, (error, stdout, stderr) => {
      if (error) {
        console.error(`Error backing up database: ${stderr}`);
        throw error;
      }
      console.log(`Database backup completed successfully: ${stdout}`);
    });
  }
}
