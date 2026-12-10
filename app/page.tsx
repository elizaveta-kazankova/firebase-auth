'use client';

import { useRouter } from 'next/navigation';
import { ReactElement } from 'react';
import { Login } from '@app/account/features/login';
import { navigationConfig } from '@app/utils/navigation';

export default function LoginPage(): ReactElement {
  const router = useRouter();

  const navigateToDashboard = (): void => router.replace(navigationConfig.routes.private.dashboard);

  return <Login onSuccess={navigateToDashboard} />;
}