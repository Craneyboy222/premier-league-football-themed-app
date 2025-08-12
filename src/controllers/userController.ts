import { Request, Response, NextFunction } from 'express';
import { validationResult } from 'express-validator';
import { getUserById, createUser, updateUser, deleteUser } from '../services/userService';
import { logger } from '../utils/logger';

export const getUserProfile = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const userId = parseInt(req.params.id, 10);
    const user = await getUserById(userId);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    res.json(user);
  } catch (error) {
    logger.error('Error fetching user profile', error);
    next(error);
  }
};

export const createUserProfile = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    const newUser = await createUser(req.body);
    res.status(201).json(newUser);
  } catch (error) {
    logger.error('Error creating user profile', error);
    next(error);
  }
};

export const updateUserProfile = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const userId = parseInt(req.params.id, 10);
    const updatedUser = await updateUser(userId, req.body);
    if (!updatedUser) {
      return res.status(404).json({ message: 'User not found' });
    }
    res.json(updatedUser);
  } catch (error) {
    logger.error('Error updating user profile', error);
    next(error);
  }
};

export const deleteUserProfile = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const userId = parseInt(req.params.id, 10);
    const deleted = await deleteUser(userId);
    if (!deleted) {
      return res.status(404).json({ message: 'User not found' });
    }
    res.status(204).send();
  } catch (error) {
    logger.error('Error deleting user profile', error);
    next(error);
  }
};