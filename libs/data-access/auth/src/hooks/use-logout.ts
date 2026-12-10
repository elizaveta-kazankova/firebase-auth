'use client';

import { signOut } from 'firebase/auth';
import { useState } from 'react';
import { getFirebaseAuth } from '../firebase-auth';
import { useLocalLogout } from './use-local-logout';

export function useLogout(onSuccess: () => void): typeof result {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<Error>();
  const logoutLocally = useLocalLogout();

  const logout = async (): Promise<void> => {
    try {
      setError(undefined);
      setIsLoading(true);
      await signOut(getFirebaseAuth());

      logoutLocally();
      onSuccess();
    } catch (error) {
      setError(error instanceof Error ? error : new Error('Logout failed'));
    } finally {
      setIsLoading(false);
    }
  };

  const result = { isLoading, error, logout };

  return result;
}