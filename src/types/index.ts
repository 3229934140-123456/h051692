export type CreatorRole = 'lyricist' | 'composer' | 'arranger' | 'producer' | 'singer' | 'other';

export type WorkStatus = 'pending' | 'registered' | 'rejected';

export type LicenseType = 'commercial' | 'film' | 'advertisement' | 'game' | 'other';

export type LicenseStatus = 'active' | 'expiring' | 'expired' | 'pending';

export type ActivityType = 'certificate' | 'revenue' | 'license' | 'upload';

export type WithdrawStatus = 'pending' | 'processing' | 'completed' | 'failed';

export interface Creator {
  id: string;
  name: string;
  role: CreatorRole;
  roleName: string;
  splitRatio: number;
  avatar?: string;
  walletAddress?: string;
}

export interface Work {
  id: string;
  title: string;
  coverUrl: string;
  audioUrl?: string;
  album?: string;
  genre: string;
  releaseDate: string;
  isrc?: string;
  duration: number;
  status: WorkStatus;
  creators: Creator[];
  copyrightHash: string;
  certificateNo: string;
  registeredAt: string;
  totalPlays: number;
  totalRevenue: number;
}

export interface StreamingPlatform {
  id: string;
  name: string;
  logo: string;
  color: string;
}

export interface PlatformSettlement {
  id: string;
  platformId: string;
  workId: string;
  workTitle: string;
  period: string;
  playCount: number;
  revenue: number;
  settledAt: string;
}

export interface SplitRecord {
  id: string;
  workId: string;
  workTitle: string;
  creatorId: string;
  creatorName: string;
  splitRatio: number;
  amount: number;
  settledAt: string;
  txHash?: string;
}

export interface WithdrawRecord {
  id: string;
  amount: number;
  status: WithdrawStatus;
  createdAt: string;
  completedAt?: string;
}

export interface Wallet {
  balance: number;
  frozen: number;
  totalEarned: number;
  withdrawRecords: WithdrawRecord[];
}

export interface License {
  id: string;
  workId: string;
  workTitle: string;
  workCoverUrl: string;
  licenseeName: string;
  licenseeCompany?: string;
  type: LicenseType;
  typeName: string;
  fee: number;
  startDate: string;
  endDate: string;
  daysRemaining: number;
  status: LicenseStatus;
  contractUrl?: string;
  createdAt: string;
}

export interface Activity {
  id: string;
  type: ActivityType;
  title: string;
  description: string;
  amount?: number;
  createdAt: string;
}

export interface RevenueTrend {
  month: string;
  revenue: number;
}

export interface PlatformRevenue {
  platformId: string;
  platformName: string;
  color: string;
  revenue: number;
  playCount: number;
}

export interface UserProfile {
  id: string;
  name: string;
  artistName: string;
  avatar: string;
  email: string;
  phone?: string;
  bio?: string;
  socialLinks: {
    weibo?: string;
    wechat?: string;
    instagram?: string;
    tiktok?: string;
  };
  verified: boolean;
  payoutMethod: {
    type: 'bank' | 'alipay' | 'paypal';
    account: string;
    bankName?: string;
  };
}
