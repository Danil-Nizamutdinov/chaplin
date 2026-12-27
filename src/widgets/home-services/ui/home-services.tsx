import cx from 'classix';
import { getTranslations as getTranslation } from 'next-intl/server';
import { ROUTE_PATH } from '@/app-layer/config/routes';
import haircutImage from '@/assets/img/service-haircut.png';
import type { TService } from '@/entities/catalog';
import { ServiceList } from '@/entities/service';
import { ULink } from '@/shared/ui/link';
import { Picture } from '@/shared/ui/picture';

type THomeServicesProps = {
  services: TService[];
};

export const HomeServices: FCClass<THomeServicesProps> = async ({ className, services }) => {
  const t = await getTranslation('home');
  const common = await getTranslation('common');

  return (
    <section className={cx('container mt-57', 't:mt-60', 'd:mt-81', className)}>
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
  );
};
