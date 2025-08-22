import { billingPlatformService } from './billing-platform.service';
import { PaymentMethod } from '@/types/membership.types';

export class PaymentService {
  async processPayment(data: {
    membershipId: string;
    amount: number;
    method: PaymentMethod;
    paymentDetails?: any;
  }) {
    try {
      return await billingPlatformService.processPayment({
        membershipId: data.membershipId,
        amount: data.amount,
        method: data.method,
        ...data.paymentDetails
      });
    } catch (error) {
      console.error('Payment processing failed:', error);
      throw error;
    }
  }

  async processRefund(paymentId: string, amount: number, reason: string) {
    try {
      return await billingPlatformService.processRefund(paymentId, {
        amount,
        reason,
        timestamp: new Date().toISOString()
      });
    } catch (error) {
      console.error('Refund processing failed:', error);
      throw error;
    }
  }

  async validatePromoCode(code: string, context: any) {
    try {
      return await billingPlatformService.validatePromoCode(code, context);
    } catch (error) {
      console.error('Promo code validation failed:', error);
      throw error;
    }
  }

  async calculatePricing(options: {
    level: string;
    frequency: string;
    promoCode?: string;
    associates?: number;
  }) {
    try {
      return await billingPlatformService.calculatePricing(options);
    } catch (error) {
      console.error('Pricing calculation failed:', error);
      throw error;
    }
  }
}

export const paymentService = new PaymentService();