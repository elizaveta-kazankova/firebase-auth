'use client';

import clsx from 'clsx';
import { forwardRef, InputHTMLAttributes, ReactNode } from 'react';
import { FormGroup, FormGroupProps } from '../form-group/component';

export interface TextInputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'className'> {
  label?: ReactNode;
  hasError?: boolean;
  className?: string;
  formGroupProps?: FormGroupProps;
}

export const TextInput = forwardRef<HTMLInputElement, TextInputProps>((props, ref) => {
  const { label, hasError, className, formGroupProps, id, ...restProps } = props;

  return (
    <FormGroup {...formGroupProps}>
      {label && (
        <label className='block pb-1 text-sm text-text-primary' htmlFor={id}>
          {label}
        </label>
      )}
      <input
        ref={ref}
        id={id}
        className={clsx('form-control', hasError && 'border-status-danger', className)}
        {...restProps}
      />
    </FormGroup>
  );
});

TextInput.displayName = 'TextInput';

export default TextInput;