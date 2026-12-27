import type { Metadata } from 'next';
import { getTranslations as getTranslation } from 'next-intl/server';
import { metaObject } from '@/app-layer/config/meta';
import { requireGuest } from '@/app-layer/lib/access';
import { getBookingReturn, type TQuery } from '@/app-layer/lib/booking-return';
import { Breadcrumbs } from '@/widgets/breadcrumbs';
import { Register } from '@/widgets/auth';

export const metadata: Metadata = {
  title: `Регистрация — ${metaObject.title}`,
  description: 'Создайте аккаунт в студии «Чаплин» для записи на услуги и накопления бонусов.',
};

export default async function RegisterPage({ searchParams }: { searchParams: Promise<TQuery> }) {
  const returnTo = getBookingReturn(await searchParams)?.returnTo;
  await requireGuest(returnTo);
  const t = await getTranslation('auth');

  return (
    <main>
      <Breadcrumbs current={t('register')} />
      <Register returnTo={returnTo} />
    </main>
  );
}
