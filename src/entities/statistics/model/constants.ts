import type { EnumObj } from '@/shared/types';

export const PERIOD = {
  week: 'week',
  month: 'month',
  year: 'year',
} as const;

export type TPeriod = EnumObj<typeof PERIOD>;

export const getPeriod = (value?: string | string[]): TPeriod =>
  value === PERIOD.month || value === PERIOD.year ? value : PERIOD.week;
