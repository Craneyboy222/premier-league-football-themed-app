
import { Request } from 'express';
import fs from 'fs';
import path from 'path';

const auditLogPath = path.join(__dirname, '../../logs/audit.log');

export const logSecurityEvent = (req: Request, event: string) => {
  const logEntry = `${new Date().toISOString()} - ${event} - ${req.ip} - ${req.method} ${req.url} - User: ${req.user?.id || 'guest'}\n`;
  fs.appendFile(auditLogPath, logEntry, err => {
    if (err) {
      console.error('Failed to write audit log:', err);
    }
  });
};
