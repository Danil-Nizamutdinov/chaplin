import type { Metadata } from 'next';
import { getTranslations as getTranslation } from 'next-intl/server';
import { metaObject } from '@/app-layer/config/meta';
import { getMasters } from '@/entities/catalog';
import { BookingCta } from '@/widgets/booking-cta';
import { Breadcrumbs } from '@/widgets/breadcrumbs';
import { Masters } from '@/widgets/masters';

export const metadata: Metadata = {
  title: `Мастера — ${metaObject.title}`,
  description: 'Барберы и стилисты студии «Чаплин». Посмотрите услуги, цены, опыт мастеров и отзывы клиентов.',
};

export default async function MastersPage() {
  const [masters, t] = await Promise.all([getMasters(), getTranslation('common')]);

  return (
    <main>
      <Breadcrumbs current={t('masters')} />
      <Masters masters={masters} />
      <BookingCta />
    </main>
  );
}
