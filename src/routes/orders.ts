import express, { Request, Response, NextFunction } from 'express';
import { body, param, validationResult } from 'express-validator';
import { authenticateToken } from '../middleware/auth';
import { authorizeOrderAccess } from '../middleware/authorize';
import { createOrder, getOrderById, getAllOrders, updateOrderById, deleteOrderById } from '../controllers/orders';
import logger from '../utils/logger';

const router = express.Router();

// Middleware to handle validation results
const validate = (req: Request, res: Response, next: NextFunction) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};

// Create a new order
router.post(
  '/',
  authenticateToken,
  body('items').isArray({ min: 1 }).withMessage('Order must contain at least one item'),
  body('total').isFloat({ gt: 0 }).withMessage('Total must be greater than zero'),
  validate,
  async (req: Request, res: Response) => {
    try {
      const newOrder = await createOrder(req.user.id, req.body);
      res.status(201).json(newOrder);
    } catch (error) {
      logger.error('Error creating order', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  }
);

// Get all orders for authenticated user
router.get('/', authenticateToken, async (req: Request, res: Response) => {
  try {
    const orders = await getAllOrders(req.user.id);
    res.json(orders);
  } catch (error) {
    logger.error('Error fetching orders', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// Get a specific order by ID
router.get(
  '/:orderId',
  authenticateToken,
  param('orderId').isInt().withMessage('Order ID must be an integer'),
  validate,
  async (req: Request, res: Response) => {
    try {
      const order = await getOrderById(req.user.id, parseInt(req.params.orderId, 10));
      if (!order) {
        return res.status(404).json({ message: 'Order not found' });
      }
      res.json(order);
    } catch (error) {
      logger.error('Error fetching order', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  }
);

// Update an order by ID
router.put(
  '/:orderId',
  authenticateToken,
  authorizeOrderAccess,
  param('orderId').isInt().withMessage('Order ID must be an integer'),
  body('items').optional().isArray({ min: 1 }).withMessage('Order must contain at least one item'),
  body('total').optional().isFloat({ gt: 0 }).withMessage('Total must be greater than zero'),
  validate,
  async (req: Request, res: Response) => {
    try {
      const updatedOrder = await updateOrderById(req.user.id, parseInt(req.params.orderId, 10), req.body);
      if (!updatedOrder) {
        return res.status(404).json({ message: 'Order not found or no changes made' });
      }
      res.json(updatedOrder);
    } catch (error) {
      logger.error('Error updating order', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  }
);

// Delete an order by ID
router.delete(
  '/:orderId',
  authenticateToken,
  authorizeOrderAccess,
  param('orderId').isInt().withMessage('Order ID must be an integer'),
  validate,
  async (req: Request, res: Response) => {
    try {
      const deleted = await deleteOrderById(req.user.id, parseInt(req.params.orderId, 10));
      if (!deleted) {
        return res.status(404).json({ message: 'Order not found' });
      }
      res.status(204).send();
    } catch (error) {
      logger.error('Error deleting order', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  }
);

export default router;
