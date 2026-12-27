import type { Metadata } from 'next';
import cx from 'classix';
import { getTranslations as getTranslation } from 'next-intl/server';
import { metaObject } from '@/app-layer/config/meta';
import { ROUTE_PATH } from '@/app-layer/config/routes';
import haircutImage from '@/assets/img/service-haircut.png';
import { getMasters, getServices } from '@/entities/catalog';
import { ULink } from '@/shared/ui/link';
import { Picture } from '@/shared/ui/picture';
import { BookingCta } from '@/widgets/booking-cta';
import { Hero } from '@/widgets/hero';
import { MastersSlider } from '@/widgets/masters';
import { ServiceList } from '@/widgets/services';
import { Studio } from '@/widgets/studio';

export const metadata: Metadata = {
  title: `${metaObject.title} — барбершоп и салон красоты на Чистых прудах`,
  description: 'Стрижки, укладки и уход за бородой в Москве. Выберите услугу, мастера и время визита в студию «Чаплин».',
};

export default async function HomePage() {
  const [services, masters, t, common] = await Promise.all([
    getServices(),
    getMasters(),
    getTranslation('home'),
    getTranslation('common'),
  ]);

  return (
    <main>
      <Hero />
      <Studio className="mt-24" mastersCount={masters.length} servicesCount={services.length} />
      <div className="container">
        <section className="mt-57 t:mt-60 d:mt-81">
          <div className="flex items-center justify-between gap-12">
            <h2 className="h1">{common('services')}</h2>
            <ULink href={ROUTE_PATH.services} className="t2">{t('allServices')}</ULink>
          </div>
          <div
            className={cx(
              'mt-25 flex flex-col gap-y-28',
              't:mt-34 t:flex-row t:justify-between',
              'd:mt-44',
            )}
          >
            <div className="relative min-h-260 t:w-46/100">
              <Picture src={haircutImage.src} fill sizes="(min-width: 768px) 46vw, 100vw" alt="" />
            </div>
            <ServiceList
              services={services.slice(0, 4)}
              className={cx(
                '*:nth-4:hidden',
                't:w-[calc(50%_-_0.75rem)]',
                'd:*:nth-4:block',
              )}
            />
          </div>
        </section>
        <section className="mt-68 t:mt-102 d:mt-94">
          <div className="flex items-center justify-between gap-12">
            <h2 className="h1">{common('masters')}</h2>
            <ULink href={ROUTE_PATH.masters} className="t2">{t('allMasters')}</ULink>
          </div>
          <MastersSlider masters={masters} className="mt-29 t:mt-37 d:mt-48" />
        </section>
        <BookingCta className="mt-92 t:mt-128" />
      </div>
    </main>
  );
}
