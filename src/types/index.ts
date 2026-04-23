export interface MetricsPayload {
  totalSales: number;
  activeUsers: number;
  totalOrders: number;
  revenueByRegion: { region: string; revenue: number }[];
  revenueByCategory: { category: string; revenue: number }[];
  salesOverTime: { date: string; total: number }[];
}

export interface FilterParams {
  from?: string;
  to?: string;
  region?: string;
  category?: string;
}