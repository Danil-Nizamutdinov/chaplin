import cx from 'classix';
import { getTranslations as getTranslation } from 'next-intl/server';
import { AUTH_MODE, AuthForm } from '@/features/auth';
import { AuthPanel } from '@/shared/ui/auth-panel';

export const TeamLogin: FCClass = async ({ className }) => {
  const header = await getTranslation('header');

  return (
    <AuthPanel title={header('team')} className={cx('pb-112', className)}>
      <AuthForm mode={AUTH_MODE.team} />
    </AuthPanel>
  );
};
