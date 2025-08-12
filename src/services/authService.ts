import jwt from 'jsonwebtoken';
import bcrypt from 'bcrypt';
import { Request, Response, NextFunction } from 'express';
import { Pool } from 'pg';
import { body, validationResult } from 'express-validator';

const pool = new Pool();

const JWT_SECRET = process.env.JWT_SECRET || 'your_jwt_secret';
const TOKEN_EXPIRATION = '1h';

interface User {
  id: number;
  username: string;
  password_hash: string;
  email: string;
  favorite_team: number | null;
}

export const registerUser = async (req: Request, res: Response, next: NextFunction) => {
  await body('username').isString().notEmpty().run(req);
  await body('password').isString().isLength({ min: 8 }).run(req);
  await body('email').isEmail().run(req);

  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const { username, password, email, favoriteTeam } = req.body;

  try {
    const client = await pool.connect();
    const passwordHash = await bcrypt.hash(password, 10);

    const result = await client.query(
      'INSERT INTO users (username, password_hash, email, favorite_team) VALUES ($1, $2, $3, $4) RETURNING id, username, email, favorite_team',
      [username, passwordHash, email, favoriteTeam]
    );

    const user: User = result.rows[0];

    const token = jwt.sign({ id: user.id, username: user.username }, JWT_SECRET, { expiresIn: TOKEN_EXPIRATION });

    res.status(201).json({ token, user });
  } catch (err) {
    console.error('Error registering user:', err);
    res.status(500).json({ error: 'Internal Server Error' });
  }
};

export const loginUser = async (req: Request, res: Response, next: NextFunction) => {
  await body('username').isString().notEmpty().run(req);
  await body('password').isString().notEmpty().run(req);

  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const { username, password } = req.body;

  try {
    const client = await pool.connect();

    const result = await client.query('SELECT * FROM users WHERE username = $1', [username]);
    const user: User = result.rows[0];

    if (!user || !(await bcrypt.compare(password, user.password_hash))) {
      return res.status(401).json({ error: 'Invalid username or password' });
    }

    const token = jwt.sign({ id: user.id, username: user.username }, JWT_SECRET, { expiresIn: TOKEN_EXPIRATION });

    res.status(200).json({ token, user });
  } catch (err) {
    console.error('Error logging in user:', err);
    res.status(500).json({ error: 'Internal Server Error' });
  }
};

export const authenticateToken = (req: Request, res: Response, next: NextFunction) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ error: 'No token provided' });
  }

  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) {
      return res.status(403).json({ error: 'Invalid token' });
    }

    req.user = user;
    next();
  });
};
