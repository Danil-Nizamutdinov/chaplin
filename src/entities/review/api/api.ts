import 'server-only';
import { formatVisitDate } from '@/entities/booking';
import { BookingStatus } from '@/generated/prisma/enums';
import { prisma } from '@/shared/lib/prisma';
import type { TReview } from '../model/schema';

export async function getReviewVisit(clientId: string, bookingId: string) {
  const visit = await prisma.booking.findFirst({
    where: { id: bookingId, clientId, status: BookingStatus.completed },
    select: {
      id: true,
      master: { select: { id: true, name: true, isActive: true } },
      startsAt: true,
      review: { select: { bookingId: true } },
    },
  });
  if (!visit) return null;

  return {
    id: visit.id,
    master: visit.master,
    date: formatVisitDate(visit.startsAt),
    reviewed: Boolean(visit.review),
  };
}

export async function createReview(clientId: string, data: TReview) {
  return prisma.$transaction(async (db) => {
    const visit = await db.booking.findFirst({
      where: { id: data.bookingId, clientId, status: BookingStatus.completed },
      select: { id: true },
    });
    if (!visit) return null;

    const { count } = await db.review.createMany({ data: [data], skipDuplicates: true });
    return count > 0;
  });
}
