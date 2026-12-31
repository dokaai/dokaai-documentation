import { ErrorPageLayout } from '@/components/error-page-layout';
import { ButtonLink } from '@/components/ui/button';
import { withBasePath } from '@/lib/shared';

export default function NotFound() {
  return (
    <ErrorPageLayout
      errorCode="404"
      heading="Oops! Page not Found"
      description="The page you are looking for doesn't exist or an error occurred."
      action={<ButtonLink href={withBasePath('/')} size="lg">Back to home</ButtonLink>}
    />
  );
}
