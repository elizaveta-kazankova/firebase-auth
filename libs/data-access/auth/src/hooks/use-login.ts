'use client';

import { browserLocalPersistence, browserSessionPersistence, UserCredential } from 'firebase/auth';
import { useState } from 'react';
import { CookieService } from '@app/data-access/cookies';
import { authConfig } from '../config';

function getCookieExpirationDate(): Date {
  return new Date(Date.now() + authConfig.authCookiesTtlDays * 24 * 60 * 60 * 1000);
}

export function useLogin(onSuccess: () => void): typeof result {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<Error>();

  const executeLogin = async (login: () => Promise<UserCredential>, shouldRemember = true): Promise<void> => {
    try {
      setError(undefined);
      setIsLoading(true);

      await login();

      CookieService.set(
        {
          isAuthenticated: 'true',
          persistence: shouldRemember ? browserLocalPersistence.type : browserSessionPersistence.type,
        },
        { expires: shouldRemember ? getCookieExpirationDate() : undefined },
      );

      onSuccess();
    } catch (error) {
      setError(error instanceof Error ? error : new Error('Authentication failed'));
    } finally {
      setIsLoading(false);
    }
  };

  const result = { isLoading, error, executeLogin };

  return result;
}