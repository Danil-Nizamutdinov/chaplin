'use client';

import { useState, type FormEvent } from 'react';
import { useTranslations as useTranslation } from 'next-intl';
import cx from 'classix';
import * as v from 'valibot';
import { ROLE_HOME, ROUTE_PATH, withRedirect } from '@/app-layer/config/routes';
import { Role } from '@/entities/user';
import { IconsArray } from '@/shared/enums/icons';
import { Button, BUTTON_VARIANT } from '@/shared/ui/button';
import { Input } from '@/shared/ui/field';
import { Icon } from '@/shared/ui/icon';
import { ULink } from '@/shared/ui/link';
import { Notification, NOTIFICATION_VARIANT } from '@/shared/ui/notification';
import { submitAuth } from '../api/api';
import { AUTH_MODE, FORM_SPACING, type TAuthMode } from '../model/constants';
import { loginSchema, registrationSchema } from '../model/schema';

type TAuthFormProps = {
  mode?: TAuthMode;
  returnTo?: string;
  backHref?: string;
};

export const AuthForm = ({ mode = AUTH_MODE.login, returnTo, backHref = ROUTE_PATH.home }: TAuthFormProps) => {
  const t = useTranslation('auth');
  const header = useTranslation('header');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [pending, setPending] = useState(false);
  const registering = mode === AUTH_MODE.register;
  const team = mode === AUTH_MODE.team;
  const login = mode === AUTH_MODE.login;

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (pending) return;

    const form = event.currentTarget;
    const data = new FormData(form, (event.nativeEvent as SubmitEvent).submitter);
    const credentials = { email: data.get('email'), password: data.get('password') };
    const result = registering
      ? v.safeParse(registrationSchema, {
          ...credentials,
          name: data.get('name'),
          phone: data.get('phone'),
          consent: data.has('consent'),
        })
      : v.safeParse(loginSchema, { ...credentials, role: team ? data.get('role') : Role.client });

    if (!result.success) {
      const fields: Record<string, string> = {};
      for (const issue of result.issues) {
        const key = String(issue.path?.[0]?.key);
        fields[key] = t(`errors.${key}`);
      }
      setErrors(fields);
      const firstInvalid = form.elements.namedItem(Object.keys(fields)[0]);
      if (firstInvalid instanceof HTMLInputElement) firstInvalid.focus();
      return;
    }

    setErrors({});
    setPending(true);
    const error = await submitAuth(result.output).catch(() => 'request');
    if (error) {
      setErrors({ form: t(`errors.${error}`) });
      setPending(false);
      return;
    }

    const destination = 'role' in result.output
      ? returnTo ?? ROLE_HOME[result.output.role]
      : withRedirect(ROUTE_PATH.registerSuccess, returnTo);
    window.location.replace(destination);
  };

  return (
    <form method="post" noValidate onSubmit={onSubmit} aria-busy={pending}>
      <div className={cx('flex flex-col', FORM_SPACING[mode])}>
        {registering && (
          <>
            <Input
              name="name"
              label={t('name')}
              autoComplete="name"
              placeholder={t('namePlaceholder')}
              error={errors.name}
              required
            />
            <Input
              name="phone"
              type="tel"
              label={t('phone')}
              autoComplete="tel"
              placeholder={t('phonePlaceholder')}
              error={errors.phone}
              required
            />
          </>
        )}
        <Input
          name="email"
          type="email"
          label={t('email')}
          autoComplete={registering ? 'email' : 'username'}
          placeholder={t('emailPlaceholder')}
          error={errors.email}
          required
        />
        <Input
          name="password"
          type="password"
          label={t('password')}
          autoComplete={registering ? 'new-password' : 'current-password'}
          placeholder={t(registering ? 'newPasswordPlaceholder' : 'passwordPlaceholder')}
          error={errors.password}
          required
        />
      </div>
      {registering && (
        <div className="mt-24">
          <label className="t3 flex w-fit cursor-pointer items-center gap-11">
            <span className="relative flex size-22 shrink-0">
              <input
                type="checkbox"
                name="consent"
                required
                aria-invalid={Boolean(errors.consent)}
                aria-describedby={errors.consent ? 'consent-error' : undefined}
                className="peer size-full cursor-pointer appearance-none border border-grey-300 aria-invalid:border-red-100"
              />
              <Icon icon={IconsArray.check} aria-hidden className="pointer-events-none absolute size-22 text-beige-100 opacity-0 peer-checked:opacity-100" />
            </span>
            {t('consent')}
          </label>
          {errors.consent && <p role="alert" id="consent-error" className="t10 mt-12 text-red-100">{errors.consent}</p>}
        </div>
      )}
      {errors.form && (
        <Notification variant={NOTIFICATION_VARIANT.error} className="mt-20">
          {errors.form}
        </Notification>
      )}
      <div className={cx('flex flex-col gap-14', team ? 'mt-20' : 'mt-32')}>
        {team
          ? (
              <>
                <Button type="submit" name="role" value={Role.master} disabled={pending}>
                  {t('asMaster')}
                </Button>
                <Button type="submit" name="role" value={Role.admin} disabled={pending} variant={BUTTON_VARIANT.outline}>
                  {t('asAdmin')}
                </Button>
              </>
            )
          : (
              <>
                <Button type="submit" disabled={pending}>{header(registering ? 'register' : 'login')}</Button>
                <Button
                  href={withRedirect(registering ? ROUTE_PATH.login : ROUTE_PATH.register, returnTo)}
                  variant={BUTTON_VARIANT.outline}
                >
                  {registering ? t('existing') : header('register')}
                </Button>
              </>
            )}
      </div>
      {login && (
        <ULink href={backHref} className="t3 mx-auto mt-8 w-fit text-grey-100">
          {t('back')}
        </ULink>
      )}
    </form>
  );
};
