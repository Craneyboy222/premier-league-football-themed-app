import { Request, Response } from 'express';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { Pool } from 'pg';
import { body, validationResult } from 'express-validator';
import { logger } from '../utils/logger';

const pool = new Pool({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_DATABASE,
  password: process.env.DB_PASSWORD,
  port: Number(process.env.DB_PORT),
});

const JWT_SECRET = process.env.JWT_SECRET || 'your_jwt_secret';

interface User {
  id: number;
  username: string;
  password_hash: string;
  email: string;
  favorite_team: number | null;
  created_at: Date;
}

// Middleware for validating user creation
export const validateUserCreation = [
  body('username').isString().isLength({ min: 3 }),
  body('password').isString().isLength({ min: 6 }),
  body('email').isEmail(),
];

// Create a new user
export const createUser = async (req: Request, res: Response) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  const { username, password, email } = req.body;

  try {
    const client = await pool.connect();
    const hashedPassword = await bcrypt.hash(password, 10);
    const result = await client.query(
      'INSERT INTO users (username, password_hash, email) VALUES ($1, $2, $3) RETURNING id',
      [username, hashedPassword, email]
    );
    client.release();
    res.status(201).json({ id: result.rows[0].id });
  } catch (error) {
    logger.error('Error creating user:', error);
    res.status(500).json({ message: 'Internal Server Error' });
  }
};

// Authenticate user and generate JWT
export const authenticateUser = async (req: Request, res: Response) => {
  const { username, password } = req.body;

  try {
    const client = await pool.connect();
    const result = await client.query('SELECT * FROM users WHERE username = $1', [username]);
    client.release();

    if (result.rows.length === 0) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const user: User = result.rows[0];
    const isPasswordValid = await bcrypt.compare(password, user.password_hash);

    if (!isPasswordValid) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const token = jwt.sign({ userId: user.id }, JWT_SECRET, { expiresIn: '1h' });
    res.status(200).json({ token });
  } catch (error) {
    logger.error('Error authenticating user:', error);
    res.status(500).json({ message: 'Internal Server Error' });
  }
};

// Middleware for checking authentication
export const isAuthenticated = (req: Request, res: Response, next: Function) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) return res.status(401).json({ message: 'Access token is missing or invalid' });

  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) return res.status(403).json({ message: 'Invalid token' });
    req.user = user;
    next();
  });
};

// Retrieve user profile
export const getUserProfile = async (req: Request, res: Response) => {
  const userId = req.params.id;
  try {
    const client = await pool.connect();
    const result = await client.query('SELECT id, username, email, favorite_team FROM users WHERE id = $1', [userId]);
    client.release();

    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.status(200).json(result.rows[0]);
  } catch (error) {
    logger.error('Error retrieving user profile:', error);
    res.status(500).json({ message: 'Internal Server Error' });
  }
};

// Update user profile
export const updateUserProfile = async (req: Request, res: Response) => {
  const userId = req.params.id;
  const { email, favorite_team } = req.body;

  try {
    const client = await pool.connect();
    await client.query('UPDATE users SET email = $1, favorite_team = $2 WHERE id = $3', [email, favorite_team, userId]);
    client.release();
    res.status(200).json({ message: 'User profile updated successfully' });
  } catch (error) {
    logger.error('Error updating user profile:', error);
    res.status(500).json({ message: 'Internal Server Error' });
  }
};

// Delete user account
export const deleteUser = async (req: Request, res: Response) => {
  const userId = req.params.id;

  try {
    const client = await pool.connect();
    await client.query('DELETE FROM users WHERE id = $1', [userId]);
    client.release();
    res.status(200).json({ message: 'User account deleted successfully' });
  } catch (error) {
    logger.error('Error deleting user account:', error);
    res.status(500).json({ message: 'Internal Server Error' });
  }
};
