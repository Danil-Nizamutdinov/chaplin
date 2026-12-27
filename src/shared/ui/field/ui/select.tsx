'use client';

import type { ComponentPropsWithRef } from 'react';
import { useId } from 'react';
import cx from 'classix';
import { IconsArray } from '@/shared/enums/icons';
import { Icon } from '@/shared/ui/icon';
import { Field } from './field';
import type { TFieldProps } from '../model/types';

type TSelectProps = TFieldProps & Omit<ComponentPropsWithRef<'select'>, 'multiple' | 'size'>;

export const Select: FCClass<TSelectProps> = ({ className, label, error, id, disabled, children, ...props }) => {
  const generatedId = useId();
  const selectId = id ?? generatedId;

  return (
    <Field id={selectId} label={label} error={error} disabled={disabled} className={cx('', className)}>
      <select
        {...props}
        id={selectId}
        disabled={disabled}
        aria-invalid={error ? true : props['aria-invalid']}
        aria-describedby={cx(props['aria-describedby'], error && `${selectId}-error`) || undefined}
        className="w-full min-w-0 cursor-pointer appearance-none truncate bg-transparent pr-28 text-base/22 outline-none disabled:cursor-not-allowed scheme-dark"
      >
        {children}
      </select>
      <Icon
        icon={IconsArray.arrow}
        width={18}
        height={18}
        aria-hidden
        className={cx('pointer-events-none absolute right-14', disabled && 'text-grey-300')}
      />
    </Field>
  );
};
