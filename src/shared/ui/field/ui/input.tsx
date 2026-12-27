'use client';

import type { ComponentPropsWithRef } from 'react';
import { useId } from 'react';
import cx from 'classix';
import { Field } from './field';
import type { TFieldProps } from '../model/types';

type TInputProps = TFieldProps & Omit<ComponentPropsWithRef<'input'>, 'children'>;

export const Input: FCClass<TInputProps> = ({ className, label, error, id, disabled, ...props }) => {
  const generatedId = useId();
  const inputId = id ?? generatedId;

  return (
    <Field id={inputId} label={label} error={error} disabled={disabled} className={cx('', className)}>
      <input
        {...props}
        id={inputId}
        disabled={disabled}
        aria-invalid={error ? true : props['aria-invalid']}
        aria-describedby={cx(props['aria-describedby'], error && `${inputId}-error`) || undefined}
        className="w-full min-w-0 bg-transparent text-base/22 outline-none placeholder:text-grey-100 disabled:cursor-not-allowed"
      />
    </Field>
  );
};
