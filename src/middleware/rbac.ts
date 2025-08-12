
import { Request, Response, NextFunction } from 'express';
import { UserRole } from '../types/auth';

// Middleware for role-based access control
export const checkRole = (requiredRole: UserRole) => {
  return (req: Request, res: Response, next: NextFunction) => {
    if (req.user.role !== requiredRole) {
      return res.status(403).json({ message: 'You do not have the necessary permissions to perform this action.' });
    }
    next();
  };
};
