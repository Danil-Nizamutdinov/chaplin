import { addDays } from '@/shared/lib/date';
import { PERIOD, type TPeriod } from './constants';
import type { TDailyVisits } from './types';

const rubles = new Intl.NumberFormat('ru-RU', {
  style: 'currency',
  currency: 'RUB',
  minimumFractionDigits: 0,
  maximumFractionDigits: 2,
});
const percent = new Intl.NumberFormat('ru-RU', { maximumFractionDigits: 1 });

function getLabels(period: TPeriod, end: string) {
  if (period === PERIOD.week) return ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'];
  if (period === PERIOD.year) return ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'];

  const days = Number(addDays(end, -1).slice(-2));
  return Array.from({ length: Math.ceil(days / 7) }, (_, index) => {
    const first = index * 7 + 1;
    return first === days ? String(first) : `${first}–${Math.min(first + 6, days)}`;
  });
}

export function summarizeVisits(period: TPeriod, end: string, days: TDailyVisits[]) {
  const visits = getLabels(period, end).map(label => ({ label, count: 0 }));
  let total = 0;
  let revenue = 0;
  let weekend = 0;

  for (const day of days) {
    const weekday = day.date.getUTCDay() || 7;
    const index = {
      [PERIOD.week]: weekday - 1,
      [PERIOD.month]: Math.floor((day.date.getUTCDate() - 1) / 7),
      [PERIOD.year]: day.date.getUTCMonth(),
    }[period];

    visits[index].count += day.count;
    total += day.count;
    revenue += day.revenue;
    if (weekday >= 6) weekend += day.count;
  }

  const metrics = [
    { key: 'visits', value: total.toLocaleString('ru-RU') },
    { key: 'revenue', value: rubles.format(revenue) },
    { key: 'averageCheck', value: total ? rubles.format(revenue / total) : '—' },
    { key: 'weekendShare', value: total ? `${percent.format(weekend / total * 100)}%` : '—' },
  ];

  return { metrics, visits: total ? visits : [] };
}
