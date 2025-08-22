import { billingPlatformService } from './billing-platform.service';
import { BusinessAccount } from '@/types/membership.types';

export class BusinessService {
  async createBusinessAccount(data: Partial<BusinessAccount>) {
    try {
      return await billingPlatformService.createBusinessAccount(data);
    } catch (error) {
      console.error('Failed to create business account:', error);
      throw error;
    }
  }

  async getBusinessAccount(accountId: string) {
    try {
      return await billingPlatformService.getBusinessAccount(accountId);
    } catch (error) {
      console.error('Failed to fetch business account:', error);
      throw error;
    }
  }

  async addEmployee(accountId: string, employeeData: any) {
    try {
      // TODO: Implement via BillingPlatform API
      return { accountId, ...employeeData, id: Date.now().toString() };
    } catch (error) {
      console.error('Failed to add employee:', error);
      throw error;
    }
  }

  async removeEmployee(accountId: string, employeeId: string) {
    try {
      // TODO: Implement via BillingPlatform API
      return { success: true, employeeId };
    } catch (error) {
      console.error('Failed to remove employee:', error);
      throw error;
    }
  }

  async calculateBusinessPricing(employeeCount: number, level: string) {
    const basePrices = {
      CLASSIC: 55,
      PLUS: 89,
      PREMIER: 115
    };

    const basePrice = basePrices[level as keyof typeof basePrices] || basePrices.PLUS;
    const subtotal = basePrice * employeeCount;
    const volumeDiscount = employeeCount >= 10 ? 0.1 : 0;
    const discount = subtotal * volumeDiscount;

    return {
      subtotal,
      discount,
      total: subtotal - discount,
      perEmployee: (subtotal - discount) / employeeCount
    };
  }
}

export const businessService = new BusinessService();