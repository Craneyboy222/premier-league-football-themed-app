import express, { Request, Response, NextFunction } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { check, validationResult } from 'express-validator';
import { Pool } from 'pg';
import { User } from '../types';
import { authenticateToken } from '../middleware/authMiddleware';

const router = express.Router();
const pool = new Pool();
const JWT_SECRET = process.env.JWT_SECRET || 'your_jwt_secret';
const SALT_ROUNDS = 10;

// Register new user
router.post('/register', [
  check('username').notEmpty().withMessage('Username is required').isLength({ min: 3 }),
  check('email').isEmail().withMessage('Enter a valid email'),
  check('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters long')
], async (req: Request, res: Response, next: NextFunction) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const { username, email, password } = req.body;

  try {
    const client = await pool.connect();

    const userExists = await client.query('SELECT * FROM users WHERE email = $1', [email]);
    if (userExists.rowCount > 0) {
      client.release();
      return res.status(400).json({ message: 'Email already registered' });
    }

    const salt = await bcrypt.genSalt(SALT_ROUNDS);
    const passwordHash = await bcrypt.hash(password, salt);

    const insertUserQuery = 'INSERT INTO users (username, email, password_hash) VALUES ($1, $2, $3) RETURNING id';
    const result = await client.query(insertUserQuery, [username, email, passwordHash]);
    const newUser: User = result.rows[0];

    const token = jwt.sign({ userId: newUser.id }, JWT_SECRET, { expiresIn: '1h' });

    client.release();

    res.status(201).json({ token });
  } catch (error) {
    next(error);
  }
});

// Login user
router.post('/login', [
  check('email').isEmail().withMessage('Enter a valid email'),
  check('password').notEmpty().withMessage('Password is required')
], async (req: Request, res: Response, next: NextFunction) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const { email, password } = req.body;

  try {
    const client = await pool.connect();

    const userResult = await client.query('SELECT * FROM users WHERE email = $1', [email]);
    if (userResult.rowCount === 0) {
      client.release();
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const user = userResult.rows[0];

    const isMatch = await bcrypt.compare(password, user.password_hash);
    if (!isMatch) {
      client.release();
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const token = jwt.sign({ userId: user.id }, JWT_SECRET, { expiresIn: '1h' });

    client.release();

    res.json({ token });
  } catch (error) {
    next(error);
  }
});

// Get user profile
router.get('/profile', authenticateToken, async (req: Request, res: Response, next: NextFunction) => {
  try {
    const userId = req.user.userId;
    const client = await pool.connect();

    const userResult = await client.query('SELECT id, username, email, favorite_team, created_at FROM users WHERE id = $1', [userId]);
    if (userResult.rowCount === 0) {
      client.release();
      return res.status(404).json({ message: 'User not found' });
    }

    const user = userResult.rows[0];

    client.release();

    res.json(user);
  } catch (error) {
    next(error);
  }
});

export default router;