import type { Metadata } from 'next';
import { getTranslations as getTranslation } from 'next-intl/server';
import { metaObject } from '@/app-layer/config/meta';
import { requireRole } from '@/app-layer/lib/access';
import { getClientVisits } from '@/entities/booking/server';
import { Role } from '@/entities/user';
import { Breadcrumbs } from '@/widgets/breadcrumbs';
import { Account } from '@/widgets/account';
import { BookingCta } from '@/widgets/booking-cta';

export const metadata: Metadata = {
  title: `Личный кабинет — ${metaObject.title}`,
  robots: { index: false },
};

async function renderAccount(history: boolean) {
  const user = await requireRole(Role.client);
  const [t, records] = await Promise.all([getTranslation('header'), getClientVisits(user.id, history)]);

  return (
    <main>
      <Breadcrumbs current={t('account')} />
      <Account user={user} records={records} history={history} />
      {records.visits.length > 0 && <BookingCta />}
    </main>
  );
}

export default function AccountPage() {
  return renderAccount(false);
}

export function AccountHistoryPage() {
  return renderAccount(true);
}
