import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getTranslations as getTranslation } from 'next-intl/server';
import { metaObject } from '@/app-layer/config/meta';
import { requireRole } from '@/app-layer/lib/access';
import { getClientBooking } from '@/entities/booking/server';
import { Role } from '@/entities/user';
import { BookingSuccess } from '@/widgets/booking-success';
import { Breadcrumbs } from '@/widgets/breadcrumbs';

export const metadata: Metadata = {
  title: `Вы записаны — ${metaObject.title}`,
  robots: { index: false },
};

export default async function BookingSuccessPage({ searchParams }: { searchParams: Promise<{ id?: string }> }) {
  const user = await requireRole(Role.client);
  const { id } = await searchParams;
  if (typeof id !== 'string' || id.length > 80) notFound();

  const visit = await getClientBooking(id, user.id);
  if (!visit) notFound();

  const t = await getTranslation('booking');

  return (
    <main>
      <Breadcrumbs current={t('success')} />
      <BookingSuccess details={visit.details} startsAt={visit.startsAt} />
    </main>
  );
}
