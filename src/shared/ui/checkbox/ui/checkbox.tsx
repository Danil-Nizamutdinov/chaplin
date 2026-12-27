'use client';

import { useId, type ComponentPropsWithoutRef } from 'react';
import cx from 'classix';
import { IconsArray } from '@/shared/enums/icons';
import { Icon } from '@/shared/ui/icon';

type TCheckboxProps = Omit<ComponentPropsWithoutRef<'input'>, 'type' | 'children'> & {
  error?: string;
};

export const Checkbox: FCClass<TCheckboxProps> = ({ className, children, error, ...props }) => {
  const errorId = useId();

  return (
    <div className={cx('', className)}>
      <label className="t3 flex w-fit cursor-pointer items-center gap-11">
        <span className="relative flex size-22 shrink-0">
          <input
            {...props}
            type="checkbox"
            aria-invalid={Boolean(error)}
            aria-describedby={error ? errorId : undefined}
            className="peer size-full cursor-pointer appearance-none border border-grey-300 aria-invalid:border-red-100"
          />
          <Icon icon={IconsArray.check} aria-hidden className="pointer-events-none absolute size-22 text-beige-100 opacity-0 peer-checked:opacity-100" />
        </span>
        {children}
      </label>
      {error && <p role="alert" id={errorId} className="t10 mt-12 text-red-100">{error}</p>}
    </div>
  );
};
