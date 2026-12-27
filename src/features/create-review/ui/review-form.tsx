'use client';

import { useState, type FormEvent } from 'react';
import { useTranslations as useTranslation } from 'next-intl';
import * as v from 'valibot';
import { getReviewSuccessPath, ROUTE_PATH } from '@/app-layer/config/routes';
import { reviewSchema } from '@/entities/review';
import { Button, BUTTON_VARIANT } from '@/shared/ui/button';
import { Input, Select } from '@/shared/ui/field';
import { NOTIFICATION_VARIANT, Notification } from '@/shared/ui/notification';
import { submitReview } from '../api/api';

type TReviewFormProps = {
  bookingId: string;
};

export const ReviewForm = ({ bookingId }: TReviewFormProps) => {
  const t = useTranslation('review');
  const master = useTranslation('master');
  const [pending, setPending] = useState(false);
  const [error, setError] = useState('');

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (pending) return;

    const form = event.currentTarget;
    const fields = new FormData(form);
    const review = v.safeParse(reviewSchema, {
      bookingId,
      rating: Number(fields.get('rating')),
      text: fields.get('text'),
    });

    if (!review.success) {
      const field = review.issues[0].path?.[0]?.key === 'rating' ? 'rating' : 'text';
      setError(field);
      const input = form.elements.namedItem(field);
      if (input instanceof HTMLElement) input.focus();
      return;
    }

    setError('');
    setPending(true);
    const response = await submitReview(review.output).catch(() => null);
    if (response?.ok) {
      window.location.replace(getReviewSuccessPath(bookingId));
      return;
    }
    if (response?.status === 401 || response?.status === 403) {
      window.location.replace(ROUTE_PATH.accountHistory);
      return;
    }

    setPending(false);
    if (response?.status === 409) setError('duplicate');
    else if (response?.status === 404) setError('unavailable');
    else setError('request');
  };

  const blocked = error === 'duplicate' || error === 'unavailable';

  return (
    <form method="post" noValidate onSubmit={onSubmit} aria-busy={pending}>
      <Select
        name="rating"
        label={t('rating')}
        defaultValue="5"
        required
        error={error === 'rating' ? t('errors.rating') : undefined}
        onChange={() => error === 'rating' && setError('')}
      >
        {[5, 4, 3, 2, 1].map(rating => (
          <option value={rating} key={rating}>{master('rating', { rating })}</option>
        ))}
      </Select>
      <Input
        name="text"
        className="mt-20"
        label={t('text')}
        placeholder={t('placeholder')}
        required
        maxLength={1000}
        error={error === 'text' ? t('errors.text') : undefined}
        onChange={() => error === 'text' && setError('')}
      />
      {(blocked || error === 'request') && (
        <Notification variant={NOTIFICATION_VARIANT.error} className="mt-20">
          {t(`errors.${error}`)}
        </Notification>
      )}
      <Button type="submit" className="mt-20 w-full" disabled={pending || blocked}>
        {pending ? t('sending') : t('submit')}
      </Button>
      <Button href={ROUTE_PATH.accountHistory} variant={BUTTON_VARIANT.outline} className="mt-14 w-full">
        {t('back')}
      </Button>
    </form>
  );
};
