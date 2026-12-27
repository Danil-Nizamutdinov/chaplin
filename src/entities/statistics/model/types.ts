import type { getStatistics } from '../api/api';

export type TStatistics = Awaited<ReturnType<typeof getStatistics>>;

export type TDailyVisits = {
  date: Date;
  count: number;
  revenue: number;
};
