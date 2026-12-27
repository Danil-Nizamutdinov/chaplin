import cx from 'classix';
import { getTranslations as getTranslation } from 'next-intl/server';
import type { TMasterDetails } from '@/entities/catalog';

type TMasterReviewsProps = {
  reviews: TMasterDetails['reviews'];
};

export const MasterReviews: FCClass<TMasterReviewsProps> = async ({ className, reviews }) => {
  const t = await getTranslation('master');
  const common = await getTranslation('common');

  return (
    <section
      className={cx(
        'mx-container mt-64 border-t border-grey-400 pt-51 pb-65',
        't:pt-48 t:pb-119',
        'd:mt-62 d:pt-39 d:pb-117',
        className,
      )}
    >
      <h2 className="h2">{common('reviews')}</h2>
      <div className="t2 mt-47 grid gap-32 t:mt-41 t:grid-cols-2 d:mt-32 d:grid-cols-3">
        {reviews.map(review => (
          <figure key={`${review.createdAt}-${review.author}`}>
            <figcaption className="text-beige-100 wrap-anywhere">
              {review.author}
              {review.rating && (
                <>
                  <span className="mx-12">/</span>
                  {t('rating', { rating: review.rating })}
                </>
              )}
            </figcaption>
            {review.text && (
              <blockquote className="mt-24 wrap-anywhere t:mt-21 d:mt-18">
                {common('quote', { text: review.text })}
              </blockquote>
            )}
          </figure>
        ))}
        {!reviews.length && <p>{t('noReviews')}</p>}
      </div>
      <p className="t2 mt-54 text-grey-100 d:mt-50">{t('reviewHint')}</p>
    </section>
  );
};
