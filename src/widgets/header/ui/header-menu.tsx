import type { RefObject } from 'react';
import cx from 'classix';
import { useTranslations as useTranslation } from 'next-intl';
import { ROLE_HOME, ROUTE_PATH } from '@/app-layer/config/routes';
import { Role } from '@/entities/user';
import { IconsArray } from '@/shared/enums/icons';
import { Icon } from '@/shared/ui/icon';
import { LINK_SIZE, ULink } from '@/shared/ui/link';
import { NAVIGATION, type THeaderAccount } from '../model/navigation';
import { HeaderLogo } from './header-logo';

type THeaderMenuProps = {
  id: string;
  ref: RefObject<HTMLDialogElement | null>;
  account?: THeaderAccount;
};

export const HeaderMenu: FCClass<THeaderMenuProps> = ({ className, id, ref, account, children }) => {
  const t = useTranslation('header');
  const common = useTranslation('common');
  const closeMenu = () => ref.current?.close();
  const links: { title: string; href: string }[] = [
    { title: common('home'), href: ROUTE_PATH.home },
    ...NAVIGATION.map(({ title, href }) => ({ title: common(title), href })),
  ];

  if (!account) {
    links.push({ title: t('login'), href: ROUTE_PATH.login });
  }
  else if (account.role === Role.client) {
    links.push(
      { title: t('booking'), href: ROUTE_PATH.booking },
      { title: t('account'), href: ROUTE_PATH.account },
    );
  }
  else {
    links.push({ title: t(account.role), href: ROLE_HOME[account.role] });
  }

  return (
    <dialog
      id={id}
      ref={ref}
      aria-label={t('menu')}
      className={cx(
        'fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none flex-col overflow-y-auto overscroll-contain',
        'bg-black-300 text-white-200 open:flex backdrop:bg-transparent',
        'translate-x-full open:translate-x-0 starting:open:translate-x-full',
        'transition-[translate,display,overlay] transition-discrete duration-300 ease-in-out motion-reduce:transition-none',
        className,
      )}
    >
      <div
        className={cx(
          'container flex min-h-112 shrink-0 items-center justify-between pb-48',
          't:pb-44',
          'd:pb-34',
        )}
      >
        <HeaderLogo onClick={closeMenu} />
        <button
          type="button"
          className="-mr-8 grid size-44 cursor-pointer place-items-center transition-colors hover:text-beige-100"
          aria-label={t('closeMenu')}
          onClick={closeMenu}
        >
          <Icon icon={IconsArray.close} width={18} height={18} aria-hidden />
        </button>
      </div>

      <nav aria-label={t('navigation')} className="container shrink-0 pb-43 t:pb-79">
        <ul className="border-t border-grey-400">
          {links.map(({ title, href }) => (
            <li key={href} className="border-b border-grey-400">
              <ULink
                href={href}
                onClick={closeMenu}
                size={LINK_SIZE.large}
                className="justify-between gap-16"
              >
                {title}
                <Icon icon={IconsArray.arrow} aria-hidden className="-rotate-135" />
              </ULink>
            </li>
          ))}
        </ul>
        <div className="t2 mt-32 flex items-center justify-between gap-12 text-grey-100">
          {account
            ? (
                <form action={account.logoutAction} onSubmit={closeMenu}>
                  <button type="submit" className="min-h-44 cursor-pointer text-white-200 transition-colors hover:text-beige-100">
                    {t('logout')}
                  </button>
                </form>
              )
            : (
                <ULink href={ROUTE_PATH.register} onClick={closeMenu}>
                  {t('register')}
                </ULink>
              )}
          {(!account || account.role === Role.client) && (
            <ULink href={ROUTE_PATH.teamLogin} onClick={closeMenu}>
              {t('team')}
            </ULink>
          )}
        </div>
      </nav>
      {children}
    </dialog>
  );
};
