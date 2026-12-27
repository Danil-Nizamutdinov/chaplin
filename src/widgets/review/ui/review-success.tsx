import cx from 'classix';
import { getTranslations as getTranslation } from 'next-intl/server';
import { ROUTE_PATH } from '@/app-layer/config/routes';
import { AuthPanel } from '@/shared/ui/auth-panel';
import { Button, BUTTON_VARIANT } from '@/shared/ui/button';

type TReviewSuccessProps = {
  name: string;
  masterPath: string;
};

export const ReviewSuccess: FCClass<TReviewSuccessProps> = async ({ className, name, masterPath }) => {
  const t = await getTranslation('review');
  const auth = await getTranslation('auth');
  const common = await getTranslation('common');

  return (
    <AuthPanel title={t('success')} className={cx('pb-112', className)}>
      <p className="t20 mt-3 text-grey-100">{t('thanks', { name })}</p>
      <div className="mt-42 flex flex-col gap-14 t:mt-39">
        <Button href={ROUTE_PATH.account}>{auth('bookings')}</Button>
        <Button href={masterPath} variant={BUTTON_VARIANT.outline}>
          {masterPath === ROUTE_PATH.masters ? common('masters') : t('master')}
        </Button>
      </div>
    </AuthPanel>
  );
};
