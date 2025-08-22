import { useState, useCallback } from 'react';
import { paymentService } from '@/services/payment.service';

export function usePayment() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const processPayment = useCallback(async (paymentData: any) => {
    setLoading(true);
    setError(null);

    try {
      const result = await paymentService.processPayment(paymentData);
      return result;
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Payment failed';
      setError(message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const validatePromoCode = useCallback(async (code: string, context: any) => {
    setLoading(true);
    setError(null);

    try {
      const result = await paymentService.validatePromoCode(code, context);
      return result;
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Invalid promo code';
      setError(message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    processPayment,
    validatePromoCode,
    loading,
    error
  };
}