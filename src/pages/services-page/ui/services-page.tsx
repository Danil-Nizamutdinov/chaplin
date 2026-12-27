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
  const [services, t, common] = await Promise.all([
    getServices(),
    getTranslation('services'),
    getTranslation('common'),
  ]);

  return (
    <main>
      <Breadcrumbs current={common('services')} />
      <div className="container pt-34 t:pt-47 d:pt-63">
        <h1 className="h1">{common('services')}</h1>
        <p className="t2 mt-12 text-grey-100 d:mt-16">{t('pricing')}</p>
        <Services services={services} className="mt-44" />
        <BookingCta className="mt-55 t:mt-91" />
      </div>
    </main>
  );
}
