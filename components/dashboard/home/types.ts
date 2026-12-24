export interface ProductRow {
  id: string;
  name: string;
  category: string;
  branch: string;
  remaining: string;
  countdown: string;
  isUrgent?: boolean;
  estimatedValueUsd: number;
}

export interface DashboardOverviewData {
  userName?: string;
  userAvatarUrl?: string;
  branches?: string[];
  selectedBranch?: string;
  expiringCount?: number | null;
  totalProductsCount?: number | null;
  lowStockCount?: number | null;
  expiredCount?: number | null;
  products?: ProductRow[];
}
