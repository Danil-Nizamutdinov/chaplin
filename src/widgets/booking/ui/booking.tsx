import cx from 'classix';
import { getTranslations as getTranslation } from 'next-intl/server';
import type { TMasterDetails, TService } from '@/entities/catalog';
import { PageSection } from '@/shared/ui/page-section';
import { BookingMaster } from './booking-master';
import { BookingServices } from './booking-services';

type TBookingProps = {
  master: TMasterDetails | null;
  masterUnavailable: boolean;
  services: TService[];
  serviceId?: string;
};

export const Booking: FCClass<TBookingProps> = async ({
  className,
  master,
  masterUnavailable,
  services,
  serviceId,
}) => {
  const header = await getTranslation('header');
  const selected = masterUnavailable ? undefined : services.find(service => service.id === serviceId);

  return (
    <PageSection title={header('booking')} className={cx('pb-64', className)}>
      <div className="mt-36 max-w-756 t:mt-48">
        {master && <BookingMaster master={master} />}
        <BookingServices
          masterId={master?.id}
          services={services}
          selected={selected}
          unavailable={masterUnavailable || Boolean(serviceId && !selected)}
        />
      </div>
    </PageSection>
  );
};
