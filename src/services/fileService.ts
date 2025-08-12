import AWS from 'aws-sdk';
import { logger } from '../utils/logger';

const s3 = new AWS.S3();

export class FileService {
  public static async uploadFile(file: any): Promise<string> {
    const params = {
      Bucket: process.env.AWS_S3_BUCKET_NAME,
      Key: file.originalname,
      Body: file.buffer
    };

    try {
      const data = await s3.upload(params).promise();
      return data.Location;
    } catch (error) {
      logger.error('Error uploading file: ', error);
      throw new Error('File upload failed');
    }
  }

  public static async deleteFile(key: string): Promise<void> {
    const params = {
      Bucket: process.env.AWS_S3_BUCKET_NAME,
      Key: key
    };

    try {
      await s3.deleteObject(params).promise();
    } catch (error) {
      logger.error('Error deleting file: ', error);
      throw new Error('File deletion failed');
    }
  }
}