import { Request, Response, NextFunction } from 'express';
import { logger } from '../utils/logger';
import { WebSocketServer } from 'ws';

export class NotificationService {
  private wss: WebSocketServer;

  constructor(server: any) {
    this.wss = new WebSocketServer({ server });
    this.wss.on('connection', (ws) => {
      ws.on('message', (message) => {
        logger.info('Received message:', message);
      });
    });
  }

  async sendNotification(message: string) {
    try {
      this.wss.clients.forEach((client) => {
        if (client.readyState === client.OPEN) {
          client.send(message);
        }
      });
      logger.info('Notification sent to all clients');
    } catch (error) {
      logger.error('Error sending notification:', error);
    }
  }
}
