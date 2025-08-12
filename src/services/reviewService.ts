import { Review } from '../models/Review';
import { Request, Response, NextFunction } from 'express';
import { logger } from '../utils/logger';

export class ReviewService {
  async createReview(req: Request, res: Response, next: NextFunction) {
    try {
      const { userId, productId, rating, comment } = req.body;
      const review = await Review.create({ userId, productId, rating, comment });
      res.status(201).json(review);
    } catch (error) {
      logger.error('Error creating review:', error);
      next(error);
    }
  }

  async getReviewsByProductId(req: Request, res: Response, next: NextFunction) {
    try {
      const reviews = await Review.findAll({ where: { productId: req.params.productId } });
      res.json(reviews);
    } catch (error) {
      logger.error('Error retrieving reviews:', error);
      next(error);
    }
  }
}
