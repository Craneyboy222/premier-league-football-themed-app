/* Backup configuration */
export const BACKUP_CONFIG = {
  frequency: 'daily', // Options: 'hourly', 'daily', 'weekly'
  retentionPeriod: 30, // Days to retain backups
  storageLocation: process.env.BACKUP_STORAGE_LOCATION || 's3://my-app-backups',
  encryption: true, // Enable encryption for backups
  notificationEmail: process.env.BACKUP_NOTIFICATION_EMAIL || 'admin@example.com'
};