'use client';

import clsx from 'clsx';
import { ComponentProps, ReactElement } from 'react';

export interface ButtonProps extends ComponentProps<'button'> {
  variant?: 'solid' | 'bordered';
  fullWidth?: boolean;
  isLoading?: boolean;
  isDisabled?: boolean;
}

export function Button({
  variant = 'solid',
  fullWidth,
  isLoading,
  isDisabled,
  className,
  children,
  disabled,
  ...restProps
}: ButtonProps): ReactElement {
  return (
    <button
      type='button'
      className={clsx(
        'relative inline-flex h-10 items-center justify-center rounded-lg px-5 text-base font-bold transition-colors',
        variant === 'solid'
          ? 'bg-brand-primary text-white hover:bg-brand-primary-hover'
          : 'border border-brand-primary text-brand-primary hover:bg-background-primary',
        fullWidth && 'w-full',
        (isDisabled || isLoading) && 'cursor-not-allowed opacity-50',
        className,
      )}
      disabled={disabled || isDisabled || isLoading}
      {...restProps}>
      {isLoading ? (
        <span className='inline-block h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent' />
      ) : (
        children
      )}
    </button>
  );
}

export default Button;