import type { Metadata } from 'next';
import { getTranslations as getTranslation } from 'next-intl/server';
import { metaObject } from '@/app-layer/config/meta';
import { requireRole } from '@/app-layer/lib/access';
import { getPeriod } from '@/entities/statistics';
import { getStatistics } from '@/entities/statistics/server';
import { Role } from '@/entities/user';
import { AdminStatistics } from '@/widgets/admin-statistics';
import { Breadcrumbs } from '@/widgets/breadcrumbs';

export const metadata: Metadata = {
  title: `Статистика — ${metaObject.title}`,
  robots: { index: false },
};

type TAdminStatisticsPageProps = {
  searchParams: Promise<{ period?: string | string[] }>;
};

export default async function AdminStatisticsPage({ searchParams }: TAdminStatisticsPageProps) {
  await requireRole(Role.admin);
  const period = getPeriod((await searchParams).period);
  const [t, statistics] = await Promise.all([getTranslation('header'), getStatistics(period)]);

  return (
    <main>
      <Breadcrumbs current={t('admin')} />
      <AdminStatistics statistics={statistics} />
    </main>
  );
}
