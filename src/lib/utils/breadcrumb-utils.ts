import type { Breadcrumb as BreadcrumbType } from 'src/types/Breadcrumb.types';

// Template IDs for pages that need special breadcrumb handling
const TEMPLATE_IDS = {
  SERVICE_LINE: '5313d3da-64e6-4432-9637-6154f48ece3b',
  SERVICE_AREA: '7588c525-2f62-4550-8c7c-d32e0576e1b6',
  ALL_SERVICE_AREAS: '30E3A97896964B7B9769D78A49E3C679',
} as const;

interface ProcessBreadcrumbOptions {
  breadcrumbData: BreadcrumbType[];
  templateId: string | undefined;
}

export function processBreadcrumb({
  breadcrumbData,
  templateId,
}: ProcessBreadcrumbOptions): BreadcrumbType[] {
  // If no template ID or breadcrumb data, return original
  if (!templateId || !breadcrumbData?.length) {
    return breadcrumbData || [];
  }

  // Find the index of All Service Areas by template ID
  const findAllServiceAreasIndex = () =>
    breadcrumbData.findIndex((crumb) => {
      const crumbTemplateId = crumb.templateId?.id;
      return crumbTemplateId === TEMPLATE_IDS.ALL_SERVICE_AREAS;
    });

  // If current page is All Service Areas type, start from All Service Areas in breadcrumb
  if (templateId === TEMPLATE_IDS.ALL_SERVICE_AREAS) {
    const allServiceAreasIndex = findAllServiceAreasIndex();
    if (allServiceAreasIndex !== -1) {
      return breadcrumbData.slice(allServiceAreasIndex);
    }
  }

  // For Service Line and Service Area pages, start from All Service Areas
  switch (templateId) {
    case TEMPLATE_IDS.SERVICE_LINE: {
      // For Service Line pages, show only All Service Areas and current page
      const currentPage = breadcrumbData[breadcrumbData.length - 1];
      const allServiceAreasIndex = findAllServiceAreasIndex();

      if (allServiceAreasIndex !== -1) {
        return [breadcrumbData[allServiceAreasIndex], currentPage];
      }
      break;
    }

    case TEMPLATE_IDS.SERVICE_AREA: {
      // For Service Area pages, keep All Service Areas and everything after it
      const allServiceAreasIndex = findAllServiceAreasIndex();

      if (allServiceAreasIndex !== -1) {
        return breadcrumbData.slice(allServiceAreasIndex);
      }
      break;
    }
  }

  // For all other pages, return original breadcrumb
  return breadcrumbData;
}
