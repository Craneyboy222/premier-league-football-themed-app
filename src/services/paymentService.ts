import Stripe from 'stripe';
import { logger } from '../utils/logger';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, { apiVersion: '2020-08-27' });

export class PaymentService {
  public static async createPaymentIntent(amount: number, currency: string): Promise<any> {
    try {
      const paymentIntent = await stripe.paymentIntents.create({
        amount,
        currency
      });
      return paymentIntent;
    } catch (error) {
      logger.error('Error creating payment intent: ', error);
      throw new Error('Payment creation failed');
    }
  }

  public static async handleWebhookEvent(event: any): Promise<void> {
    try {
      // Handle Stripe webhook event
      logger.info(`Handling webhook event: ${event.type}`);
    } catch (error) {
      logger.error('Error handling webhook event: ', error);
    }
  }
}