import { Request, Response, NextFunction } from 'express';
import morgan from 'morgan';

morgan.token('id', (req) => req.ip);

export const logger = morgan(':id :method :url :status :res[content-length] - :response-time ms', {
  stream: {
    write: (message: string) => {
      console.info(`[LOG] ${message.trim()}`);
    }
  }
});