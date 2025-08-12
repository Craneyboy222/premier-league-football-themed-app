import express, { Request, Response, NextFunction } from 'express';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { body, param, validationResult } from 'express-validator';
import { Pool } from 'pg';
import { authenticateToken } from '../middleware/authMiddleware';

const router = express.Router();
const pool = new Pool(); // Configure your PostgreSQL connection here

// Helper function to generate JWT token
const generateAccessToken = (userId: number) => {
  return jwt.sign({ userId }, process.env.JWT_SECRET!, { expiresIn: '1h' });
};

// GET /api/v1/users/:id - Retrieve user profile information
router.get(
  '/:id',
  authenticateToken,
  param('id').isInt(),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      validationResult(req).throw();
      const { id } = req.params;
      const { rows } = await pool.query('SELECT id, username, email, favorite_team, created_at FROM users WHERE id = $1', [id]);
      if (rows.length === 0) {
        return res.status(404).json({ message: 'User not found' });
      }
      res.json(rows[0]);
    } catch (error) {
      next(error);
    }
  }
);

// POST /api/v1/users - Create a new user
router.post(
  '/',
  body('username').isString().isLength({ min: 3 }),
  body('email').isEmail(),
  body('password').isString().isLength({ min: 6 }),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      validationResult(req).throw();
      const { username, email, password } = req.body;
      const passwordHash = await bcrypt.hash(password, 10);
      const { rows } = await pool.query(
        'INSERT INTO users (username, email, password_hash) VALUES ($1, $2, $3) RETURNING id, username, email',
        [username, email, passwordHash]
      );
      const token = generateAccessToken(rows[0].id);
      res.status(201).json({ user: rows[0], token });
    } catch (error) {
      if (error.code === '23505') { // Unique violation
        res.status(409).json({ message: 'Username or email already exists' });
      } else {
        next(error);
      }
    }
  }
);

// PUT /api/v1/users/:id - Update user profile
router.put(
  '/:id',
  authenticateToken,
  param('id').isInt(),
  body('username').optional().isString().isLength({ min: 3 }),
  body('email').optional().isEmail(),
  body('favorite_team').optional().isInt(),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      validationResult(req).throw();
      const { id } = req.params;
      const { username, email, favorite_team } = req.body;
      const fields = { username, email, favorite_team };
      const setString = Object.keys(fields)
        .filter(key => fields[key] !== undefined)
        .map((key, index) => `${key} = $${index + 2}`)
        .join(', ');
      const values = Object.values(fields).filter(value => value !== undefined);
      if (setString) {
        await pool.query(
          `UPDATE users SET ${setString} WHERE id = $1 RETURNING id, username, email, favorite_team`,
          [id, ...values]
        );
        res.json({ message: 'User updated successfully' });
      } else {
        res.status(400).json({ message: 'No valid fields to update' });
      }
    } catch (error) {
      next(error);
    }
  }
);

// DELETE /api/v1/users/:id - Delete user account
router.delete(
  '/:id',
  authenticateToken,
  param('id').isInt(),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      validationResult(req).throw();
      const { id } = req.params;
      const { rowCount } = await pool.query('DELETE FROM users WHERE id = $1', [id]);
      if (rowCount === 0) {
        return res.status(404).json({ message: 'User not found' });
      }
      res.json({ message: 'User deleted successfully' });
    } catch (error) {
      next(error);
    }
  }
);

// Error handling middleware
router.use((error: any, req: Request, res: Response, next: NextFunction) => {
  console.error(error); // Log error for debugging
  if (error instanceof Error) {
    return res.status(500).json({ message: error.message });
  }
  res.status(500).json({ message: 'An unexpected error occurred' });
});

export default router;