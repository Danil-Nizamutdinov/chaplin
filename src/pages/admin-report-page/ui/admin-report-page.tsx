import type { Metadata } from 'next';
import { getTranslations as getTranslation } from 'next-intl/server';
import { metaObject } from '@/app-layer/config/meta';
import { requireRole } from '@/app-layer/lib/access';
import { getPeriod, getStatisticsPreview } from '@/entities/statistics';
import { Role } from '@/entities/user';
import { AdminReport } from '@/widgets/admin-report';
import { Breadcrumbs } from '@/widgets/breadcrumbs';

export const metadata: Metadata = {
  title: `Отчёт — ${metaObject.title}`,
  robots: { index: false },
};

type TAdminReportPageProps = {
  searchParams: Promise<{ period?: string | string[] }>;
};

export default async function AdminReportPage({ searchParams }: TAdminReportPageProps) {
  await requireRole(Role.admin);
  const t = await getTranslation('admin-report');
  const period = getPeriod((await searchParams).period);
  const statistics = getStatisticsPreview(period);

  return (
    <main>
      <Breadcrumbs current={t('title')} />
      <AdminReport statistics={statistics} />
    </main>
  );
}
