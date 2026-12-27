import 'server-only';
import { BookingStatus } from '@/generated/prisma/enums';
import { dayStart, timeZone } from '@/shared/lib/date';
import { prisma } from '@/shared/lib/prisma';
import type { TPeriod } from '../model/constants';
import { getPeriodRange } from '../model/period';
import { summarizeVisits } from '../model/summary';
import type { TDailyVisits } from '../model/types';

export async function getStatistics(period: TPeriod) {
  const { start, end, label } = getPeriodRange(period);
  const days = await prisma.$queryRaw<TDailyVisits[]>`
    SELECT
      ("startsAt" AT TIME ZONE ${timeZone})::date AS date,
      COUNT(*)::int AS count,
      SUM("totalPrice")::float8 AS revenue
    FROM "Booking"
    WHERE status = ${BookingStatus.completed}::"BookingStatus"
      AND "startsAt" >= ${dayStart(start)}
      AND "startsAt" < ${dayStart(end)}
    GROUP BY 1
  `;

  return { period, range: label, ...summarizeVisits(period, end, days) };
}
