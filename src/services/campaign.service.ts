import { billingPlatformService } from './billing-platform.service';
import { Campaign } from '@/types/membership.types';

export class CampaignService {
  async createCampaign(campaignData: Partial<Campaign>): Promise<Campaign> {
    try {
      const result = await billingPlatformService.createCampaign(campaignData);
      return result as Campaign;
    } catch (error) {
      console.error('Failed to create campaign:', error);
      throw error;
    }
  }

  async getCampaigns(filters?: {
    status?: string;
    market?: string;
    channel?: string;
  }): Promise<Campaign[]> {
    try {
      const result = await billingPlatformService.getCampaigns(filters);
      // Ensure we always return an array
      return Array.isArray(result) ? result : [];
    } catch (error) {
      console.error('Failed to fetch campaigns:', error);
      throw error;
    }
  }

  async updateCampaign(id: string, updates: Partial<Campaign>): Promise<Campaign> {
    try {
      // TODO: Implement update via BillingPlatform API
      return { id, ...updates } as Campaign;
    } catch (error) {
      console.error('Failed to update campaign:', error);
      throw error;
    }
  }

  async deactivateCampaign(id: string): Promise<{ id: string; status: string }> {
    try {
      // TODO: Implement deactivation via BillingPlatform API
      return { id, status: 'INACTIVE' };
    } catch (error) {
      console.error('Failed to deactivate campaign:', error);
      throw error;
    }
  }
}

export const campaignService = new CampaignService();