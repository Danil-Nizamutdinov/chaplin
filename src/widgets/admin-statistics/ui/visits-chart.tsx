import cx from 'classix';
import { useTranslations as useTranslation } from 'next-intl';
import type { TStatistics } from '@/entities/statistics';

type TVisitsChartProps = Pick<TStatistics, 'period' | 'visits'>;

export const VisitsChart: FCClass<TVisitsChartProps> = ({ className, period, visits }) => {
  const t = useTranslation('admin-statistics');
  const common = useTranslation('common');
  const peak = Math.max(1, ...visits.map(({ count }) => count));

  return (
    <section className={cx('', className)}>
      <h2 className="h4">{t(`chart.${period}`)}</h2>
      <p className="t2 mt-20 text-grey-100 t:mt-19 d:mt-16">{t(`range.${period}`)}</p>
      {visits.length
        ? (
            <ul className={cx('t4 mt-62 flex text-center', 't:mt-61', 'd:mt-59')}>
              {visits.map(({ day, count }) => (
                <li key={day} className="flex-1">
                  <div className="flex h-209 items-end justify-center border-b border-grey-400">
                    <div
                      className={cx('relative w-29/50', count === peak ? 'bg-beige-100' : 'bg-grey-200')}
                      style={{ height: `${count / peak * 100}%` }}
                    >
                      <span className="absolute inset-x-0 bottom-full mb-12 t:mb-11 d:mb-10">{count}</span>
                    </div>
                  </div>
                  <span className="mt-22 block text-grey-100">{t(`days.${day}`)}</span>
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
