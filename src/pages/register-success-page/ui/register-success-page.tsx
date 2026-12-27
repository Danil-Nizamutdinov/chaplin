import type { Metadata } from 'next';
import { getTranslations as getTranslation } from 'next-intl/server';
import { metaObject } from '@/app-layer/config/meta';
import { ROUTE_PATH } from '@/app-layer/config/routes';
import { requireRole } from '@/app-layer/lib/access';
import { getBookingReturn, type TQuery } from '@/app-layer/lib/booking-return';
import { Role } from '@/entities/user';
import { Breadcrumbs } from '@/widgets/breadcrumbs';
import { RegisterSuccess } from '@/widgets/auth';

export const metadata: Metadata = {
  title: `Аккаунт создан — ${metaObject.title}`,
  robots: { index: false },
};

export default async function RegisterSuccessPage({ searchParams }: { searchParams: Promise<TQuery> }) {
  const user = await requireRole(Role.client);
  const bookingPath = getBookingReturn(await searchParams)?.returnTo ?? ROUTE_PATH.booking;
  const t = await getTranslation('auth');

  return (
    <main>
      <Breadcrumbs current={t('created')} />
      <RegisterSuccess name={user.name} bookingPath={bookingPath} />
    </main>
  );
}
