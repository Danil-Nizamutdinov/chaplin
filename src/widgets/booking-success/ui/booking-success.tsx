import cx from 'classix';
import { getTranslations as getTranslation } from 'next-intl/server';
import { ROUTE_PATH } from '@/app-layer/config/routes';
import interiorImage from '@/assets/img/salon-interior.png';
import { BookingSummary, type TBookingDetails } from '@/entities/booking';
import { Button, BUTTON_VARIANT } from '@/shared/ui/button';
import { PageSection } from '@/shared/ui/page-section';
import { Picture } from '@/shared/ui/picture';

type TBookingSuccessProps = {
  details: TBookingDetails;
  startsAt: string;
};

export const BookingSuccess: FCClass<TBookingSuccessProps> = async ({ className, details, startsAt }) => {
  const t = await getTranslation('booking');
  const auth = await getTranslation('auth');
  const common = await getTranslation('common');

  return (
    <PageSection title={t('confirmed')} className={cx('pb-54', 't:pb-90', className)}>
      <p className="t2 mt-12 text-grey-100 t:mt-13 d:mt-16">{t('saved')}</p>
      <div className="mt-43 grid d:grid-cols-2 d:gap-54">
        <div>
          <BookingSummary details={details} startsAt={startsAt} />
          <div className="mt-30 flex flex-col gap-16">
            <Button href={ROUTE_PATH.account}>{auth('bookings')}</Button>
            <Button href={ROUTE_PATH.home} variant={BUTTON_VARIANT.outline}>{common('toHome')}</Button>
          </div>
        </div>
        <div className="relative hidden d:block">
          <Picture src={interiorImage.src} fill noLazy sizes="(min-width: 1280px) 45vw, 0px" alt="" />
        </div>
      </div>
    </PageSection>
  );
};
