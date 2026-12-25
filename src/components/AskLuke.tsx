'use client';

import type { ReactNode } from 'react';
import { openLuke } from '@/lib/luke';
import { cn } from '@/lib/utils';

/** Inline link-like button that opens the chat with Luke. */
export function AskLuke({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <button
      type="button"
      onClick={() => openLuke()}
      className={cn('cursor-pointer font-semibold underline underline-offset-2', className)}
    >
      {children}
    </button>
  );
}
