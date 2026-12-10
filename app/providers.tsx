'use client';

import { browserLocalPersistence, onAuthStateChanged } from 'firebase/auth';
import { useRouter } from 'next/navigation';
import { PropsWithChildren, ReactElement, ReactNode, useEffect } from 'react';
import { Provider, useDispatch } from 'react-redux';
import { authActions, authConfig, getFirebaseAuth, useLocalLogout } from '@app/data-access/auth';
import { CookieService } from '@app/data-access/cookies';
import { store } from '@app/data-access/store';
import { navigationConfig } from '@app/utils/navigation';

function getCookieExpirationDate(): Date {
  return new Date(Date.now() + authConfig.authCookiesTtlDays * 24 * 60 * 60 * 1000);
}

export function App({ children }: PropsWithChildren): ReactNode {
  const dispatch = useDispatch();
  const logoutLocally = useLocalLogout();
  const router = useRouter();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(getFirebaseAuth(), (profile) => {
      dispatch(authActions.setProfile(profile));

      if (profile) {
        const persistenceType = CookieService.get('persistence');

        if (persistenceType === browserLocalPersistence.type) {
          CookieService.set(
            { isAuthenticated: 'true', persistence: persistenceType },
            { expires: getCookieExpirationDate() },
          );
        }
      } else {
        logoutLocally();
        router.replace(navigationConfig.routes.public.root);
      }
    });

    return () => {
      unsubscribe();
    };
  }, [dispatch, logoutLocally, router]);

  return children;
}

export function Providers({ children }: PropsWithChildren): ReactElement {
  return (
    <Provider store={store}>
      <App>{children}</App>
    </Provider>
  );
}