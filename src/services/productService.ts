import { Request, Response, NextFunction } from 'express';
import { validationResult } from 'express-validator';
import jwt from 'jsonwebtoken';
import { Pool } from 'pg';
import { logger } from '../utils/logger';
import { ProductError, ValidationError } from '../utils/errors';

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

// Middleware for checking JWT token
export const authenticateJWT = (req: Request, res: Response, next: NextFunction) => {
  const token = req.header('x-auth-token');

  if (!token) {
    logger.error('No token provided');
    return res.status(401).json({ message: 'Access denied. No token provided.' });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET!);
    req.user = decoded;
    next();
  } catch (err) {
    logger.error('Invalid token');
    res.status(400).json({ message: 'Invalid token.' });
  }
};

// Service to get all products
export const getAllProducts = async (req: Request, res: Response) => {
  try {
    const result = await pool.query('SELECT * FROM products');
    res.json(result.rows);
  } catch (error) {
    logger.error('Error retrieving products', error);
    throw new ProductError('Could not retrieve products');
  }
};

// Service to create a new product
export const createProduct = async (req: Request, res: Response) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    logger.error('Validation errors', errors.array());
    throw new ValidationError(errors.array());
  }

  const { name, description, price } = req.body;

  try {
    const result = await pool.query(
      'INSERT INTO products (name, description, price) VALUES ($1, $2, $3) RETURNING *',
      [name, description, price]
    );
    res.status(201).json(result.rows[0]);
  } catch (error) {
    logger.error('Error creating product', error);
    throw new ProductError('Could not create product');
  }
};

// Service to update a product
export const updateProduct = async (req: Request, res: Response) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    logger.error('Validation errors', errors.array());
    throw new ValidationError(errors.array());
  }

  const { id } = req.params;
  const { name, description, price } = req.body;

  try {
    const result = await pool.query(
      'UPDATE products SET name = $1, description = $2, price = $3 WHERE id = $4 RETURNING *',
      [name, description, price, id]
    );

    if (result.rows.length === 0) {
      logger.error('Product not found');
      return res.status(404).json({ message: 'Product not found' });
    }

    res.json(result.rows[0]);
  } catch (error) {
    logger.error('Error updating product', error);
    throw new ProductError('Could not update product');
  }
};

// Service to delete a product
export const deleteProduct = async (req: Request, res: Response) => {
  const { id } = req.params;

  try {
    const result = await pool.query('DELETE FROM products WHERE id = $1 RETURNING *', [id]);

    if (result.rowCount === 0) {
      logger.error('Product not found');
      return res.status(404).json({ message: 'Product not found' });
    }

    res.status(204).send();
  } catch (error) {
    logger.error('Error deleting product', error);
    throw new ProductError('Could not delete product');
  }
};
