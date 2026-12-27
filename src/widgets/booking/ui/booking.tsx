'use client';

import cx from 'classix';
import { useTranslations as useTranslation } from 'next-intl';
import { ROUTE_PATH } from '@/app-layer/config/routes';
import { BookingSummary, type TBookingMaster } from '@/entities/booking';
import { useBooking, type TBookingDraft } from '@/features/booking';
import { Button } from '@/shared/ui/button';
import { PageSection } from '@/shared/ui/page-section';
import { BookingCalendar } from './booking-calendar';
import { BookingMaster } from './booking-master';
import { BookingServices } from './booking-services';

type TBookingProps = {
  masters: TBookingMaster[];
  initial: TBookingDraft;
};

export const Booking: FCClass<TBookingProps> = ({ className, masters, initial }) => {
  const t = useTranslation('booking');
  const header = useTranslation('header');
  const common = useTranslation('common');
  const booking = useBooking(initial, masters);
  const { master, availability, serviceIds, time, proceed, toggleService } = booking;

  return (
    <PageSection title={header('booking')} className={cx('pb-54', 't:pb-90', 'd:pb-128', className)}>
      <p className="t2 mt-12 text-grey-100 t:mt-13 d:mt-16">
        {t('step', { step: 1 })}
        <span className="mx-16">/</span>
        {t('selection')}
      </p>
      {master
        ? (
            <div
              className={cx(
                'mt-33 flex flex-col gap-y-90',
                't:gap-y-38',
                'd:mt-23 d:flex-row d:items-start d:justify-between',
              )}
            >
              <div className="min-w-0 d:w-9/16 d:pt-8">
                <BookingMaster master={master} />
                <BookingServices
                  services={master.services}
                  selected={serviceIds}
                  onToggle={toggleService}
                  className="mt-52 d:mt-49"
                />
                <BookingCalendar
                  today={initial.date}
                  date={booking.date}
                  time={time}
                  availability={availability}
                  loading={booking.loading}
                  error={booking.error}
                  retry={booking.retry}
                  setDate={booking.setDate}
                  setTime={booking.setTime}
                  className="mt-39"
                />
              </div>
              <BookingSummary
                details={availability?.details ?? { master, items: [], durationMinutes: 0, totalPrice: 0 }}
                className="d:w-450"
              >
                <Button className="w-full" disabled={!time} onClick={proceed}>{t('continue')}</Button>
              </BookingSummary>
            </div>
          )
        : (
            <div className="mt-48">
              <p className="t2 text-grey-100">{t('errors.unavailable')}</p>
              <Button href={ROUTE_PATH.services} className="mt-24">{common('services')}</Button>
            </div>
          )}
    </PageSection>
  );
};
