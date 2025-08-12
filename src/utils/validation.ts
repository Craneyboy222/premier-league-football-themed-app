import { body, param, query } from 'express-validator';

export const validateUserId = param('id').isInt({ gt: 0 }).withMessage('User ID must be a positive integer');

export const validateUserRegistration = [
  body('username').isString().isLength({ min: 3 }).withMessage('Username must be at least 3 characters long'),
  body('email').isEmail().withMessage('Must be a valid email address'),
  body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters long')
];

export const validateTeamId = param('id').isInt({ gt: 0 }).withMessage('Team ID must be a positive integer');

// Additional validations can be added here as needed.