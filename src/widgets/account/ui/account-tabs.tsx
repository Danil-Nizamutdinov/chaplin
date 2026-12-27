'use client';

import { useId } from 'react';
import cx from 'classix';
import { useTranslations as useTranslation } from 'next-intl';
import { ROUTE_PATH } from '@/app-layer/config/routes';
import { useRouter } from '@/shared/lib/i18n/navigation';
import { Tabs } from '@/shared/ui/tabs';

type TAccountTabsProps = {
  history: boolean;
};

export const AccountTabs: FCClass<TAccountTabsProps> = ({ className, children, history }) => {
  const t = useTranslation('account');
  const auth = useTranslation('auth');
  const router = useRouter();
  const panelId = useId();
  const upcoming = { value: ROUTE_PATH.account, label: t('upcoming'), panelId };
  const past = { value: ROUTE_PATH.accountHistory, label: t('history'), panelId };
  const active = history ? past : upcoming;

  return (
    <div className={cx('', className)}>
      <Tabs
        label={auth('bookings')}
        items={[upcoming, past]}
        value={active.value}
        onChange={path => router.replace(path, { scroll: false })}
      />
      <div id={panelId} role="tabpanel" aria-label={active.label} className="mt-32">
        {children}
      </div>
    </div>
  );
};
