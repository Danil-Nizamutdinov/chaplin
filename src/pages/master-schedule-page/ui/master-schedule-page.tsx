import type { Metadata } from 'next';
import { getTranslations as getTranslation } from 'next-intl/server';
import { metaObject } from '@/app-layer/config/meta';
import { requireRole } from '@/app-layer/lib/access';
import { Role } from '@/entities/user';
import { Breadcrumbs } from '@/widgets/breadcrumbs';
import { MasterSchedule } from '@/widgets/master-schedule';

export const metadata: Metadata = {
  title: `Расписание — ${metaObject.title}`,
  robots: { index: false },
};

export default async function MasterSchedulePage() {
  const user = await requireRole([Role.master, Role.admin]);
  const header = await getTranslation('header');

  return (
    <main>
      <Breadcrumbs current={header('master')} />
      <MasterSchedule user={user} />
    </main>
  );
}
