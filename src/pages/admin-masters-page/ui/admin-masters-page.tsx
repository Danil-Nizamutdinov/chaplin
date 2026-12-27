import type { Metadata } from 'next';
import { getTranslations as getTranslation } from 'next-intl/server';
import { metaObject } from '@/app-layer/config/meta';
import { requireRole } from '@/app-layer/lib/access';
import { getMasters } from '@/entities/catalog';
import { Role } from '@/entities/user';
import { Breadcrumbs } from '@/widgets/breadcrumbs';
import { AdminMasters } from '@/widgets/admin-masters';

export const metadata: Metadata = {
  title: `Управление мастерами — ${metaObject.title}`,
  robots: { index: false },
};

export default async function AdminMastersPage() {
  await requireRole(Role.admin);
  const [masters, common, header] = await Promise.all([
    getMasters(),
    getTranslation('common'),
    getTranslation('header'),
  ]);

  return (
    <main>
      <Breadcrumbs current={common('masters')} items={[{ title: header('admin') }]} />
      <AdminMasters masters={masters} />
    </main>
  );
}
