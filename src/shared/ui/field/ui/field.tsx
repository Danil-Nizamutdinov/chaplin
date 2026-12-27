import cx from 'classix';
import type { TFieldProps } from '../model/types';

type TFieldLayoutProps = TFieldProps & {
  id: string;
  disabled?: boolean;
};

export const Field: FCClass<TFieldLayoutProps> = ({
  className,
  label,
  children,
  disabled,
  error,
  id,
}) => (
  <div className={cx('min-w-0', className)}>
    <label
      htmlFor={id}
      className={cx(
        'relative flex min-h-74 flex-col justify-center gap-5 border px-15 py-10 transition-colors',
        disabled && 'cursor-not-allowed border-grey-400 bg-black-500 text-grey-100',
        !disabled && 'bg-black-300 text-white-200',
        !disabled && !error && 'border-grey-400 not-focus-within:hover:border-white-200 focus-within:border-beige-100',
        !disabled && error && 'border-red-100 focus-within:outline-1 focus-within:outline-red-100',
      )}
    >
      <span className={cx('t6', error && !disabled ? 'text-red-100' : 'text-grey-100')}>{label}</span>
      {children}
    </label>
    {error && (
      <span id={`${id}-error`} role="alert" className="mt-12 block text-sm/19 text-red-100">
        {error}
      </span>
    )}
  </div>
);
