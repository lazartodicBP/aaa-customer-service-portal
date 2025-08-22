export const billingPlatformConfig = {
  apiUrl: process.env.BILLING_PLATFORM_API_URL || 'https://api.billing-platform.example.com',
  apiKey: process.env.BILLING_PLATFORM_API_KEY || '',
  apiSecret: process.env.BILLING_PLATFORM_API_SECRET || '',
  apiVersion: process.env.BILLING_PLATFORM_API_VERSION || 'v1',

  endpoints: {
    members: '/members',
    memberships: '/memberships',
    payments: '/payments',
    campaigns: '/campaigns',
    pricing: '/pricing',
    business: '/business-accounts',
  },

  retryPolicy: {
    maxRetries: 3,
    retryDelay: 1000,
    retryOn: [408, 429, 500, 502, 503, 504],
  }
};