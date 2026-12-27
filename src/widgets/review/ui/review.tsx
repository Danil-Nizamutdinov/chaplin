import cx from 'classix';
import { getTranslations as getTranslation } from 'next-intl/server';
import { ReviewForm } from '@/features/create-review';
import { AuthPanel } from '@/shared/ui/auth-panel';

type TReviewProps = {
  bookingId: string;
  master: string;
  date: string;
};

export const Review: FCClass<TReviewProps> = async ({ className, bookingId, master, date }) => {
  const t = await getTranslation('review');

  return (
    <AuthPanel title={t('title')} className={cx('pb-112', className)}>
      <p className="t20 mt-3 mb-42 text-grey-100 wrap-anywhere t:mb-39">
        {master}
        <span className="mx-12">/</span>
        {date}
      </p>
      <ReviewForm bookingId={bookingId} />
    </AuthPanel>
  );
};
