'use client';

import { useRouter } from 'next/navigation';
import { ReactElement } from 'react';
import { useSelector } from 'react-redux';
import { authSelectors, useLogout } from '@app/data-access/auth';
import { Button } from '@app/ui/ui-kit';
import { navigationConfig } from '@app/utils/navigation';

export default function DashboardPage(): ReactElement {
  const profile = useSelector(authSelectors.profile);
  const router = useRouter();
  const { logout, isLoading } = useLogout(() => router.replace(navigationConfig.routes.public.root));

  return (
    <div className='p-10'>
      <h1 className='mb-2 text-3xl font-bold'>Dashboard</h1>
      <p className='mb-6 text-text-secondary'>Signed in as {profile?.email ?? 'unknown user'}</p>
      <Button variant='bordered' onClick={() => void logout()} isLoading={isLoading} isDisabled={!profile}>
        Logout
      </Button>
    </div>
  );
}