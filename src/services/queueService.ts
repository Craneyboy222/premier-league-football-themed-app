import Queue from 'bull';
import { logger } from '../utils/logger';

const jobQueue = new Queue('jobQueue');

jobQueue.process(async (job) => {
  try {
    // Process job
    logger.info(`Processing job ${job.id}`);
  } catch (error) {
    logger.error('Error processing job: ', error);
  }
});

export class QueueService {
  public static async addJob(data: any): Promise<void> {
    try {
      await jobQueue.add(data);
    } catch (error) {
      logger.error('Error adding job to queue: ', error);
    }
  }
}