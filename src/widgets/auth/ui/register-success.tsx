import cx from 'classix';
import { getTranslations as getTranslation } from 'next-intl/server';
import { ROUTE_PATH } from '@/app-layer/config/routes';
import { AuthPanel } from '@/shared/ui/auth-panel';
import { Button, BUTTON_VARIANT } from '@/shared/ui/button';

type TRegisterSuccessProps = {
  name: string;
  bookingPath: string;
};

export const RegisterSuccess: FCClass<TRegisterSuccessProps> = async ({ className, name, bookingPath }) => {
  const t = await getTranslation('auth');
  const common = await getTranslation('common');

  return (
    <AuthPanel title={t('created')} className={cx('pb-112', className)}>
      <p className="t20 mt-3 text-grey-100 wrap-anywhere">{t('welcome', { name })}</p>
      <div className="mt-42 flex flex-col gap-14 t:mt-39">
        <Button href={bookingPath}>{common('book')}</Button>
        <Button href={ROUTE_PATH.account} variant={BUTTON_VARIANT.outline}>{t('bookings')}</Button>
      </div>
    </AuthPanel>
  );
};
