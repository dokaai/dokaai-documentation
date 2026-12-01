import Image from 'next/image';
import type { ReactNode } from 'react';

import { withBasePath } from '@/lib/shared';

interface ErrorPageLayoutProps {
  errorCode: '404' | '500';
  heading: string;
  description: string;
  action: ReactNode;
}

export function ErrorPageLayout({
  errorCode,
  heading,
  description,
  action,
}: ErrorPageLayoutProps) {
  return (
    <main className="flex min-h-screen w-full flex-col items-center justify-center bg-white px-6 py-8 text-center text-fd-foreground">
      <div className="mb-3 flex size-[240px] items-center justify-center rounded-full bg-fd-muted">
        <Image
          src={withBasePath(`/error-pages/${errorCode}.svg`)}
          alt={`${errorCode} error illustration`}
          width={240}
          height={240}
          className="object-contain"
        />
      </div>
      <div className="mb-3 p-3 text-[120px] leading-none font-extrabold">
        {errorCode}
      </div>
      <h1 className="mb-5 text-3xl font-bold">{heading}</h1>
      <p className="mb-9 max-w-xl text-lg">{description}</p>
      {action}
    </main>
  );
}
