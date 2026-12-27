import { PERIOD, type TPeriod } from './constants';

const metrics = [
  { key: 'visits', value: '84' },
  { key: 'revenue', value: '168 000 ₽' },
  { key: 'averageCheck', value: '2 000 ₽' },
  { key: 'weekendShare', value: '34,5%' },
];

const visits = [
  { day: 'mon', count: 8 },
  { day: 'tue', count: 11 },
  { day: 'wed', count: 9 },
  { day: 'thu', count: 13 },
  { day: 'fri', count: 14 },
  { day: 'sat', count: 16 },
  { day: 'sun', count: 13 },
];

export const getStatisticsPreview = (period: TPeriod) => ({
  period,
  metrics: period === PERIOD.week ? metrics : metrics.map(({ key }) => ({ key, value: '—' })),
  visits: period === PERIOD.week ? visits : [],
});

export type TStatistics = ReturnType<typeof getStatisticsPreview>;
