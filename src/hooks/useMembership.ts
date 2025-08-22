import { useState, useCallback } from 'react';
import { useMembershipStore } from '@/store/membership.store';
import {
  Membership,
  CreateMembershipDto,
  ReinstatementOptions,
  TransferOptions,
  RefundResult
} from '@/types/membership.types';

const API_BASE = '/api';

export function useMembership() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const {
    setCurrentMembership,
    addMembership,
    updateMembership
  } = useMembershipStore();

  const createMembership = useCallback(async (
    data: CreateMembershipDto
  ): Promise<Membership> => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch(`${API_BASE}/memberships`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.error || 'Failed to create membership');
      }

      setCurrentMembership(result.data);
      addMembership(result.data);
      return result.data;
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to create membership';
      setError(message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, [setCurrentMembership, addMembership]);

  const getMembership = useCallback(async (membershipId: string): Promise<Membership> => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch(`${API_BASE}/memberships?membershipId=${membershipId}`);
      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.error || 'Failed to fetch membership');
      }

      return result.data;
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to fetch membership';
      setError(message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const removeAssociate = useCallback(async (
    membershipId: string,
    associateId: string
  ): Promise<RefundResult> => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch(`${API_BASE}/associates/${associateId}`, {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ membershipId }),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.error || 'Failed to remove associate');
      }

      // Update the membership in store if we have refund data
      if (result.data?.membership) {
        updateMembership(membershipId, result.data.membership);
      }

      return result.data;
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to remove associate';
      setError(message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, [updateMembership]);

  const reinstateMembership = useCallback(async (
    membershipId: string,
    options: ReinstatementOptions
  ): Promise<Membership> => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch(`${API_BASE}/memberships/reinstate`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ membershipId, ...options }),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.error || 'Failed to reinstate membership');
      }

      setCurrentMembership(result.data);
      addMembership(result.data);
      return result.data;
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to reinstate membership';
      setError(message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, [setCurrentMembership, addMembership]);

  const transferMembership = useCallback(async (
    membershipId: string,
    transferData: TransferOptions
  ): Promise<Membership> => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch(`${API_BASE}/memberships/transfer`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ membershipId, ...transferData }),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.error || 'Failed to transfer membership');
      }

      setCurrentMembership(result.data);
      updateMembership(membershipId, result.data);
      return result.data;
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to transfer membership';
      setError(message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, [setCurrentMembership, updateMembership]);

  return {
    createMembership,
    getMembership,
    removeAssociate,
    reinstateMembership,
    transferMembership,
    loading,
    error
  };
}