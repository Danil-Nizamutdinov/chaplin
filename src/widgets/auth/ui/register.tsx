import cx from 'classix';
import { getTranslations as getTranslation } from 'next-intl/server';
import { AUTH_MODE, AuthForm } from '@/features/auth';
import { AuthPanel } from '@/shared/ui/auth-panel';

type TRegisterProps = {
  returnTo?: string;
};

export const Register: FCClass<TRegisterProps> = async ({ className, returnTo }) => {
  const t = await getTranslation('auth');

  return (
    <AuthPanel
      className={cx('pb-112', className)}
      title={t('register')}
      hint={(
        <>
          <span className="t:hidden">{t('registerHintShort')}</span>
          <span className="hidden t:inline">{t('registerHint')}</span>
        </>
      )}
    >
      <AuthForm mode={AUTH_MODE.register} returnTo={returnTo} />
    </AuthPanel>
  );
};
