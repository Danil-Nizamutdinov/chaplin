import cx from 'classix';
import { useTranslations as useTranslation } from 'next-intl';
import { ROUTE_PATH } from '@/app-layer/config/routes';
import type { TBookingMaster } from '@/entities/booking';
import { IconsArray } from '@/shared/enums/icons';
import { Icon } from '@/shared/ui/icon';
import { ULink } from '@/shared/ui/link';

type TBookingServicesProps = {
  services: TBookingMaster['services'];
  selected: string[];
  onToggle: (id: string) => void;
};

export const BookingServices: FCClass<TBookingServicesProps> = ({ className, services, selected, onToggle }) => {
  const t = useTranslation('booking');
  const common = useTranslation('common');
  const included = services.filter(service => selected.includes(service.id)).flatMap(service => service.components);
  const available = services.filter(service =>
    selected.includes(service.id) || (!included.includes(service.id)
      && !service.components.some(id => selected.includes(id) || included.includes(id))),
  );

  return (
    <section className={cx('', className)}>
      <div className="flex items-center justify-between">
        <h2 className="h4">{common('services')}</h2>
        <ULink href={ROUTE_PATH.services} className="t4 -my-12 text-beige-100">{t('change')}</ULink>
      </div>
      <ul className="mt-26 border-b border-grey-400 t:mt-27 d:mt-25">
        {available.map((service) => {
          const checked = selected.includes(service.id);

          return (
            <li key={service.id}>
              <button
                type="button"
                aria-pressed={checked}
                onClick={() => onToggle(service.id)}
                className={cx(
                  'flex min-h-84 w-full cursor-pointer items-center gap-12 border-t border-grey-400 py-12 text-left',
                  'transition-colors hover:text-beige-100',
                  't:min-h-92',
                )}
              >
                <span className="grid size-20 shrink-0 place-items-center">
                  <Icon
                    icon={checked ? IconsArray.check : IconsArray.plus}
                    aria-hidden
                    className={checked ? 'size-18 text-beige-100' : 'size-14 text-grey-100'}
                  />
                </span>
                <span className="min-w-0 flex-1 wrap-anywhere">
                  <span className="t1 block">{service.name}</span>
                  <span className="t4 mt-7 block text-grey-100 t:mt-5 d:mt-2">
                    {common('duration', { minutes: service.durationMinutes })}
                  </span>
                </span>
                <span className={cx('t19 whitespace-nowrap', checked && 'text-beige-100')}>
                  {t('price', { amount: service.price })}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </section>
  );
};
