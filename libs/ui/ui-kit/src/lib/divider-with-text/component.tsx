import { ReactElement } from 'react';

interface DividerWithTextProps {
  text: string;
}

export function DividerWithText({ text }: DividerWithTextProps): ReactElement {
  return (
    <div className='relative pt-3'>
      <div className='h-px bg-background-tertiary' />
      <span className='absolute left-[50%] translate-x-[-50%] translate-y-[-50%] bg-background-secondary px-6 text-text-secondary'>
        {text}
      </span>
    </div>
  );
}