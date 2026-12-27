'use client';

import { useEffect } from 'react';
import cx from 'classix';
import { useTranslations as useTranslation } from 'next-intl';
import { ROUTE_PATH } from '@/app-layer/config/routes';
import { BookingSummary } from '@/entities/booking';
import type { TUser } from '@/entities/user';
import { BookingForm, useBookingStore } from '@/features/booking';
import { useRouter } from '@/shared/lib/i18n/navigation';
import { PageSection } from '@/shared/ui/page-section';

type TBookingConfirmProps = {
  user: Pick<TUser, 'id' | 'name' | 'phone' | 'email'>;
};

export const BookingConfirm: FCClass<TBookingConfirmProps> = ({ className, user }) => {
  const t = useTranslation('booking');
  const router = useRouter();
  const booking = useBookingStore(state => state.confirmation);

  useEffect(() => {
    if (useBookingStore.getState().confirmation?.clientId !== user.id) {
      router.replace(ROUTE_PATH.booking);
    }
  }, [router, user.id]);

  if (!booking || booking.clientId !== user.id) return null;

  return (
    <PageSection title={t('confirmation')} className={cx('pb-60', 't:pb-94', className)}>
      <p className="t2 mt-12 text-grey-100 t:mt-13 d:mt-16">
        {t('step', { step: 2 })}
        <span className="mx-16">/</span>
        {t('contacts')}
      </p>
      <div className={cx('mt-43 flex flex-col gap-y-43', 'd:flex-row-reverse d:items-start d:justify-between')}>
        <BookingSummary details={booking.details} startsAt={booking.startsAt} className="d:w-510" />
        <div className="d:w-11/24">
          <BookingForm user={user} booking={booking} />
        </div>
      </div>
    </PageSection>
  );
};
