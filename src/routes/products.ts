import express, { Request, Response, NextFunction } from 'express';
import { body, param, validationResult } from 'express-validator';
import jwt from 'jsonwebtoken';
import { verifyToken } from '../middleware/auth';
import { ProductController } from '../controllers/ProductController';
import { logger } from '../utils/logger';

const router = express.Router();
const productController = new ProductController();

// Middleware for error handling
const handleErrors = (req: Request, res: Response, next: NextFunction) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};

// Middleware for checking admin privileges
const isAdmin = (req: Request, res: Response, next: NextFunction) => {
  const token = req.headers['authorization']?.split(' ')[1];
  if (!token) {
    return res.status(403).json({ message: 'No token provided' });
  }

  jwt.verify(token, process.env.JWT_SECRET as string, (err, decoded) => {
    if (err) {
      return res.status(500).json({ message: 'Failed to authenticate token' });
    }
    if (decoded.role !== 'admin') {
      return res.status(403).json({ message: 'Admin privileges required' });
    }
    next();
  });
};

// Route to create a new product
router.post(
  '/',
  verifyToken,
  isAdmin,
  [body('name').isString(), body('price').isFloat(), body('description').isString()],
  handleErrors,
  async (req: Request, res: Response) => {
    try {
      const product = await productController.createProduct(req.body);
      res.status(201).json(product);
    } catch (error) {
      logger.error('Error creating product:', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  }
);

// Route to get a product by ID
router.get(
  '/:id',
  verifyToken,
  [param('id').isInt()],
  handleErrors,
  async (req: Request, res: Response) => {
    try {
      const product = await productController.getProductById(parseInt(req.params.id));
      if (!product) {
        return res.status(404).json({ message: 'Product not found' });
      }
      res.status(200).json(product);
    } catch (error) {
      logger.error('Error retrieving product:', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  }
);

// Route to update a product by ID
router.put(
  '/:id',
  verifyToken,
  isAdmin,
  [param('id').isInt(), body('name').isString(), body('price').isFloat(), body('description').isString()],
  handleErrors,
  async (req: Request, res: Response) => {
    try {
      const product = await productController.updateProduct(parseInt(req.params.id), req.body);
      if (!product) {
        return res.status(404).json({ message: 'Product not found' });
      }
      res.status(200).json(product);
    } catch (error) {
      logger.error('Error updating product:', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  }
);

// Route to delete a product by ID
router.delete(
  '/:id',
  verifyToken,
  isAdmin,
  [param('id').isInt()],
  handleErrors,
  async (req: Request, res: Response) => {
    try {
      const success = await productController.deleteProduct(parseInt(req.params.id));
      if (!success) {
        return res.status(404).json({ message: 'Product not found' });
      }
      res.status(204).send();
    } catch (error) {
      logger.error('Error deleting product:', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  }
);

export default router;
