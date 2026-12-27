import type { EnumObj } from '@/shared/types';

export const PERIOD = {
  week: 'week',
  month: 'month',
  year: 'year',
} as const;

export type TPeriod = EnumObj<typeof PERIOD>;
