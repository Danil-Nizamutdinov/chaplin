'use client';

import type { KeyboardEvent } from 'react';
import cx from 'classix';
import { Button, BUTTON_SIZE, BUTTON_VARIANT } from '@/shared/ui/button';
import type { TTab } from '../model/schema';

type TTabsProps = {
  label: string;
  items: readonly TTab[];
  value: string;
  onChange: (value: string) => void;
};

const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
  const { key, currentTarget, target } = event;
  if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(key) || !(target instanceof HTMLButtonElement)) {
    return;
  }

  const tabs = Array.from(currentTarget.querySelectorAll<HTMLButtonElement>('[role="tab"]:enabled'));
  const current = tabs.indexOf(target);
  if (current < 0) {
    return;
  }

  event.preventDefault();
  const next = {
    ArrowLeft: (current + tabs.length - 1) % tabs.length,
    ArrowRight: (current + 1) % tabs.length,
    Home: 0,
    End: tabs.length - 1,
  }[key];

  if (next !== undefined) {
    tabs[next].focus();
    tabs[next].click();
  }
};

export const Tabs: FCClass<TTabsProps> = ({ className, label, items, value, onChange }) => {
  const active = items.find(item => !item.disabled && item.value === value)
    ?? items.find(item => !item.disabled);

  return (
    <div
      role="tablist"
      aria-label={label}
      className={cx('flex flex-wrap gap-8', className)}
      onKeyDown={handleKeyDown}
    >
      {items.map((item) => {
        const selected = item === active;
        const variant = selected ? BUTTON_VARIANT.primary : BUTTON_VARIANT.outline;

        return (
          <Button
            key={item.value}
            role="tab"
            aria-selected={selected}
            aria-controls={item.panelId}
            tabIndex={selected ? 0 : -1}
            disabled={item.disabled}
            size={BUTTON_SIZE.compact}
            variant={item.error ? BUTTON_VARIANT.error : variant}
            onClick={() => onChange(item.value)}
          >
            {item.label}
          </Button>
        );
      })}
    </div>
  );
};
