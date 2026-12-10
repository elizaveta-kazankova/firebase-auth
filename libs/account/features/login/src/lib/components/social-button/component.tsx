'use client';

import { ReactElement } from 'react';
import { getErrorCode, SocialProviderName } from '@app/data-access/auth';
import { Button, FormMessage } from '@app/ui/ui-kit';

interface SocialButtonProps {
  providerName: SocialProviderName;
  onPress: () => void;
  isLoading?: boolean;
  error?: Error;
  testId?: string;
  isDisabled?: boolean;
}

const providerLabels = {
  [SocialProviderName.GOOGLE]: 'Google',
  [SocialProviderName.MICROSOFT]: 'Microsoft',
};

export function SocialButton({
  providerName,
  error,
  testId,
  onPress,
  ...restProps
}: SocialButtonProps): ReactElement {
  const errorCode = getErrorCode(error);
  const errorMessage =
    errorCode === 'auth/admin-restricted-operation'
      ? "It's impossible to sign in this way"
      : 'Something went wrong, please try again later';

  return (
    <div>
      <Button variant='bordered' fullWidth data-testid={testId} onClick={onPress} {...restProps}>
        Sign in with {providerLabels[providerName]}
      </Button>
      {!!error && errorCode !== 'auth/popup-closed-by-user' && <FormMessage message={errorMessage} />}
    </div>
  );
}