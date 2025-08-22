import { create } from 'zustand';
import { devtools, persist } from 'zustand/middleware';

interface Membership {
  id: string;
  memberId: string;
  level: 'CLASSIC' | 'PLUS' | 'PREMIER';
  billingFrequency: 'MONTHLY' | 'ANNUAL';
  status: 'ACTIVE' | 'LAPSED' | 'PENDING';
  startDate: Date;
  expirationDate: Date;
  associates: Associate[];
}

interface Associate {
  id: string;
  name: string;
  relationship: string;
  pronouns?: string;
  status: 'ACTIVE' | 'REMOVED';
}

interface MembershipState {
  // State
  currentMembership: Membership | null;
  memberships: Membership[];
  loading: boolean;
  error: string | null;

  // Actions
  setCurrentMembership: (membership: Membership | null) => void;
  addMembership: (membership: Membership) => void;
  updateMembership: (id: string, updates: Partial<Membership>) => void;
  removeMembership: (id: string) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  clearStore: () => void;
}

export const useMembershipStore = create<MembershipState>()(
  devtools(
    persist(
      (set) => ({
        // Initial state
        currentMembership: null,
        memberships: [],
        loading: false,
        error: null,

        // Actions
        setCurrentMembership: (membership) =>
          set({ currentMembership: membership }),

        addMembership: (membership) =>
          set((state) => ({
            memberships: [...state.memberships, membership]
          })),

        updateMembership: (id, updates) =>
          set((state) => ({
            memberships: state.memberships.map(m =>
              m.id === id ? { ...m, ...updates } : m
            ),
            currentMembership: state.currentMembership?.id === id
              ? { ...state.currentMembership, ...updates }
              : state.currentMembership
          })),

        removeMembership: (id) =>
          set((state) => ({
            memberships: state.memberships.filter(m => m.id !== id),
            currentMembership: state.currentMembership?.id === id
              ? null
              : state.currentMembership
          })),

        setLoading: (loading) => set({ loading }),

        setError: (error) => set({ error }),

        clearStore: () =>
          set({
            currentMembership: null,
            memberships: [],
            loading: false,
            error: null
          })
      }),
      {
        name: 'membership-storage', // localStorage key
      }
    )
  )
);