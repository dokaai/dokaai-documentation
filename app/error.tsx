'use client';

import { ErrorPageLayout } from '@/components/error-page-layout';
import { Button } from '@/components/ui/button';

export default function Error({ reset }: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <ErrorPageLayout
      errorCode="500"
      heading="Oops! Internal Server Error"
      description="An unexpected error occurred. Please try again or contact support if the problem persists."
      action={<Button onClick={reset} size="lg">Try again</Button>}
    />
  );
}
