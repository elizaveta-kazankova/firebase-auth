import { ReactElement, ReactNode } from 'react';
import { Providers } from './providers';
import './globals.css';

export const metadata = {
  title: 'Firebase Auth Demo',
};

interface RootLayoutProps {
  children: ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps): ReactElement {
  return (
    <html lang='en'>
      <body>
        <div className='min-w-[1280px]'>
          <Providers>{children}</Providers>
        </div>
      </body>
    </html>
  );
}