import type { Breadcrumb } from 'src/types/Breadcrumb.types';

interface BreadcrumbSchemaOptions {
  baseUrl: string;
  breadcrumbs: Breadcrumb[];
}

export function generateBreadcrumbSchema({
  baseUrl,
  breadcrumbs,
}: BreadcrumbSchemaOptions): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: breadcrumbs.map((crumb, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      item: {
        '@id': `${baseUrl}${crumb.Url}`,
        name: crumb.PageTitle,
      },
    })),
  };
}
