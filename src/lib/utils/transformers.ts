import {BillingPlatformMember, BillingPlatformMembership, BillingPlatformPayment} from '@/types/billing-platform.types';
import {
  BillingFrequency,
  Member,
  Membership,
  MembershipLevel,
  MembershipStatus,
  Payment,
  PaymentMethod
} from '@/types/membership.types';

/**
 * Transform BillingPlatform data structures to internal formats
 * These transformers handle the mapping between external API and internal types
 */

export function transformBillingPlatformMembership(
  data: BillingPlatformMembership
): Membership {
  // TODO: Update mapping based on actual BillingPlatform response structure
  return {
    id: data.membershipId || '',
    memberId: data.memberId || '',
    level: mapProductCodeToLevel(data.productCode),
    billingFrequency: mapBillingCycle(data.billingCycle),
    status: mapMembershipStatus(data.status),
    startDate: data.startDate ? new Date(data.startDate) : new Date(),
    expirationDate: data.endDate ? new Date(data.endDate) : new Date(),
    associates: (data.associates || []).map(transformBillingPlatformAssociate),
    // Add other field mappings as needed
  };
}

export function transformBillingPlatformMember(
  data: BillingPlatformMember
): Member {
  return {
    id: data.memberId || '',
    firstName: data.personalInfo?.firstName || '',
    lastName: data.personalInfo?.lastName || '',
    email: data.personalInfo?.email || '',
    phone: data.personalInfo?.phone || '',
    address: {
      street: data.address?.line1 || '',
      city: data.address?.city || '',
      state: data.address?.state || '',
      zipCode: data.address?.postalCode || '',
    },
    createdAt: new Date(), // Add if available from API
    updatedAt: new Date(), // Add if available from API
  };
}

export function transformBillingPlatformPayment(
  data: BillingPlatformPayment
): Payment {
  return {
    id: data.paymentId || '',
    membershipId: data.membershipId || '', // should check whether exists or not
    amount: data.amount || 0,
    method: mapPaymentMethod(data.method),
    status: mapPaymentStatus(data.status),
    createdAt: data.transactionDate ? new Date(data.transactionDate) : new Date(),
  };
}

function transformBillingPlatformAssociate(data: any): any {
  return {
    id: data.associateId || '',
    name: data.name || '',
    relationship: data.relationship || '',
    status: data.status || 'ACTIVE',
    pronouns: data.pronouns, // If available
  };
}

// Mapping helper functions
function mapProductCodeToLevel(code?: string): MembershipLevel {
  const mapping: Record<string, MembershipLevel> = {
    'AAA_CLASSIC': MembershipLevel.CLASSIC,
    'AAA_PLUS': MembershipLevel.PLUS,
    'AAA_PREMIER': MembershipLevel.PREMIER,
    // Add actual mappings based on BillingPlatform codes
  };
  return mapping[code || ''] || MembershipLevel.CLASSIC;
}

function mapBillingCycle(cycle?: string): BillingFrequency {
  const mapping: Record<string, BillingFrequency> = {
    'MONTHLY': BillingFrequency.MONTHLY,
    'ANNUAL': BillingFrequency.ANNUAL,
    'YEARLY': BillingFrequency.ANNUAL,
    // Add actual mappings
  };
  return mapping[cycle || ''] || BillingFrequency.ANNUAL;
}

function mapMembershipStatus(status?: string): MembershipStatus {
  const mapping: Record<string, MembershipStatus> = {
    'ACTIVE': MembershipStatus.ACTIVE,
    'LAPSED': MembershipStatus.LAPSED,
    'PENDING': MembershipStatus.PENDING,
    'CANCELLED': MembershipStatus.LAPSED,
    // Add actual mappings
  };
  return mapping[status || ''] || MembershipStatus.PENDING;
}

function mapPaymentMethod(method?: string): PaymentMethod {
  const mapping: Record<string, PaymentMethod> = {
    'CREDIT_CARD': PaymentMethod.CARD,
    'DEBIT_CARD': PaymentMethod.CARD,
    'CHECK': PaymentMethod.CHECK,
    'AUTO_PAY': PaymentMethod.AUTOPAY,
    // Add actual mappings
  };
  return mapping[method || ''] || PaymentMethod.CARD;
}

function mapPaymentStatus(status?: string): "COMPLETED" | "PENDING" | "FAILED" | "REFUNDED" {
  const mapping: Record<string, "COMPLETED" | "PENDING" | "FAILED" | "REFUNDED"> = {
    'SUCCESS': 'COMPLETED',
    'PENDING': 'PENDING',
    'FAILED': 'FAILED',
    // Add actual mappings
  };
  return mapping[status || ''] || 'PENDING';
}