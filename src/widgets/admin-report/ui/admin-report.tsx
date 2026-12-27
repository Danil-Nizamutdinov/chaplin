import cx from 'classix';
import { getTranslations as getTranslation } from 'next-intl/server';
import { getAdminPath, ROUTE_PATH } from '@/app-layer/config/routes';
import type { TStatistics } from '@/entities/statistics';
import { AuthPanel } from '@/shared/ui/auth-panel';
import { Button, BUTTON_VARIANT } from '@/shared/ui/button';

type TAdminReportProps = {
  statistics: Pick<TStatistics, 'period' | 'range' | 'metrics'>;
};

export const AdminReport: FCClass<TAdminReportProps> = async ({ className, statistics }) => {
  const t = await getTranslation('admin-report');
  const common = await getTranslation('common');
  const header = await getTranslation('header');
  const { period, range, metrics } = statistics;

  return (
    <AuthPanel title={t('title')} className={cx('pb-112', className)}>
      <p className="t20 pt-3 text-grey-100">{t('range', { range })}</p>
      <dl className="t18 mt-42 t:mt-39">
        {metrics.map(({ key, value }) => (
          <div
            key={key}
            className="flex min-h-62 items-center justify-between gap-12 border-t border-grey-400"
          >
            <dt className="text-grey-100">{common(`metrics.${key}`)}</dt>
            <dd className="text-right wrap-anywhere">{value}</dd>
          </div>
        ))}
      </dl>
      <div className="mt-20 flex flex-col gap-14">
        <Button href={getAdminPath(ROUTE_PATH.adminStatistics, period)}>{t('statistics')}</Button>
        <Button href={ROUTE_PATH.masterSchedule} variant={BUTTON_VARIANT.outline}>{header('master')}</Button>
      </div>
    </AuthPanel>
  );
};
