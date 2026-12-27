import cx from 'classix';
import { getTranslations as getTranslation } from 'next-intl/server';
import { getBookingPath } from '@/app-layer/config/routes';
import type { TService } from '@/entities/catalog';
import { ServiceList } from '@/entities/service';
import { ULink } from '@/shared/ui/link';
import { ServiceRow } from '@/shared/ui/service-row';

type TBookingServicesProps = {
  masterId?: string;
  services: TService[];
  selected?: TService;
  unavailable: boolean;
};

export const BookingServices: FCClass<TBookingServicesProps> = async ({
  className,
  masterId,
  services,
  selected,
  unavailable,
}) => {
  const t = await getTranslation('booking');
  const common = await getTranslation('common');

  return (
    <section className={cx('', className)}>
      <div className="mb-12 flex items-center justify-between">
        <h2 className="h4">{selected ? t('chosen') : common('services')}</h2>
        {selected && (
          <ULink href={getBookingPath({ master: masterId })} className="t4 text-beige-100">
            {t('change')}
          </ULink>
        )}
      </div>
      {selected
        ? (
            <ServiceRow
              className="border-y border-grey-400"
              title={selected.name}
              duration={common('duration', { minutes: selected.durationMinutes })}
              price={common('priceFrom', { price: selected.priceFrom })}
            />
          )
        : (
            <>
              {unavailable && <p className="t2 mb-20 text-grey-100">{t('unavailable')}</p>}
              <ServiceList services={services} master={masterId} />
            </>
          )}
    </section>
  );
};
