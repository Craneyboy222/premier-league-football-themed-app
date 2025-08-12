import { Request, Response, NextFunction } from 'express';

// Middleware to log request performance
export const performanceMiddleware = (req: Request, res: Response, next: NextFunction) => {
  const start = process.hrtime();
  res.on('finish', () => {
    const diff = process.hrtime(start);
    const time = diff[0] * 1e3 + diff[1] * 1e-6;
    console.log(`Request to ${req.path} took ${time.toFixed(3)} ms`);
  });
  next();
};