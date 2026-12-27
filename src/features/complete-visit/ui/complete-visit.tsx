'use client';

import { useState, useTransition } from 'react';
import { useTranslations as useTranslation } from 'next-intl';
import { useRouter } from '@/shared/lib/i18n/navigation';
import { Button, BUTTON_SIZE, BUTTON_VARIANT } from '@/shared/ui/button';
import { completeVisit } from '../api/api';

type TCompleteVisitProps = {
  bookingId: string;
  time: string;
};

export const CompleteVisit = ({ bookingId, time }: TCompleteVisitProps) => {
  const t = useTranslation('master-schedule');
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [failed, setFailed] = useState(false);

  const handleClick = () => {
    setFailed(false);
    startTransition(async () => {
      const response = await completeVisit(bookingId).catch(() => null);
      if (response?.ok || response?.status === 409 || response?.status === 401 || response?.status === 403) {
        router.refresh();
        return;
      }
      setFailed(true);
    });
  };

  return (
    <div>
      <Button
        size={BUTTON_SIZE.compact}
        variant={BUTTON_VARIANT.outline}
        onClick={handleClick}
        disabled={pending}
        aria-label={t('completeAt', { time })}
      >
        {pending ? t('pending') : t('complete')}
      </Button>
      {failed && <p role="alert" className="t4 mt-8 max-w-180 text-red-100">{t('error')}</p>}
    </div>
  );
};
