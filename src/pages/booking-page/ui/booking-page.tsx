import type { Metadata } from 'next';
import { getTranslations as getTranslation } from 'next-intl/server';
import { metaObject } from '@/app-layer/config/meta';
import { getBookingPath } from '@/app-layer/config/routes';
import { requireRole } from '@/app-layer/lib/access';
import { getBookingSelection, type TQuery } from '@/app-layer/lib/booking-return';
import { getDay } from '@/entities/booking';
import { getBookingCatalog } from '@/entities/booking/server';
import { Role } from '@/entities/user';
import { Breadcrumbs } from '@/widgets/breadcrumbs';
import { Booking } from '@/widgets/booking';

export const metadata: Metadata = {
  title: `Запись — ${metaObject.title}`,
  robots: { index: false },
};

export default async function BookingPage({ searchParams }: { searchParams: Promise<TQuery> }) {
  const selection = getBookingSelection(await searchParams);
  const user = await requireRole(Role.client, getBookingPath(selection));
  const [header, masters] = await Promise.all([
    getTranslation('header'),
    getBookingCatalog(selection.master),
  ]);
  const available = selection.service
    ? masters.filter(item => item.services.some(service => service.id === selection.service))
    : masters;

  return (
    <main>
      <Breadcrumbs current={header('booking')} />
      <Booking
        masters={available}
        initial={{
          clientId: user.id,
          source: selection,
          masterId: available[0]?.id ?? '',
          serviceIds: selection.service ? [selection.service] : [],
          date: getDay(),
        }}
      />
    </main>
  );
}
