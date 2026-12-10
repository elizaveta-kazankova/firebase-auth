'use client';

import { yupResolver } from '@hookform/resolvers/yup';
import { ReactElement } from 'react';
import { useForm } from 'react-hook-form';
import {
  getErrorCode,
  SocialProviderName,
  useEmailLogin,
  useGoogleLogin,
  useMicrosoftLogin,
} from '@app/data-access/auth';
import {
  Button,
  DividerWithText,
  FormCheckbox,
  FormMessage,
  FormTextInput,
  Heading,
} from '@app/ui/ui-kit';
import { FormValues } from '@app/utils/form';
import { SocialButton } from './components';
import { LoginFormSchema } from './forms';

interface LoginProps {
  onSuccess: () => void;
}

export function Login({ onSuccess }: LoginProps): ReactElement {
  const formSchema = new LoginFormSchema();
  const form = useForm({
    defaultValues: formSchema.formValues,
    resolver: yupResolver(LoginFormSchema.validationSchema()),
  });

  const { loginByEmail, isLoading: isLoggingInByEmailPassword, error: emailPasswordError } = useEmailLogin(onSuccess);
  const { loginByGoogle, isLoading: isLoggingInByGoogle, error: googleError } = useGoogleLogin(onSuccess);
  const { loginByMicrosoft, isLoading: isLoggingInByMicrosoft, error: microsoftError } = useMicrosoftLogin(onSuccess);

  const submit = (values: FormValues<LoginFormSchema>): void => {
    void loginByEmail(values.email, values.password, values.shouldRemember);
  };

  const emailErrorCode = getErrorCode(emailPasswordError);
  const emailErrorMessage =
    emailErrorCode === 'auth/invalid-credential'
      ? 'Email or password is incorrect'
      : 'Something went wrong, please try again later';

  return (
    <div className='flex min-h-screen w-full items-center justify-center'>
      <main className='w-[35%] max-w-[500px] rounded-3xl bg-background-secondary p-[40px]'>
        <div className='mb-14 h-11' aria-hidden />
        <Heading level={1} className='mb-2 text-2xl'>
          Welcome back
        </Heading>
        <p className='mb-6 text-text-secondary'>Sign in to continue</p>
        <div className='mb-6 flex flex-col gap-6'>
          <SocialButton
            providerName={SocialProviderName.GOOGLE}
            onPress={loginByGoogle}
            isLoading={isLoggingInByGoogle}
            isDisabled={isLoggingInByEmailPassword || isLoggingInByMicrosoft}
            error={googleError}
            testId='google-button'
          />
          <SocialButton
            providerName={SocialProviderName.MICROSOFT}
            onPress={loginByMicrosoft}
            isLoading={isLoggingInByMicrosoft}
            isDisabled={isLoggingInByEmailPassword || isLoggingInByGoogle}
            error={microsoftError}
            testId='microsoft-button'
          />
          <DividerWithText text='or' />
        </div>
        <form className='flex flex-col gap-6' onSubmit={form.handleSubmit(submit)}>
          <FormTextInput
            name='email'
            control={form.control}
            label='Email'
            placeholder='Email'
            type='email'
            autoComplete='email'
            data-testid='email-input'
          />
          <FormTextInput
            name='password'
            control={form.control}
            label='Password'
            placeholder='Password'
            type='password'
            autoComplete='current-password'
            data-testid='password-input'
          />
          <FormCheckbox name='shouldRemember' control={form.control} data-testid='should-remember-checkbox'>
            Remember me
          </FormCheckbox>
          {!!emailPasswordError && <FormMessage message={emailErrorMessage} />}
          <Button
            type='submit'
            isDisabled={
              Object.keys(form.formState.errors).length > 0 || isLoggingInByGoogle || isLoggingInByMicrosoft
            }
            isLoading={isLoggingInByEmailPassword}
            data-testid='submit-button'
            fullWidth>
            Sign in
          </Button>
        </form>
      </main>
    </div>
  );
}