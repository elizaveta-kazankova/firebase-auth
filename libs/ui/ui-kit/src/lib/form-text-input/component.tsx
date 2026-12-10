'use client';

import { ReactElement } from 'react';
import { FieldValues, useController } from 'react-hook-form';
import { FormControlProps } from '@app/utils/form';
import { TextInput, TextInputProps } from '../text-input/component';

export type FormTextInputProps<T extends FieldValues> = FormControlProps<T> & TextInputProps;

export function FormTextInput<T extends FieldValues>({
  name,
  control,
  id,
  ...restProps
}: FormTextInputProps<T>): ReactElement {
  const { field, fieldState } = useController({ control, name });

  return (
    <TextInput
      id={id ?? name}
      value={field.value ?? ''}
      onChange={field.onChange}
      onBlur={field.onBlur}
      hasError={!!fieldState.error}
      formGroupProps={{
        errorMessage: fieldState.error?.message,
        errorID: fieldState.error ? `${name}-error` : undefined,
      }}
      ref={field.ref}
      {...restProps}
    />
  );
}