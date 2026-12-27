import cx from 'classix';
import { getTranslations as getTranslation } from 'next-intl/server';
import { getMasterPath } from '@/app-layer/config/routes';
import type { TUser } from '@/entities/user';
import { ULink } from '@/shared/ui/link';
import { PageSection } from '@/shared/ui/page-section';

type TMasterScheduleProps = {
  user: Pick<TUser, 'name' | 'masterId'>;
};

export const MasterSchedule: FCClass<TMasterScheduleProps> = async ({ className, user }) => {
  const header = await getTranslation('header');
  const t = await getTranslation('master-schedule');

  return (
    <PageSection title={header('master')} className={cx('pb-64', className)}>
      <p className="t2 mt-14 text-grey-100 d:mt-16">{user.name}</p>
      {user.masterId && (
        <ULink href={getMasterPath(user.masterId)} className="t2 mt-32 w-fit">
          {t('profile')}
        </ULink>
      )}
    </PageSection>
  );
};
