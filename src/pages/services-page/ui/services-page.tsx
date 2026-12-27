import type { Metadata } from 'next';
import { getTranslations as getTranslation } from 'next-intl/server';
import { metaObject } from '@/app-layer/config/meta';
import { getServices } from '@/entities/catalog';
import { BookingCta } from '@/widgets/booking-cta';
import { Breadcrumbs } from '@/widgets/breadcrumbs';
import { Services } from '@/widgets/services';

export const metadata: Metadata = {
  title: `Услуги и цены — ${metaObject.title}`,
  description: 'Стоимость и длительность стрижек, оформления бороды, укладок и комплексных услуг в студии «Чаплин».',
};

export default async function ServicesPage() {
  const [services, t] = await Promise.all([getServices(), getTranslation('common')]);

  return (
    <main>
      <Breadcrumbs current={t('services')} />
      <Services services={services} />
      <BookingCta />
    </main>
  );
}
