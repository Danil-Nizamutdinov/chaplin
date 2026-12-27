import cx from 'classix';
import { getTranslations as getTranslation } from 'next-intl/server';
import { logout } from '@/features/auth/server';
import { IconsArray } from '@/shared/enums/icons';
import { Icon } from '@/shared/ui/icon';

type TAccountBalanceProps = {
  balance: number;
};

export const AccountBalance: FCClass<TAccountBalanceProps> = async ({ className, balance }) => {
  const t = await getTranslation('account');
  const header = await getTranslation('header');

  return (
    <aside className={cx('min-w-0', className)}>
      <div className="min-h-240 border-t border-grey-400 pt-34 pb-24">
        <p className="h10 text-beige-100 wrap-anywhere">{balance}</p>
        <h2 className="t2 mt-10 flex min-h-24 items-center">{t('balance')}</h2>
        <p className={cx('t2 mt-18 max-w-260 text-grey-100', 't:max-w-280', 'd:max-w-310')}>
          {t('bonusHint')}
        </p>
      </div>
      <form action={logout} className="border-t border-grey-400">
        <button
          type="submit"
          className="t2 flex min-h-63 w-full cursor-pointer items-center justify-between transition-colors hover:text-beige-100"
        >
          {header('logout')}
          <Icon icon={IconsArray.arrow} className="size-22 -rotate-135" aria-hidden />
        </button>
      </form>
    </aside>
  );
};
