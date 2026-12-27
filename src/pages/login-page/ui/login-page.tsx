import type { Metadata } from 'next';
import { getTranslations as getTranslation } from 'next-intl/server';
import { metaObject } from '@/app-layer/config/meta';
import { requireGuest } from '@/app-layer/lib/access';
import { getBookingReturn, type TQuery } from '@/app-layer/lib/booking-return';
import { Breadcrumbs } from '@/widgets/breadcrumbs';
import { Login } from '@/widgets/auth';

export const metadata: Metadata = {
  title: `Вход — ${metaObject.title}`,
  description: 'Войдите в личный кабинет студии «Чаплин» для записи на услуги.',
};

export default async function LoginPage({ searchParams }: { searchParams: Promise<TQuery> }) {
  const { returnTo, backHref } = getBookingReturn(await searchParams) ?? {};
  await requireGuest(returnTo);
  const t = await getTranslation('auth');

  return (
    <main>
      <Breadcrumbs current={t('login')} />
      <Login returnTo={returnTo} backHref={backHref} />
    </main>
  );
}
