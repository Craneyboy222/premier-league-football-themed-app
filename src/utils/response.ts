import { Response } from 'express';

export const successResponse = (res: Response, data: any, message = 'Success') => {
  return res.status(200).json({
    success: true,
    message,
    data
  });
};

export const errorResponse = (res: Response, message = 'An error occurred', code = 500, errors = null) => {
  return res.status(code).json({
    success: false,
    message,
    errors
  });
};