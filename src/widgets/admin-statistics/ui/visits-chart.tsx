import cx from 'classix';
import { useTranslations as useTranslation } from 'next-intl';
import { PERIOD, type TStatistics } from '@/entities/statistics';

type TVisitsChartProps = Pick<TStatistics, 'period' | 'range' | 'visits'>;

export const VisitsChart: FCClass<TVisitsChartProps> = ({ className, period, range, visits }) => {
  const t = useTranslation('admin-statistics');
  const common = useTranslation('common');
  const peak = Math.max(1, ...visits.map(({ count }) => count));

  return (
    <section className={cx('', className)}>
      <h2 className="h4">{t(`chart.${period}`)}</h2>
      <p className="t2 mt-20 text-grey-100 t:mt-19 d:mt-16">{range[0].toUpperCase() + range.slice(1)}</p>
      {visits.length
        ? (
            <ul className={cx('t4 flex overflow-x-auto pt-62 text-center', 't:pt-61', 'd:pt-59')}>
              {visits.map(({ label, count }) => (
                <li key={label} className="flex-1">
                  <div className="flex h-209 flex-col items-center justify-end border-b border-grey-400">
                    <span className="mb-12 px-2 t:mb-11 d:mb-10">{count}</span>
                    <div
                      className={cx('w-29/50 shrink-0', count === peak ? 'bg-beige-100' : 'bg-grey-200')}
                      style={{ height: `${count / peak * 100}%` }}
                    />
                  </div>
                  <span className="mt-22 block text-grey-100">
                    {period === PERIOD.month ? label : t(`labels.${label}`)}
                  </span>
                </li>
              ))}
            </ul>
          )
        : (
            <p className="t2 mt-62 grid min-h-250 place-items-center text-center text-grey-100">
              {common('noPeriodData')}
            </p>
          )}
    </section>
  );
};
