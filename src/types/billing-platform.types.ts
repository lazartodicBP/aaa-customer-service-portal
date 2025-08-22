// Placeholder types for BillingPlatform API responses
// These will be updated based on actual API documentation

export interface BillingPlatformMember {
  memberId?: string;
  accountNumber?: string;
  personalInfo?: {
    firstName?: string;
    lastName?: string;
    email?: string;
    phone?: string;
  };
  address?: BillingPlatformAddress;
  status?: string;
  [key: string]: any; // Allow for unknown fields
}

export interface BillingPlatformAddress {
  line1?: string;
  line2?: string;
  city?: string;
  state?: string;
  postalCode?: string;
  country?: string;
  [key: string]: any;
}

export interface BillingPlatformMembership {
  membershipId?: string;
  memberId?: string;
  productCode?: string;
  level?: string;
  billingCycle?: string;
  status?: string;
  startDate?: string;
  endDate?: string;
  associates?: BillingPlatformAssociate[];
  [key: string]: any;
}

export interface BillingPlatformAssociate {
  associateId?: string;
  name?: string;
  relationship?: string;
  status?: string;
  [key: string]: any;
}

export interface BillingPlatformPayment {
  paymentId?: string;
  amount?: number;
  currency?: string;
  method?: string;
  status?: string;
  transactionDate?: string;
  [key: string]: any;
}

export interface BillingPlatformPricing {
  productCode?: string;
  basePrice?: number;
  discounts?: Array<{
    code?: string;
    amount?: number;
    type?: string;
  }>;
  finalPrice?: number;
  [key: string]: any;
}

// API Response wrappers
export interface BillingPlatformResponse<T> {
  success?: boolean;
  data?: T;
  error?: {
    code?: string;
    message?: string;
    details?: any;
  };
  metadata?: {
    timestamp?: string;
    requestId?: string;
    [key: string]: any;
  };
}