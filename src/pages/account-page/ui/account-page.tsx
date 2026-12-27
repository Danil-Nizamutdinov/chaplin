import type { Metadata } from 'next';
import { getTranslations as getTranslation } from 'next-intl/server';
import { metaObject } from '@/app-layer/config/meta';
import { requireRole } from '@/app-layer/lib/access';
import { Role } from '@/entities/user';
import { Breadcrumbs } from '@/widgets/breadcrumbs';
import { Account } from '@/widgets/account';

export const metadata: Metadata = {
  title: `Личный кабинет — ${metaObject.title}`,
  robots: { index: false },
};

export default async function AccountPage() {
  const user = await requireRole(Role.client);
  const t = await getTranslation('header');

  return (
    <main>
      <Breadcrumbs current={t('account')} />
      <Account user={user} />
    </main>
  );
}
