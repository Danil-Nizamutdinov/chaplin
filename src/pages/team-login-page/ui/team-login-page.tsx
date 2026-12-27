import type { Metadata } from 'next';
import { getTranslations as getTranslation } from 'next-intl/server';
import { metaObject } from '@/app-layer/config/meta';
import { redirectStaff } from '@/app-layer/lib/access';
import { Breadcrumbs } from '@/widgets/breadcrumbs';
import { TeamLogin } from '@/widgets/auth';

export const metadata: Metadata = {
  title: `Вход сотрудника — ${metaObject.title}`,
  robots: { index: false },
};

export default async function TeamLoginPage() {
  await redirectStaff();
  const t = await getTranslation('auth');

  return (
    <main>
      <Breadcrumbs current={t('teamLogin')} />
      <TeamLogin />
    </main>
  );
}
