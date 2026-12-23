import type { ReactNode } from 'react';
import type { Metadata } from 'next';

// Internal questionnaire for a client (AMF): reachable by link, never indexed.
export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

export default function AmfChatbotLayout({ children }: { children: ReactNode }) {
  return children;
}
