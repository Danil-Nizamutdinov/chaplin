import cx from 'classix';
import { getTranslations as getTranslation } from 'next-intl/server';
import { AuthForm } from '@/features/auth';
import { AuthPanel } from '@/shared/ui/auth-panel';

type TLoginProps = {
  returnTo?: string;
  backHref?: string;
};

export const Login: FCClass<TLoginProps> = async ({ className, returnTo, backHref }) => {
  const t = await getTranslation('auth');

  return (
    <AuthPanel title={t('login')} hint={t('loginHint')} className={cx('pb-54', 't:pb-90', className)}>
      <AuthForm returnTo={returnTo} backHref={backHref} />
    </AuthPanel>
  );
};
