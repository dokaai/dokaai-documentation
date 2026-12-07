import { createOpenAPI } from 'fumadocs-openapi/server';
import dokaaiOpenApiSpec from 'dokaai-openapi-spec';
import { withBasePath } from '@/lib/shared';

function getDokaaiOpenAPISchema() {
  // The generator repeats component names as relative $id values on inline
  // schemas. Those IDs rebase #/components/... refs inside recursive schemas.
  // Keep document-relative refs rooted at the OpenAPI document for the bundler.
  const componentNames = new Set(Object.keys(dokaaiOpenApiSpec.components.schemas));
  const schema = JSON.parse(JSON.stringify(dokaaiOpenApiSpec, (key, value) =>
    key === '$id' && componentNames.has(value) ? undefined : value,
  ));
  const declaredTags = new Set((schema.tags ?? []).map((tag: { name: string }) => tag.name));
  const tags = [...(schema.tags ?? [])];

  for (const pathItem of Object.values(schema.paths ?? {})) {
    for (const operation of Object.values(pathItem ?? {})) {
      if (!operation || typeof operation !== 'object' || !Array.isArray(operation.tags)) {
        continue;
      }

      for (const tagName of operation.tags) {
        if (declaredTags.has(tagName)) continue;

        declaredTags.add(tagName);
        tags.push({ name: tagName });
      }
    }
  }

  return {
    ...schema,
    tags,
  };
}

export const openapi = createOpenAPI({
  proxyUrl: withBasePath('/api/proxy'),
  input: {
    'api/index.json': getDokaaiOpenAPISchema,
  },
});
