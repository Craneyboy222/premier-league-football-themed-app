import { Request, Response, NextFunction } from 'express';
import { User } from '../models/User';
import { Role } from '../models/Role';
import { logger } from '../utils/logger';

export class AdminService {
  public static async checkAdmin(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const userId = req.user.id;
      const user = await User.findById(userId).populate('role');

      if (user.role.name !== 'admin') {
        res.status(403).json({ message: 'Access denied' });
        return;
      }

      next();
    } catch (error) {
      logger.error('Error in admin check: ', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  }

  public static async assignRole(userId: string, roleName: string): Promise<void> {
    try {
      const role = await Role.findOne({ name: roleName });
      if (!role) throw new Error('Role not found');

      await User.findByIdAndUpdate(userId, { role: role._id });
    } catch (error) {
      logger.error('Error in assigning role: ', error);
      throw new Error('Role assignment failed');
    }
  }
}