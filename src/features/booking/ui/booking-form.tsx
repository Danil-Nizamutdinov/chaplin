'use client';

import { useState, type FormEvent } from 'react';
import { useTranslations as useTranslation } from 'next-intl';
import * as v from 'valibot';
import { getBookingPath, getBookingSuccessPath, ROUTE_PATH } from '@/app-layer/config/routes';
import { bookingContactsSchema } from '@/entities/booking';
import type { TUser } from '@/entities/user';
import { Button } from '@/shared/ui/button';
import { Checkbox } from '@/shared/ui/checkbox';
import { Input } from '@/shared/ui/field';
import { ULink } from '@/shared/ui/link';
import { NOTIFICATION_VARIANT, Notification } from '@/shared/ui/notification';
import { submitBooking } from '../api/api';
import { useBookingStore, type TConfirmation } from '../model/store';

type TBookingFormProps = {
  user: Pick<TUser, 'name' | 'phone' | 'email'>;
  booking: TConfirmation;
};

export const BookingForm = ({ user, booking }: TBookingFormProps) => {
  const t = useTranslation('booking');
  const auth = useTranslation('auth');
  const header = useTranslation('header');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [pending, setPending] = useState(false);
  const { masterId, serviceIds, date, startsAt, details, bonusPoints, source } = booking;

  const onChange = ({ target }: FormEvent<HTMLFormElement>) => {
    if (!(target instanceof HTMLInputElement) || !errors[target.name]) return;
    const next = { ...errors };
    delete next[target.name];
    setErrors(next);
  };

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (pending) return;

    const form = event.currentTarget;
    const data = new FormData(form);
    const contacts = v.safeParse(bookingContactsSchema, {
      name: data.get('name'),
      phone: data.get('phone'),
      email: data.get('email'),
      comment: data.get('comment'),
      consent: data.has('consent'),
    });

    if (!contacts.success) {
      const fields: Record<string, string> = {};
      for (const issue of contacts.issues) {
        const key = String(issue.path?.[0]?.key);
        fields[key] = key === 'consent' || key === 'comment' ? t(`errors.${key}`) : auth(`errors.${key}`);
      }
      setErrors(fields);
      const invalid = form.elements.namedItem(Object.keys(fields)[0]);
      if (invalid instanceof HTMLInputElement) invalid.focus();
      return;
    }

    setErrors({});
    setPending(true);
    const result = await submitBooking({
      ...contacts.output,
      masterId,
      serviceIds,
      date,
      startsAt,
      totalPrice: details.totalPrice,
      durationMinutes: details.durationMinutes,
    }).catch(() => ({ error: 'request' }));

    if ('id' in result && result.id) {
      useBookingStore.getState().clear();
      window.location.replace(getBookingSuccessPath(result.id));
      return;
    }

    setErrors({ form: result.error ?? 'request' });
    setPending(false);
  };

  return (
    <form method="post" noValidate onChange={onChange} onSubmit={onSubmit} aria-busy={pending}>
      <p className="t2 flex min-h-54 justify-between gap-8 border-b border-grey-400 pt-3 t:min-h-46">
        <span className="t:hidden">{t('bonusShort')}</span>
        <span className="hidden t:inline">{t('bonus')}</span>
        <span className="text-beige-100">{t('points', { count: bonusPoints })}</span>
      </p>
      <div className="mt-24 grid gap-24">
        <Input name="name" label={auth('name')} defaultValue={user.name} autoComplete="name" error={errors.name} required />
        <Input
          type="tel"
          name="phone"
          label={auth('phone')}
          defaultValue={user.phone ?? ''}
          autoComplete="tel"
          error={errors.phone}
          required
        />
        <Input
          type="email"
          name="email"
          label={auth('email')}
          defaultValue={user.email}
          autoComplete="email"
          error={errors.email}
          required
        />
        <Input name="comment" label={t('comment')} maxLength={500} error={errors.comment} />
        <Checkbox name="consent" required error={errors.consent}>{auth('consent')}</Checkbox>
      </div>
      {errors.form && (
        <Notification variant={NOTIFICATION_VARIANT.error} className="mt-20">
          {t(`errors.${errors.form}`)}
        </Notification>
      )}
      <Button
        className="mt-32 w-full"
        type="submit"
        disabled={pending || errors.form === 'conflict' || errors.form === 'auth'}
      >
        {pending ? t('submitting') : t('confirm')}
      </Button>
      <ULink
        href={errors.form === 'auth' ? ROUTE_PATH.login : getBookingPath(source)}
        className="t9 mx-auto mt-15 w-fit text-grey-100"
      >
        {errors.form === 'auth' ? header('login') : t('changeTime')}
      </ULink>
    </form>
  );
};
