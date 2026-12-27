import cx from 'classix';
import { getTranslations as getTranslation } from 'next-intl/server';
import { ROUTE_PATH } from '@/app-layer/config/routes';
import type { TUser } from '@/entities/user';
import { logout } from '@/features/auth/server';
import { Button, BUTTON_VARIANT } from '@/shared/ui/button';
import { PageSection } from '@/shared/ui/page-section';

type TAccountProps = {
  user: Pick<TUser, 'name' | 'phone'>;
};

export const Account: FCClass<TAccountProps> = async ({ className, user }) => {
  const t = await getTranslation('header');
  const common = await getTranslation('common');

  return (
    <PageSection title={t('account')} className={cx('pb-64', className)}>
      <p className="t2 mt-14 text-grey-100 wrap-anywhere d:mt-16">
        {user.name}
        {user.phone && (
          <span className="ml-12">
            /
            {user.phone}
          </span>
        )}
      </p>
      <div className="mt-44 flex max-w-500 flex-col gap-14">
        <Button href={ROUTE_PATH.booking}>{common('book')}</Button>
        <form action={logout}>
          <Button type="submit" className="w-full" variant={BUTTON_VARIANT.outline}>{t('logout')}</Button>
        </form>
      </div>
    </PageSection>
  );
};
