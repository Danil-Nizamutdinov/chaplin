import cx from 'classix';
import { useTranslations as useTranslation } from 'next-intl';
import { ROUTE_PATH } from '@/app-layer/config/routes';
import type { TBookingMaster } from '@/entities/booking';
import { ULink } from '@/shared/ui/link';
import { Picture } from '@/shared/ui/picture';

type TBookingMasterProps = {
  master: TBookingMaster;
};

export const BookingMaster: FCClass<TBookingMasterProps> = ({ className, master }) => {
  const t = useTranslation('booking');

  return (
    <section className={cx('', className)}>
      <h2 className="h4">{t('master')}</h2>
      <div className="mt-25 flex items-center gap-18 t:mt-24 d:mt-22">
        <div className="relative size-68 shrink-0">
          <Picture src={master.photo} fill sizes="68px" alt="" />
        </div>
        <div>
          <p className="t19 wrap-anywhere">{master.name}</p>
          <p className="t4 mt-9 text-grey-100 d:mt-7">{master.category}</p>
        </div>
        <ULink href={ROUTE_PATH.masters} className="t4 ml-auto shrink-0 text-beige-100">{t('change')}</ULink>
      </div>
    </section>
  );
};
