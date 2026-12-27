import cx from 'classix';
import { getTranslations as getTranslation } from 'next-intl/server';
import { getReviewPath, ROUTE_PATH } from '@/app-layer/config/routes';
import { BookingSummary, type TClientVisits } from '@/entities/booking';
import type { TUser } from '@/entities/user';
import { Button } from '@/shared/ui/button';
import { PageSection } from '@/shared/ui/page-section';
import { AccountBalance } from './account-balance';
import { AccountTabs } from './account-tabs';

type TAccountProps = {
  user: Pick<TUser, 'name' | 'phone'>;
  records: TClientVisits;
  history: boolean;
};

export const Account: FCClass<TAccountProps> = async ({ className, user, records, history }) => {
  const t = await getTranslation('account');
  const header = await getTranslation('header');
  const common = await getTranslation('common');
  const { visits, balance } = records;
  const empty = visits.length === 0;
  const phone = user.phone?.replace(/^\+7(\d{3})(\d{3})(\d{2})(\d{2})$/, '+7 $1 $2-$3-$4');

  return (
    <PageSection
      title={header('account')}
      className={cx(empty ? 'pb-63 t:pb-64 d:pb-65' : 'pb-84 t:pb-120 d:pb-132', className)}
    >
      <p className="t2 mt-12 text-grey-100 wrap-anywhere t:mt-13 d:mt-16">
        {user.name}
        {phone && (
          <>
            <span className="mx-12">/</span>
            <span className="whitespace-nowrap">{phone}</span>
          </>
        )}
      </p>
      <AccountTabs history={history} className="mt-43">
        <div className={cx('flex flex-col gap-y-80', 't:gap-y-90', 'd:flex-row d:justify-between')}>
          <div className="grid min-w-0 content-start gap-32 d:w-27/50">
            {empty && (
              <div>
                <div className="min-h-146 bg-black-500 px-16 py-25 t:px-24">
                  <h2 className="h4 min-h-24">{t(history ? 'emptyHistory' : 'empty')}</h2>
                  <p className="t2 mt-19 max-w-220 text-grey-100 t:max-w-none">
                    {t(history ? 'historyHint' : 'emptyHint')}
                  </p>
                </div>
                <Button href={ROUTE_PATH.booking} className="mt-18 w-full">{common('book')}</Button>
              </div>
            )}
            {visits.map(visit => (
              <div key={visit.id} className="min-w-0">
                <BookingSummary
                  details={visit.details}
                  startsAt={visit.startsAt}
                  title={history ? t(visit.completed ? 'completed' : 'unfinished') : undefined}
                  bonusPoints={visit.bonusPoints}
                />
                {visit.completed && !visit.reviewed && (
                  <Button href={getReviewPath(visit.id)} className="mt-18 w-full">{t('review')}</Button>
                )}
              </div>
            ))}
          </div>
          <AccountBalance balance={balance} className="d:w-7/18" />
        </div>
      </AccountTabs>
    </PageSection>
  );
};
