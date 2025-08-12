import { Request, Response, NextFunction } from 'express';
import { Order } from '../models/order';
import { validateOrderRequest } from '../validators/orderValidator';
import { authenticateUser } from '../middleware/authentication';
import { authorizeOrderAccess } from '../middleware/authorization';
import { logger } from '../utils/logger';

class OrderService {
  // Create a new order
  public static async createOrder(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      authenticateUser(req, res, async () => {
        const { error } = validateOrderRequest(req.body);
        if (error) {
          logger.error(`Validation error: ${error.details[0].message}`);
          return res.status(400).json({ error: error.details[0].message });
        }

        const order = new Order({ ...req.body, userId: req.user.id });
        await order.save();
        logger.info('Order created successfully', { orderId: order.id });
        res.status(201).json(order);
      });
    } catch (error) {
      logger.error('Error creating order', { error });
      next(error);
    }
  }

  // Retrieve order details
  public static async getOrder(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      authenticateUser(req, res, async () => {
        const orderId = req.params.id;
        const order = await Order.findById(orderId);

        if (!order) {
          logger.warn('Order not found', { orderId });
          return res.status(404).json({ error: 'Order not found' });
        }

        authorizeOrderAccess(req.user, order, () => {
          res.json(order);
        });
      });
    } catch (error) {
      logger.error('Error retrieving order', { error });
      next(error);
    }
  }

  // Update an existing order
  public static async updateOrder(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      authenticateUser(req, res, async () => {
        const orderId = req.params.id;
        const order = await Order.findById(orderId);

        if (!order) {
          logger.warn('Order not found', { orderId });
          return res.status(404).json({ error: 'Order not found' });
        }

        authorizeOrderAccess(req.user, order, async () => {
          const { error } = validateOrderRequest(req.body);
          if (error) {
            logger.error(`Validation error: ${error.details[0].message}`);
            return res.status(400).json({ error: error.details[0].message });
          }

          Object.assign(order, req.body);
          await order.save();
          logger.info('Order updated successfully', { orderId: order.id });
          res.json(order);
        });
      });
    } catch (error) {
      logger.error('Error updating order', { error });
      next(error);
    }
  }

  // Delete an order
  public static async deleteOrder(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      authenticateUser(req, res, async () => {
        const orderId = req.params.id;
        const order = await Order.findById(orderId);

        if (!order) {
          logger.warn('Order not found', { orderId });
          return res.status(404).json({ error: 'Order not found' });
        }

        authorizeOrderAccess(req.user, order, async () => {
          await order.remove();
          logger.info('Order deleted successfully', { orderId: order.id });
          res.status(204).send();
        });
      });
    } catch (error) {
      logger.error('Error deleting order', { error });
      next(error);
    }
  }
}

export default OrderService;
