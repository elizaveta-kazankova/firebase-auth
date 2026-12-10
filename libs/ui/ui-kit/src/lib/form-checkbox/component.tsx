'use client';

import { InputHTMLAttributes, ReactElement, ReactNode } from 'react';
import { FieldValues, useController } from 'react-hook-form';
import { FormControlProps } from '@app/utils/form';

export type FormCheckboxProps<T extends FieldValues> = FormControlProps<T> &
  Omit<InputHTMLAttributes<HTMLInputElement>, 'name' | 'onChange' | 'type'> & {
    children?: ReactNode;
  };

export function FormCheckbox<T extends FieldValues>({
  name,
  control,
  children,
  id,
  ...restProps
}: FormCheckboxProps<T>): ReactElement {
  const { field } = useController({ control, name });

  return (
    <label className='inline-flex items-center gap-2 text-sm text-text-primary' htmlFor={id ?? name}>
      <input
        id={id ?? name}
        type='checkbox'
        checked={!!field.value}
        onChange={(event) => field.onChange(event.target.checked)}
        onBlur={field.onBlur}
        ref={field.ref}
        className='h-4 w-4 accent-brand-primary'
        {...restProps}
      />
      {children}
    </label>
  );
}