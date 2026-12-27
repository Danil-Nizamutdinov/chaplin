'use client';

import { useEffect, useId, useRef, type ReactNode } from 'react';
import cx from 'classix';
import { useTranslations as useTranslation } from 'next-intl';
import { ROLE_HOME, ROUTE_PATH } from '@/app-layer/config/routes';
import { Role } from '@/entities/user';
import { IconsArray } from '@/shared/enums/icons';
import { usePathname } from '@/shared/lib/i18n/navigation';
import { Icon } from '@/shared/ui/icon';
import { ULink } from '@/shared/ui/link';
import { NAVIGATION, type THeaderAccount } from '../model/navigation';
import { HeaderLogo } from './header-logo';
import { HeaderMenu } from './header-menu';

type THeaderProps = {
  account?: THeaderAccount;
  menuFooter: ReactNode;
};

export const Header: FCClass<THeaderProps> = ({ className, account, menuFooter }) => {
  const t = useTranslation('header');
  const common = useTranslation('common');
  const pathname = usePathname();
  const menuRef = useRef<HTMLDialogElement>(null);
  const menuId = useId();
  const isClient = account?.role === Role.client;
  const isStaff = account && !isClient;

  useEffect(() => {
    menuRef.current?.close();
  }, [pathname]);

  return (
    <>
      <header
        className={cx(
          'container z-(--zHeader) flex min-h-65 shrink-0 items-center border-b border-grey-400 whitespace-nowrap',
          't:min-h-69',
          'd:grid d:min-h-79 d:grid-cols-[1fr_auto_1fr]',
          pathname === ROUTE_PATH.home && 'absolute inset-x-0 top-0',
          className,
        )}
      >
        <HeaderLogo className="mr-auto" />

        <nav
          aria-label={t('navigation')}
          className={cx(
            't7 mr-23 items-center',
            isStaff ? 'hidden' : 'flex',
            't:mr-34',
            'd:mr-0 d:grid d:w-488 d:grid-cols-4 d:gap-x-24',
          )}
        >
          {NAVIGATION.map(({ title, href }) => (
            <ULink key={href} href={href} className="hidden w-fit d:flex">
              {common(title)}
            </ULink>
          ))}
          {isStaff
            ? (
                <ULink href={ROLE_HOME[account.role]} className="w-fit">
                  {t(account.role)}
                </ULink>
              )
            : (
                <ULink href={isClient ? ROUTE_PATH.account : ROUTE_PATH.login} className="w-fit">
                  {isClient
                    ? (
                        <>
                          <span className="t:hidden">{t('accountShort')}</span>
                          <span className="hidden t:inline">{t('account')}</span>
                        </>
                      )
                    : t('login')}
                </ULink>
              )}
        </nav>

        <div className="flex items-center justify-end gap-12 t:gap-36">
          {isStaff
            ? (
                <form action={account.logoutAction}>
                  <button type="submit" className="t2 min-h-44 cursor-pointer transition-colors hover:text-beige-100">
                    {t('logout')}
                  </button>
                </form>
              )
            : (
                <ULink href={ROUTE_PATH.booking} className="t8 gap-12">
                  <span className="t:hidden">{t('booking')}</span>
                  <span className="hidden t:contents">
                    {common('book')}
                    <Icon icon={IconsArray.arrow} width={22} height={22} aria-hidden className="-rotate-135" />
                  </span>
                </ULink>
              )}
          <button
            type="button"
            aria-label={t('openMenu')}
            aria-haspopup="dialog"
            aria-controls={menuId}
            className="-mr-8 grid size-44 cursor-pointer place-items-center transition-colors hover:text-beige-100"
            onClick={() => menuRef.current?.showModal()}
          >
            <Icon icon={IconsArray.menu} aria-hidden />
          </button>
        </div>
      </header>

      <HeaderMenu ref={menuRef} id={menuId} account={account}>{menuFooter}</HeaderMenu>
    </>
  );
};
