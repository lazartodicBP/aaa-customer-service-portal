// Enums
export enum MembershipLevel {
  CLASSIC = 'CLASSIC',
  PLUS = 'PLUS',
  PREMIER = 'PREMIER'
}

export enum BillingFrequency {
  MONTHLY = 'MONTHLY',
  ANNUAL = 'ANNUAL'
}

export enum PaymentMethod {
  CARD = 'CARD',
  CHECK = 'CHECK',
  AUTOPAY = 'AUTOPAY'
}

export enum MembershipStatus {
  ACTIVE = 'ACTIVE',
  LAPSED = 'LAPSED',
  PENDING = 'PENDING'
}

// Address type
export interface Address {
  street: string;
  city: string;
  state: string;
  zipCode: string;
}

// Member type
export interface Member {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: Address;
  membershipId?: string;
  createdAt: Date;
  updatedAt: Date;
}

// Associate type
export interface Associate {
  id: string;
  membershipId: string;
  name: string;
  firstName?: string;
  lastName?: string;
  relationship: string;
  pronouns?: string;
  email?: string;
  phone?: string;
  status: 'ACTIVE' | 'REMOVED';
  addedDate?: Date;
  removedDate?: Date;
}

// Payment type
export interface Payment {
  id: string;
  membershipId: string;
  amount: number;
  method: PaymentMethod;
  status: 'COMPLETED' | 'PENDING' | 'FAILED' | 'REFUNDED';
  promoCode?: string;
  transactionId?: string;
  createdAt: Date;
  processedAt?: Date;
}

// Main Membership type
export interface Membership {
  id: string;
  memberId: string;
  member?: Member;
  level: MembershipLevel;
  billingFrequency: BillingFrequency;
  status: MembershipStatus;
  startDate: Date;
  expirationDate: Date;
  renewalDate?: Date;
  associates: Associate[];
  payments?: Payment[];
  autoRenew?: boolean;
  notes?: string;
}

// DTOs (Data Transfer Objects)
export interface CreateMembershipDto {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: Address;
  level: MembershipLevel;
  billingFrequency: BillingFrequency;
  paymentMethod: PaymentMethod;
  promoCode?: string;
  autoRenew?: boolean;
}

export interface UpdateMembershipDto {
  level?: MembershipLevel;
  billingFrequency?: BillingFrequency;
  autoRenew?: boolean;
  address?: Address;
}

export interface AddAssociateDto {
  firstName: string;
  lastName: string;
  relationship: string;
  pronouns?: string;
  email?: string;
  phone?: string;
}

// Service response types
export interface ReinstatementOptions {
  isComplimentary: boolean;
  authorizationCode?: string;
  notes?: string;
  effectiveDate?: Date;
}

export interface TransferOptions {
  newAddress: Address;
  fromClub: string;
  toClub: string;
  effectiveDate?: Date;
  notes?: string;
}

export interface RefundResult {
  success: boolean;
  refundAmount: number;
  transactionId?: string;
  message?: string;
  associate?: Associate;
}

// Pricing types
export interface PriceCalculation {
  basePrice: number;
  discount: number;
  discountPercent?: number;
  promoCode?: string;
  total: number;
  savings: number;
  tax?: number;
}

// Campaign types
export interface Campaign {
  id: string;
  name: string;
  market: string;
  channel: string;
  promoCode: string;
  startDate: Date;
  endDate: Date;
  status: 'ACTIVE' | 'SCHEDULED' | 'EXPIRED' | 'DRAFT';
  discounts: {
    firstYear?: number;
    secondYear?: number;
    giftCardAmount?: number;
    waiveInitiation?: boolean;
    requiresAutopay?: boolean;
    requiresAssociate?: boolean;
  };
  usageCount: number;
  maxUsage?: number;
}

// Business Account types
export interface BusinessAccount {
  id: string;
  companyName: string;
  taxId: string;
  contactPerson: string;
  contactEmail: string;
  contactPhone: string;
  address: Address;
  employeeCount: number;
  defaultLevel: MembershipLevel;
  billingFrequency: BillingFrequency;
  paymentResponsibility: 'COMPANY_FULL' | 'COMPANY_PRIMARY' | 'SPLIT';
  employees: Employee[];
  createdAt: Date;
}

export interface Employee {
  id: string;
  businessAccountId: string;
  name: string;
  email: string;
  department?: string;
  membershipId?: string;
  membershipLevel: MembershipLevel;
  status: 'ACTIVE' | 'INACTIVE' | 'PENDING';
  enrollmentDate?: Date;
}

// API Response types
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
  metadata?: {
    timestamp: string;
    requestId?: string;
    [key: string]: any;
  };
}

export interface PaginatedResponse<T> {
  success: boolean;
  data: T[];
  pagination: {
    page: number;
    pageSize: number;
    totalItems: number;
    totalPages: number;
  };
}

// Form types (for react-hook-form)
export interface MembershipFormData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: {
    street: string;
    city: string;
    state: string;
    zipCode: string;
  };
  level: MembershipLevel;
  billingFrequency: BillingFrequency;
  paymentMethod: PaymentMethod;
  promoCode?: string;
  acceptTerms?: boolean;
}