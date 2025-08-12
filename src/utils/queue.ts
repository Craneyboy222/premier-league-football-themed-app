import { Queue } from 'bull';

const queue = new Queue('tasks');

export const addTaskToQueue = async (taskName: string, data: any) => {
  return await queue.add(taskName, data);
};

export const processQueue = (taskName: string, callback: (job) => Promise<any>) => {
  queue.process(taskName, async (job, done) => {
    try {
      await callback(job);
      done();
    } catch (error) {
      done(error);
    }
  });
};

export const getQueueStatus = async () => {
  const jobCounts = await queue.getJobCounts();
  return jobCounts;
};