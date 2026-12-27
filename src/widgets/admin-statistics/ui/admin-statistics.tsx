'use client';

import { useId } from 'react';
import cx from 'classix';
import { useTranslations as useTranslation } from 'next-intl';
import { getAdminPath, ROUTE_PATH } from '@/app-layer/config/routes';
import { getPeriod, PERIOD, type TStatistics } from '@/entities/statistics';
import { useRouter } from '@/shared/lib/i18n/navigation';
import { Button } from '@/shared/ui/button';
import { ULink } from '@/shared/ui/link';
import { PageSection } from '@/shared/ui/page-section';
import { Tabs } from '@/shared/ui/tabs';
import { VisitsChart } from './visits-chart';

type TAdminStatisticsProps = {
  statistics: TStatistics;
};

export const AdminStatistics: FCClass<TAdminStatisticsProps> = ({ className, statistics }) => {
  const t = useTranslation('admin-statistics');
  const common = useTranslation('common');
  const header = useTranslation('header');
  const router = useRouter();
  const panelId = useId();
  const { period, range, metrics, visits } = statistics;
  const tabs = Object.values(PERIOD).map(value => ({ value, label: t(`periods.${value}`), panelId }));

  const changePeriod = (value: string) => {
    router.replace(getAdminPath(ROUTE_PATH.adminStatistics, getPeriod(value)), { scroll: false });
  };

  return (
    <PageSection title={header('admin')} className={cx('pb-52', 't:pb-88', className)}>
      <Tabs
        label={t('period')}
        items={tabs}
        value={period}
        onChange={changePeriod}
        className="mt-47 t:mt-49 d:mt-55"
      />
      <div id={panelId} role="tabpanel" aria-label={t(`periods.${period}`)} className="mt-32">
        <dl className="grid grid-cols-2 border-b border-grey-400 t:grid-cols-4">
          {metrics.map(({ key, value }) => (
            <div key={key} className="min-h-124 border-t border-l border-grey-400 px-11 pt-18 pb-12">
              <dt className="t4 min-h-50 text-grey-100 d:min-h-40">{common(`metrics.${key}`)}</dt>
              <dd className="h7 wrap-anywhere">{value}</dd>
            </div>
          ))}
        </dl>
        <VisitsChart period={period} range={range} visits={visits} className="mt-62 d:mt-59" />
        <Button
          href={getAdminPath(ROUTE_PATH.adminReport, period)}
          className={cx('mt-56 w-full', 't:mt-55 t:w-278', 'd:mt-54')}
        >
          {t('report')}
        </Button>
      </div>
      <ULink href={ROUTE_PATH.masterSchedule} className="t2 mt-36 w-fit">
        {t('schedule')}
      </ULink>
    </PageSection>
  );
};
