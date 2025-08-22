export interface PriceCalculation {
  basePrice: number;
  discount: number;
  total: number;
  savings: number;
}

export function calculateMembershipPrice(
  level: 'CLASSIC' | 'PLUS' | 'PREMIER',
  frequency: 'MONTHLY' | 'ANNUAL',
  promoCode?: string,
  hasAutopay?: boolean
): PriceCalculation {
  const basePrices = {
    CLASSIC: { ANNUAL: 55, MONTHLY: 6 },
    PLUS: { ANNUAL: 89, MONTHLY: 9 },
    PREMIER: { ANNUAL: 115, MONTHLY: 11 }
  };

  const basePrice = basePrices[level][frequency];
  let discount = 0;

  // Apply promo code discounts
  if (promoCode === 'SAVE50' && hasAutopay) {
    discount = basePrice * 0.5;
  } else if (promoCode === 'SAVE25') {
    discount = basePrice * 0.25;
  }

  // Calculate annual savings
  const monthlyTotal = basePrices[level].MONTHLY * 12;
  const savings = frequency === 'ANNUAL' ? monthlyTotal - basePrices[level].ANNUAL : 0;

  return {
    basePrice,
    discount,
    total: basePrice - discount,
    savings
  };
}

export function calculateProration(
  expirationDate: Date,
  annualCost: number
): number {
  const now = new Date();
  const msPerYear = 365 * 24 * 60 * 60 * 1000;
  const msRemaining = expirationDate.getTime() - now.getTime();

  if (msRemaining <= 0) return 0;

  const percentRemaining = msRemaining / msPerYear;
  return Math.round(annualCost * percentRemaining * 100) / 100;
}