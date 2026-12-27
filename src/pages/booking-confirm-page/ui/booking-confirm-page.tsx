import type { Metadata } from 'next';
import { getTranslations as getTranslation } from 'next-intl/server';
import { metaObject } from '@/app-layer/config/meta';
import { requireRole } from '@/app-layer/lib/access';
import { ROUTE_PATH } from '@/app-layer/config/routes';
import { Role } from '@/entities/user';
import { BookingConfirm } from '@/widgets/booking-confirm';
import { Breadcrumbs } from '@/widgets/breadcrumbs';

export const metadata: Metadata = {
  title: `Подтверждение — ${metaObject.title}`,
  robots: { index: false },
};

export default async function BookingConfirmPage() {
  const user = await requireRole(Role.client);
  const t = await getTranslation('booking');
  const header = await getTranslation('header');

  return (
    <main>
      <Breadcrumbs current={t('confirmation')} items={[{ title: header('booking'), url: ROUTE_PATH.booking }]} />
      <BookingConfirm user={user} />
    </main>
  );
}
