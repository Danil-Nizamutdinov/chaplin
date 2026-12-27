import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { getTranslations as getTranslation } from 'next-intl/server';
import { metaObject } from '@/app-layer/config/meta';
import { getMasterPath, ROUTE_PATH } from '@/app-layer/config/routes';
import { requireRole } from '@/app-layer/lib/access';
import { getReviewVisit } from '@/entities/review/server';
import { Role } from '@/entities/user';
import { Breadcrumbs } from '@/widgets/breadcrumbs';
import { ReviewSuccess } from '@/widgets/review';

export const metadata: Metadata = {
  title: `Отзыв отправлен — ${metaObject.title}`,
  robots: { index: false },
};

type TReviewSuccessPageProps = {
  searchParams: Promise<{ bookingId?: string | string[] }>;
};

export default async function ReviewSuccessPage({ searchParams }: TReviewSuccessPageProps) {
  const user = await requireRole(Role.client);
  const { bookingId } = await searchParams;
  if (typeof bookingId !== 'string' || bookingId.length > 80) redirect(ROUTE_PATH.accountHistory);

  const visit = await getReviewVisit(user.id, bookingId);
  if (!visit?.reviewed) redirect(ROUTE_PATH.accountHistory);

  const t = await getTranslation('review');
  const masterPath = visit.master.isActive ? getMasterPath(visit.master.id) : ROUTE_PATH.masters;

  return (
    <main>
      <Breadcrumbs current={t('success')} />
      <ReviewSuccess name={visit.master.name.split(' ')[0]} masterPath={masterPath} />
    </main>
  );
}
