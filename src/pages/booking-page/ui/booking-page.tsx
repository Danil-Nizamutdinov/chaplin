import type { Metadata } from 'next';
import { getTranslations as getTranslation } from 'next-intl/server';
import { metaObject } from '@/app-layer/config/meta';
import { getBookingPath } from '@/app-layer/config/routes';
import { requireRole } from '@/app-layer/lib/access';
import { getBookingSelection, type TQuery } from '@/app-layer/lib/booking-return';
import { getMaster, getServices } from '@/entities/catalog';
import { Role } from '@/entities/user';
import { Breadcrumbs } from '@/widgets/breadcrumbs';
import { Booking } from '@/widgets/booking';

export const metadata: Metadata = {
  title: `Запись — ${metaObject.title}`,
  robots: { index: false },
};

export default async function BookingPage({ searchParams }: { searchParams: Promise<TQuery> }) {
  const selection = getBookingSelection(await searchParams);
  await requireRole(Role.client, getBookingPath(selection));
  const [header, master] = await Promise.all([
    getTranslation('header'),
    selection.master ? getMaster(selection.master) : null,
  ]);
  const services = master?.services ?? await getServices();

  return (
    <main>
      <Breadcrumbs current={header('booking')} />
      <Booking
        master={master}
        services={services}
        serviceId={selection.service}
        masterUnavailable={Boolean(selection.master && !master)}
      />
    </main>
  );
}
