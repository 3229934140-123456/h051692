import { create } from 'zustand';
import type {
  Work,
  License,
  Activity,
  Wallet,
  UserProfile,
  PlatformSettlement,
  SplitRecord,
  RevenueTrend,
  PlatformRevenue,
  WithdrawRecord,
} from '../types';
import {
  works as initialWorks,
  licenses as initialLicenses,
  activities as initialActivities,
  wallet as initialWallet,
  userProfile as initialUserProfile,
  platformSettlements as initialSettlements,
  splitRecords as initialSplitRecords,
  revenueTrend as initialRevenueTrend,
  platformRevenue as initialPlatformRevenue,
} from '../data';

interface AppState {
  works: Work[];
  selectedWork: Work | null;
  setSelectedWork: (work: Work | null) => void;
  licenses: License[];
  activities: Activity[];
  wallet: Wallet;
  userProfile: UserProfile;
  settlements: PlatformSettlement[];
  splitRecords: SplitRecord[];
  revenueTrend: RevenueTrend[];
  platformRevenue: PlatformRevenue[];
  addWork: (work: Work) => void;
  addLicense: (license: License) => void;
  withdraw: (amount: number) => void;
}

export const useAppStore = create<AppState>((set) => ({
  works: initialWorks,
  selectedWork: null,
  setSelectedWork: (work) => set({ selectedWork: work }),
  licenses: initialLicenses,
  activities: initialActivities,
  wallet: initialWallet,
  userProfile: initialUserProfile,
  settlements: initialSettlements,
  splitRecords: initialSplitRecords,
  revenueTrend: initialRevenueTrend,
  platformRevenue: initialPlatformRevenue,
  addWork: (work) =>
    set((state) => ({
      works: [work, ...state.works],
    })),
  addLicense: (license) =>
    set((state) => ({
      licenses: [license, ...state.licenses],
    })),
  withdraw: (amount) =>
    set((state) => {
      const newWithdrawRecord: WithdrawRecord = {
        id: `withdraw-${Date.now()}`,
        amount,
        status: 'pending',
        createdAt: new Date().toISOString(),
      };
      return {
        wallet: {
          ...state.wallet,
          balance: state.wallet.balance - amount,
          frozen: state.wallet.frozen + amount,
          withdrawRecords: [newWithdrawRecord, ...state.wallet.withdrawRecords],
        },
      };
    }),
}));
