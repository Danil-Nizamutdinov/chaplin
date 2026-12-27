import cx from 'classix';
import { useTranslations as useTranslation } from 'next-intl';
import { getBookingLoginPath } from '@/app-layer/config/routes';
import type { TService } from '@/entities/catalog';
import { ServiceRow } from '@/shared/ui/service-row';

type TServiceListProps = {
  services: TService[];
  master?: string;
};

export const ServiceList: FCClass<TServiceListProps> = ({ className, services, master }) => {
  const common = useTranslation('common');
  const t = useTranslation('services');

  return (
    <ul className={cx('border-b border-grey-400', className)}>
      {services.map(service => (
        <li key={service.id}>
          <ServiceRow
            href={getBookingLoginPath(master ? { service: service.id, master } : { service: service.id })}
            title={service.name}
            duration={common('duration', { minutes: service.durationMinutes })}
            price={common('priceFrom', { price: service.priceFrom })}
          />
        </li>
      ))}
      {!services.length && <li className="t2 py-24 text-grey-100">{t('empty')}</li>}
    </ul>
  );
};
