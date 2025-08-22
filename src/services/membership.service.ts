import { billingPlatformService } from './billing-platform.service';
import {
  Membership,
  MembershipLevel,
  CreateMembershipDto,
  ReinstatementOptions,
  TransferOptions
} from '@/types/membership.types';
import { transformBillingPlatformMembership } from '@/lib/utils/transformers';

/**
 * Business logic service layer that orchestrates BillingPlatform API calls
 */
export class MembershipService {
  async createMembership(data: CreateMembershipDto): Promise<Membership> {
    try {
      // Validate business rules
      if (data.promoCode === 'SAVE50' && data.paymentMethod !== 'AUTOPAY') {
        throw new Error('Promo code SAVE50 requires AutoPay enrollment');
      }

      // Step 1: Create member in BillingPlatform
      const billingMember = await billingPlatformService.createMember({
        // TODO: Map to actual BillingPlatform structure
        personalInfo: {
          firstName: data.firstName,
          lastName: data.lastName,
          email: data.email,
          phone: data.phone,
        },
        address: {
          line1: data.address.street,
          city: data.address.city,
          state: data.address.state,
          postalCode: data.address.zipCode,
        }
      });

      // Step 2: Calculate pricing
      const pricing = await billingPlatformService.calculatePricing({
        productCode: data.level,
        billingCycle: data.billingFrequency,
        promoCode: data.promoCode,
        paymentMethod: data.paymentMethod,
      });

      // Step 3: Create membership
      const billingMembership = await billingPlatformService.createMembership({
        memberId: billingMember.memberId,
        productCode: data.level,
        billingCycle: data.billingFrequency,
        pricing: pricing,
      });

      // Step 4: Process payment
      // @ts-ignore
      if (pricing.finalPrice > 0) {
        await billingPlatformService.processPayment({
          membershipId: billingMembership.membershipId,
          amount: pricing.finalPrice,
          method: data.paymentMethod,
          autoRenew: data.paymentMethod === 'AUTOPAY',
        });
      }

      // Transform to internal format
      return transformBillingPlatformMembership(billingMembership);
    } catch (error) {
      console.error('Failed to create membership:', error);
      throw error;
    }
  }

  async getMembership(membershipId: string): Promise<Membership> {
    const billingMembership = await billingPlatformService.getMembership(membershipId);
    return transformBillingPlatformMembership(billingMembership);
  }

  async removeAssociate(membershipId: string, associateId: string): Promise<any> {
    // Step 1: Get current membership details
    const membership = await billingPlatformService.getMembership(membershipId);

    // Step 2: Calculate refund amount (placeholder logic)
    const refundAmount = this.calculateAssociateRefund(membership);

    // Step 3: Remove associate
    await billingPlatformService.removeAssociate(membershipId, associateId);

    // Step 4: Process refund if applicable
    if (refundAmount > 0) {
      await billingPlatformService.processRefund(membershipId, {
        amount: refundAmount,
        reason: 'ASSOCIATE_REMOVAL',
        associateId: associateId,
      });
    }

    return {
      success: true,
      refundAmount,
      associateId,
    };
  }

  async reinstateMembership(
    membershipId: string,
    options: ReinstatementOptions
  ): Promise<Membership> {
    const billingMembership = await billingPlatformService.reinstateMembership(
      membershipId,
      {
        isComplimentary: options.isComplimentary,
        authorizationCode: options.authorizationCode,
        notes: options.notes,
        effectiveDate: options.effectiveDate,
      }
    );

    return transformBillingPlatformMembership(billingMembership);
  }

  async transferMembership(
    membershipId: string,
    options: TransferOptions
  ): Promise<Membership> {
    const billingMembership = await billingPlatformService.transferMembership(
      membershipId,
      {
        newAddress: options.newAddress,
        fromClub: options.fromClub,
        toClub: options.toClub,
        effectiveDate: options.effectiveDate,
      }
    );

    return transformBillingPlatformMembership(billingMembership);
  }

  async searchMemberships(criteria: any): Promise<Membership[]> {
    // TODO: Implement search via BillingPlatform API
    return [];
  }

  private calculateAssociateRefund(membership: any): number {
    // TODO: Implement actual refund calculation logic
    // This is placeholder logic
    const monthsRemaining = 6; // Calculate based on expiration date
    const associateCost = 35;
    return (associateCost / 12) * monthsRemaining;
  }
}

export const membershipService = new MembershipService();