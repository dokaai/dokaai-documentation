import defaultMdxComponents from 'fumadocs-ui/mdx';
import { APIPage } from '@/components/api-page';
import { ProviderCatalog } from '@/components/integrations/provider-catalog';
import type { MDXComponents } from 'mdx/types';
import { Button, ButtonLink, Card, SegmentedControl, Image, Step, Steps, Tabs, Tab, Table } from '@/components';

export function getMDXComponents(components?: MDXComponents) {
  return {
    ...defaultMdxComponents,
    APIPage,
    ProviderCatalog,
    Button,
    ButtonLink,
    Card,
    SegmentedControl,
    Image,
    Step,
    Steps,
    Tabs,
    Tab,
    Table,
    ...components,
  } satisfies MDXComponents;
}

export const useMDXComponents = getMDXComponents;

declare global {
  type MDXProvidedComponents = ReturnType<typeof getMDXComponents>;
}
