import type { OpenAPIPageProps_Preloaded } from 'fumadocs-openapi/ui';
import { openapi } from '@/lib/openapi';
import { APIPageClient } from './api-page.client';

// Keep generated MDX server-side and send only its referenced schema to the client.
export async function APIPage(props: Omit<OpenAPIPageProps_Preloaded, 'preloaded'>) {
  const { bundled } = await openapi.getSchema(props.document);

  return (
    <APIPageClient
      {...props}
      preloaded={{
        docs: { [props.document]: bundled },
        proxyUrl: openapi.options.proxyUrl,
      }}
    />
  );
}
