import cx from 'classix';
import { getTranslations as getTranslation } from 'next-intl/server';
import { PageSection } from '@/shared/ui/page-section';

type TVisit = {
  time: string;
  client: string;
  service: string;
  status: 'confirmed' | 'completed';
};

export const SchedulePreview: FCClass = async ({ className }) => {
  const header = await getTranslation('header');
  const t = await getTranslation('master-schedule');
  const visits: TVisit[] = t.raw('preview.visits');

  return (
    <PageSection title={header('master')} className={cx('pb-53', 't:pb-87', className)}>
      <p className="t2 mt-12 text-grey-100 t:mt-13 d:mt-16">
        {t('preview.master')}
        <span className="mx-12">/</span>
        {t('preview.date')}
      </p>
      <ul className="mt-43 border-b border-grey-400">
        {visits.map(({ time, client, service, status }) => (
          <li
            key={time}
            className={cx(
              'flex min-h-124 border-t border-grey-400 pt-18 pb-12',
              't:min-h-98',
              'd:pt-17',
            )}
          >
            <time className="h8 w-84 shrink-0 pt-4 t:w-2/9 d:pt-0">{time}</time>
            <div className="t2 flex flex-1 flex-col gap-13 t:flex-row t:justify-between">
              <div>
                <p>{client}</p>
                <p className="t4 mt-9 text-grey-100 t:mt-7 d:mt-6">{service}</p>
              </div>
              <p className="text-grey-100 t:pt-12">{t(status)}</p>
            </div>
          </li>
        ))}
      </ul>
    </PageSection>
  );
};
