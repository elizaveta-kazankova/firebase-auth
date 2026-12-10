import clsx from 'clsx';
import React, { PropsWithChildren } from 'react';

interface HeadingProps extends PropsWithChildren {
  level?: 1 | 2 | 3 | 4 | 5;
  className?: string;
}

const headingSizes = {
  1: 'text-[2.75rem]',
  2: 'text-[1.75rem]',
  3: 'text-2xl',
  4: 'text-xl',
  5: 'text-lg',
};

export function Heading({ level = 1, className, children }: HeadingProps): React.ReactElement {
  const Component = `h${level}` as keyof React.JSX.IntrinsicElements;

  return <Component className={clsx('font-bold', headingSizes[level], className)}>{children}</Component>;
}