import express, { Request, Response, NextFunction } from 'express';
import { body, param, validationResult } from 'express-validator';
import { authenticateAdmin, authorizeAdmin } from '../middleware/auth';
import { logger } from '../middleware/logger';
import { getUsers, getUserById, updateUser, deleteUser, createNews, updateNews, deleteNews, getComments, deleteComment } from '../controllers/adminController';

const router = express.Router();

// Middleware for error handling
const errorHandler = (err: any, req: Request, res: Response, next: NextFunction) => {
  logger.error(err.message);
  res.status(500).json({ error: 'Internal Server Error' });
};

// Admin authentication and authorization
router.use(authenticateAdmin);
router.use(authorizeAdmin);

// Admin routes

// Get all users
router.get('/users', getUsers);

// Get user by ID
router.get('/users/:id',
  param('id').isInt(),
  (req: Request, res: Response, next: NextFunction) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    next();
  },
  getUserById
);

// Update user
router.put('/users/:id',
  param('id').isInt(),
  body('email').isEmail().optional(),
  body('password').isString().optional(),
  (req: Request, res: Response, next: NextFunction) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    next();
  },
  updateUser
);

// Delete user
router.delete('/users/:id',
  param('id').isInt(),
  (req: Request, res: Response, next: NextFunction) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    next();
  },
  deleteUser
);

// Create news article
router.post('/news',
  body('title').isString(),
  body('content').isString(),
  (req: Request, res: Response, next: NextFunction) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    next();
  },
  createNews
);

// Update news article
router.put('/news/:id',
  param('id').isInt(),
  body('title').isString().optional(),
  body('content').isString().optional(),
  (req: Request, res: Response, next: NextFunction) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    next();
  },
  updateNews
);

// Delete news article
router.delete('/news/:id',
  param('id').isInt(),
  (req: Request, res: Response, next: NextFunction) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    next();
  },
  deleteNews
);

// Get comments for a news article
router.get('/comments/:news_id',
  param('news_id').isInt(),
  (req: Request, res: Response, next: NextFunction) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    next();
  },
  getComments
);

// Delete a comment
router.delete('/comments/:id',
  param('id').isInt(),
  (req: Request, res: Response, next: NextFunction) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    next();
  },
  deleteComment
);

// Apply error handler middleware
router.use(errorHandler);

export default router;
