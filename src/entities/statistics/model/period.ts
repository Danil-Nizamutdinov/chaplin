import { addDays, dayStart, formatMonth, formatVisitDate, getDay } from '@/shared/lib/date';
import { PERIOD, type TPeriod } from './constants';

export function getPeriodRange(period: TPeriod, today = getDay()) {
  const [year, month] = today.split('-').map(Number);

  if (period === PERIOD.year) {
    return { start: `${year}-01-01`, end: `${year + 1}-01-01`, label: String(year) };
  }

  if (period === PERIOD.month) {
    const start = `${today.slice(0, 7)}-01`;
    const end = getDay(new Date(Date.UTC(year, month, 1)));
    return { start, end, label: formatMonth(start) };
  }

  const weekday = new Date(today).getUTCDay() || 7;
  const start = addDays(today, 1 - weekday);
  const last = addDays(start, 6);
  const firstDay = start.slice(0, 7) === last.slice(0, 7)
    ? Number(start.slice(-2))
    : formatVisitDate(dayStart(start));
  const firstYear = start.slice(0, 4) === last.slice(0, 4) ? '' : ` ${start.slice(0, 4)}`;
  const label = `${firstDay}${firstYear} – ${formatVisitDate(dayStart(last))} ${last.slice(0, 4)}`;

  return { start, end: addDays(last, 1), label };
}
