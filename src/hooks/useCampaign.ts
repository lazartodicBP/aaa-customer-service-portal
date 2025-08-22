import { useState, useCallback } from 'react';
import { campaignService } from '@/services/campaign.service';
import { Campaign } from '@/types/membership.types';

export function useCampaign() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [campaigns, setCampaigns] = useState<Campaign[]>([]);

  const fetchCampaigns = useCallback(async (filters?: any) => {
    setLoading(true);
    setError(null);

    try {
      const result = await campaignService.getCampaigns(filters);
      // Ensure result is an array before setting
      setCampaigns(Array.isArray(result) ? result : []);
      return result;
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to fetch campaigns';
      setError(message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const createCampaign = useCallback(async (campaignData: Partial<Campaign>) => {
    setLoading(true);
    setError(null);

    try {
      const result = await campaignService.createCampaign(campaignData);
      // Add the new campaign to the list
      if (result) {
        setCampaigns(prev => [...prev, result as Campaign]);
      }
      return result;
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to create campaign';
      setError(message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    campaigns,
    fetchCampaigns,
    createCampaign,
    loading,
    error
  };
}