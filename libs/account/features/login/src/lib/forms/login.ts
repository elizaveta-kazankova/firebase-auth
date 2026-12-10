import * as Yup from 'yup';
import { BaseFormSchema, FormValues } from '@app/utils/form';

export class LoginFormSchema implements BaseFormSchema<LoginFormSchema> {
  public email: string;
  public password: string;
  public shouldRemember: boolean;

  public get formValues(): FormValues<LoginFormSchema> {
    return {
      email: this.email,
      password: this.password,
      shouldRemember: this.shouldRemember,
    };
  }

  constructor() {
    this.email = '';
    this.password = '';
    this.shouldRemember = false;
  }

  public static validationSchema(): Yup.ObjectSchema<FormValues<LoginFormSchema>> {
    return Yup.object().shape({
      email: Yup.string().required('Email is required').email('Email is invalid'),
      password: Yup.string().required('Password is required'),
      shouldRemember: Yup.boolean().required(),
    });
  }
}