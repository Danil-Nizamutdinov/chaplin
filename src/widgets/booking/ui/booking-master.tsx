import cx from 'classix';
import { getTranslations as getTranslation } from 'next-intl/server';
import { ROUTE_PATH } from '@/app-layer/config/routes';
import type { TMaster } from '@/entities/catalog';
import { ULink } from '@/shared/ui/link';
import { Picture } from '@/shared/ui/picture';

type TBookingMasterProps = {
  master: TMaster;
};

export const BookingMaster: FCClass<TBookingMasterProps> = async ({ className, master }) => {
  const t = await getTranslation('booking');

  return (
    <section className={cx('mb-48', className)}>
      <h2 className="h4">{t('master')}</h2>
      <div className="mt-22 flex items-center gap-16">
        <div className="relative size-68 shrink-0">
          <Picture src={master.photo} fill sizes="68px" alt="" />
        </div>
        <div>
          <p className="t2">{master.name}</p>
          <p className="t4 mt-6 text-grey-100">{master.category.name}</p>
        </div>
        <ULink href={ROUTE_PATH.masters} className="t4 ml-auto text-beige-100">{t('change')}</ULink>
      </div>
    </section>
  );
};
