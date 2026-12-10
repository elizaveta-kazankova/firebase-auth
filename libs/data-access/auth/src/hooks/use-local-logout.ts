import { useCallback } from 'react';
import { CookieService } from '@app/data-access/cookies';

export function useLocalLogout(): typeof logoutLocally {
  const logoutLocally = useCallback((): void => {
    CookieService.remove(['isAuthenticated', 'persistence']);
  }, []);

  return logoutLocally;
}