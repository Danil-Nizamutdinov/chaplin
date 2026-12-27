import cx from 'classix';
import { useTranslations as useTranslation } from 'next-intl';
import { ROUTE_PATH } from '@/app-layer/config/routes';
import type { TAvailability } from '@/entities/booking';
import { IconsArray } from '@/shared/enums/icons';
import { addDays, formatDay, formatMonth, formatTime } from '@/shared/lib/date';
import { Button, BUTTON_SIZE, BUTTON_VARIANT } from '@/shared/ui/button';
import { Icon } from '@/shared/ui/icon';
import { ULink } from '@/shared/ui/link';

type TBookingCalendarProps = {
  today: string;
  date: string;
  time?: string;
  availability?: TAvailability;
  loading: boolean;
  error?: string;
  retry: () => void;
  setDate: (date: string) => void;
  setTime: (time: string) => void;
};

const daysPerPage = 5;

export const BookingCalendar: FCClass<TBookingCalendarProps> = ({
  className,
  today,
  date,
  time,
  availability,
  loading,
  error,
  retry,
  setDate,
  setTime,
}) => {
  const t = useTranslation('booking');
  const header = useTranslation('header');
  const offset = (Date.parse(date) - Date.parse(today)) / 86_400_000;
  const first = addDays(date, -(offset % daysPerPage));
  const days = Array.from({ length: daysPerPage }, (_, index) => addDays(first, index));
  const details = availability?.details;

  return (
    <section className={cx('', className)}>
      <div className="flex items-center justify-between">
        <h2 className="h4" aria-live="polite">{formatMonth(date)}</h2>
        <div className="-mr-10 flex">
          <button
            type="button"
            aria-label={t('prev')}
            className="grid size-44 cursor-pointer place-items-center hover:text-beige-100 disabled:cursor-default disabled:text-grey-300"
            onClick={() => setDate(addDays(first, -daysPerPage))}
            disabled={first === today}
          >
            <Icon icon={IconsArray.arrow} className="rotate-90" aria-hidden />
          </button>
          <button
            type="button"
            aria-label={t('next')}
            className="grid size-44 cursor-pointer place-items-center hover:text-beige-100"
            onClick={() => setDate(addDays(first, daysPerPage))}
          >
            <Icon icon={IconsArray.arrow} className="-rotate-90" aria-hidden />
          </button>
        </div>
      </div>
      <div className="mt-18 grid grid-cols-5 gap-6">
        {days.map(value => (
          <Button
            key={value}
            size={BUTTON_SIZE.compact}
            variant={date === value ? BUTTON_VARIANT.primary : BUTTON_VARIANT.outline}
            aria-pressed={date === value}
            aria-label={`${formatDay(value)} · ${formatMonth(value)}`}
            className="min-w-0 whitespace-nowrap"
            onClick={() => setDate(value)}
          >
            {formatDay(value)}
          </Button>
        ))}
      </div>
      <h2 className="h4 mt-47 d:mt-44">{t('time')}</h2>
      <div className="t19 mt-16 text-grey-100 t:mt-14 d:mt-11" aria-live="polite" aria-busy={loading}>
        {loading && <p>{t('loading')}</p>}
        {error && (
          <>
            <p role="alert">{t(`errors.${error}`)}</p>
            {error === 'auth'
              ? <ULink href={ROUTE_PATH.login} className="text-beige-100">{header('login')}</ULink>
              : <Button onClick={retry} size={BUTTON_SIZE.compact} className="mt-12">{t('retry')}</Button>}
          </>
        )}
        {!loading && !error && !details && <p>{t('select')}</p>}
        {details && (
          <p>
            {t(details.items.length === 2 ? 'durationTwo' : 'duration', { minutes: details.durationMinutes })}
          </p>
        )}
        {availability && !availability.slots.length && <p className="mt-16">{t('empty')}</p>}
      </div>
      {availability && availability.slots.length > 0 && (
        <div className="mt-26 grid grid-cols-3 gap-8 t:grid-cols-6 d:mt-25">
          {availability.slots.map(slot => (
            <Button
              key={slot}
              size={BUTTON_SIZE.compact}
              variant={time === slot ? BUTTON_VARIANT.primary : BUTTON_VARIANT.outline}
              aria-pressed={time === slot}
              onClick={() => setTime(slot)}
            >
              {formatTime(slot)}
            </Button>
          ))}
        </div>
      )}
    </section>
  );
};
