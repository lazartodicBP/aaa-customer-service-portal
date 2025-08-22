import { z } from 'zod';

export const phoneSchema = z.string().regex(
  /^\(?([0-9]{3})\)?[-. ]?([0-9]{3})[-. ]?([0-9]{4})$/,
  'Invalid phone number'
);

export const zipSchema = z.string().regex(
  /^\d{5}(-\d{4})?$/,
  'Invalid ZIP code'
);

export const emailSchema = z.string().email('Invalid email address');

export const addressSchema = z.object({
  street: z.string().min(1, 'Street address is required'),
  city: z.string().min(1, 'City is required'),
  state: z.string().length(2, 'State must be 2 characters'),
  zipCode: zipSchema,
});

export function validatePromoCode(code: string): boolean {
  // Basic promo code validation
  return /^[A-Z0-9]{4,12}$/.test(code);
}

export function validateCreditCard(number: string): boolean {
  // Remove spaces and dashes
  const cleaned = number.replace(/[\s-]/g, '');

  // Check if it's all digits and correct length
  if (!/^\d{13,19}$/.test(cleaned)) return false;

  // Luhn algorithm for credit card validation
  let sum = 0;
  let isEven = false;

  for (let i = cleaned.length - 1; i >= 0; i--) {
    let digit = parseInt(cleaned[i], 10);

    if (isEven) {
      digit *= 2;
      if (digit > 9) digit -= 9;
    }

    sum += digit;
    isEven = !isEven;
  }

  return sum % 10 === 0;
}