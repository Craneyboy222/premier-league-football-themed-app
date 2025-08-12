import AWS from 'aws-sdk';

const s3 = new AWS.S3();

export const uploadFileToS3 = async (bucketName: string, key: string, body: Buffer | string, contentType: string) => {
  const params = {
    Bucket: bucketName,
    Key: key,
    Body: body,
    ContentType: contentType
  };

  return await s3.upload(params).promise();
};

export const deleteFileFromS3 = async (bucketName: string, key: string) => {
  const params = {
    Bucket: bucketName,
    Key: key
  };

  return await s3.deleteObject(params).promise();
};