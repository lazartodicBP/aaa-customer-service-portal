export const appConfig = {
  name: 'AAA Membership Portal',
  version: '1.0.0',
  api: {
    baseUrl: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000/api',
    timeout: 30000,
  },
  features: {
    autopayDiscount: true,
    businessAccounts: true,
    campaignManagement: true,
    memberTransfer: true,
    proratdRefunds: true,
  },
  ui: {
    itemsPerPage: 20,
    maxAssociates: 10,
    maxEmployees: 500,
  },
  validation: {
    phoneRegex: /^\(?([0-9]{3})\)?[-. ]?([0-9]{3})[-. ]?([0-9]{4})$/,
    zipRegex: /^\d{5}(-\d{4})?$/,
    emailRegex: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  }
};