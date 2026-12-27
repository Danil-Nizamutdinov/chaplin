import cx from 'classix';
import { getTranslations as getTranslation } from 'next-intl/server';
import { getMasterPath } from '@/app-layer/config/routes';
import type { TMasterSchedule } from '@/entities/booking';
import { CompleteVisit } from '@/features/complete-visit';
import { LINK_SIZE, ULink } from '@/shared/ui/link';
import { PageSection } from '@/shared/ui/page-section';

type TMasterScheduleProps = {
  schedule?: TMasterSchedule;
  masterId?: string;
};

type TVisit = Omit<TMasterSchedule['visits'][number], 'id'> & { id?: string };

export const MasterSchedule: FCClass<TMasterScheduleProps> = async ({ className, schedule, masterId }) => {
  const header = await getTranslation('header');
  const t = await getTranslation('master-schedule');
  const visits: TVisit[] = schedule?.visits ?? t.raw('preview.visits');

  return (
    <PageSection title={header('master')} className={cx('pb-53', 't:pb-87', className)}>
      <div className="t2 mt-12 flex flex-wrap items-center text-grey-100 t:mt-13 d:mt-16">
        {masterId && schedule
          ? (
              <ULink href={getMasterPath(masterId)} size={LINK_SIZE.auto} className="wrap-anywhere">
                {schedule.master}
              </ULink>
            )
          : t('preview.master')}
        <span className="mx-12">/</span>
        <span>{schedule?.date ?? t('preview.date')}</span>
      </div>
      {visits.length === 0 && <p className="t2 mt-43 border-t border-grey-400 pt-18 text-grey-100">{t('empty')}</p>}
      {visits.length > 0 && (
        <ul className="mt-43 border-b border-grey-400">
          {visits.map(({ id, time, client, service, status }) => (
            <li
              key={id ?? time}
              className={cx(
                'flex min-h-124 border-t border-grey-400 pt-18 pb-12',
                't:min-h-98',
                'd:pt-17',
              )}
            >
              <time className="h8 w-84 shrink-0 pt-4 t:w-2/9 d:pt-0">{time}</time>
              <div className={cx('t2 flex min-w-0 flex-1 flex-col gap-13', 't:flex-row t:justify-between')}>
                <div className="min-w-0 wrap-anywhere">
                  <p>{client}</p>
                  <p className="t4 mt-9 text-grey-100 t:mt-7 d:mt-6">{service}</p>
                </div>
                <div className={cx('flex flex-col gap-12', 't:shrink-0 t:flex-row t:gap-24', 'd:gap-36')}>
                  <p className="text-grey-100 t:pt-12">{t(status)}</p>
                  {schedule && id && status === 'confirmed' && <CompleteVisit bookingId={id} time={time} />}
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </PageSection>
  );
};
