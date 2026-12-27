import { useEffect, useState } from 'react';
import type { TAvailability } from '@/entities/booking';
import { fetchAvailability } from '../api/api';
import type { TBookingDraft } from './store';

type TResult = {
  key: string;
  availability?: TAvailability;
  error?: string;
};

export const useAvailability = ({ masterId, serviceIds, date }: TBookingDraft) => {
  const [result, setResult] = useState<TResult>();
  const [attempt, setAttempt] = useState(0);
  const key = JSON.stringify([masterId, serviceIds, date, attempt]);

  useEffect(() => {
    if (!masterId || !serviceIds.length) return;

    const controller = new AbortController();
    const { signal } = controller;

    fetchAvailability({ masterId, serviceIds, date }, signal)
      .then((data) => {
        if (!signal.aborted) setResult({ key, ...data });
      })
      .catch(() => {
        if (!signal.aborted) setResult({ key, error: 'request' });
      });

    return () => controller.abort();
  }, [key, masterId, serviceIds, date]);

  const current = result?.key === key ? result : undefined;
  return {
    availability: current?.availability,
    error: current?.error,
    loading: serviceIds.length > 0 && !current,
    retry: () => setAttempt(value => value + 1),
  };
};
