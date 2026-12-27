import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { getTranslations as getTranslation } from 'next-intl/server';
import { metaObject } from '@/app-layer/config/meta';
import { getReviewSuccessPath, ROUTE_PATH } from '@/app-layer/config/routes';
import { requireRole } from '@/app-layer/lib/access';
import { getReviewVisit } from '@/entities/review/server';
import { Role } from '@/entities/user';
import { Breadcrumbs } from '@/widgets/breadcrumbs';
import { Review } from '@/widgets/review';

export const metadata: Metadata = {
  title: `Отзыв — ${metaObject.title}`,
  robots: { index: false },
};

type TReviewPageProps = {
  searchParams: Promise<{ bookingId?: string | string[] }>;
};

export default async function ReviewPage({ searchParams }: TReviewPageProps) {
  const user = await requireRole(Role.client);
  const { bookingId } = await searchParams;
  if (typeof bookingId !== 'string' || bookingId.length > 80) redirect(ROUTE_PATH.accountHistory);

  const visit = await getReviewVisit(user.id, bookingId);
  if (!visit) redirect(ROUTE_PATH.accountHistory);
  if (visit.reviewed) redirect(getReviewSuccessPath(visit.id));

  const t = await getTranslation('review');

  return (
    <main>
      <Breadcrumbs current={t('title')} />
      <Review bookingId={visit.id} master={visit.master.name} date={visit.date} />
    </main>
  );
}
