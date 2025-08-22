export const API_ENDPOINTS = {
  // Memberships
  MEMBERSHIPS: '/api/memberships',
  MEMBERSHIP_BY_ID: (id: string) => `/api/memberships/${id}`,
  REINSTATE_MEMBERSHIP: '/api/memberships/reinstate',
  TRANSFER_MEMBERSHIP: '/api/memberships/transfer',

  // Associates
  ASSOCIATES: '/api/associates',
  ASSOCIATE_BY_ID: (id: string) => `/api/associates/${id}`,

  // Payments
  PAYMENTS: '/api/payments',
  PROCESS_PAYMENT: '/api/payments/process',
  PROCESS_REFUND: '/api/payments/refund',

  // Campaigns
  CAMPAIGNS: '/api/campaigns',
  CAMPAIGN_BY_ID: (id: string) => `/api/campaigns/${id}`,
  VALIDATE_PROMO: '/api/campaigns/validate',

  // Pricing
  PRICING: '/api/pricing',
  CALCULATE_PRICING: '/api/pricing/calculate',

  // Business
  BUSINESS_ACCOUNTS: '/api/business',
  BUSINESS_ACCOUNT_BY_ID: (id: string) => `/api/business/${id}`,
};