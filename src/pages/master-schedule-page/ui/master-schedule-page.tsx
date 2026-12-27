import type { Metadata } from 'next';
import { getTranslations as getTranslation } from 'next-intl/server';
import { metaObject } from '@/app-layer/config/meta';
import { requireRole } from '@/app-layer/lib/access';
import { getMasterSchedule } from '@/entities/booking/server';
import { Role } from '@/entities/user';
import { Breadcrumbs } from '@/widgets/breadcrumbs';
import { MasterSchedule } from '@/widgets/master-schedule';

export const metadata: Metadata = {
  title: `Расписание — ${metaObject.title}`,
  robots: { index: false },
};

export default async function MasterSchedulePage() {
  const user = await requireRole([Role.master, Role.admin]);
  const [header, schedule] = await Promise.all([
    getTranslation('header'),
    user.role === Role.master && user.masterId ? getMasterSchedule(user.masterId) : undefined,
  ]);

  return (
    <main>
      <Breadcrumbs current={header('master')} />
      <MasterSchedule schedule={schedule} masterId={user.masterId} />
    </main>
  );
}
