import { JSX } from 'react';
import { useSitecore } from '@sitecore-content-sdk/nextjs';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
  BreadcrumbEllipsis,
} from 'src/core/ui/breadcrumb';
import type { Breadcrumb as BreadcrumbType } from 'src/types/Breadcrumb.types';
import React from 'react';
import { ComponentProps } from 'lib/component-props';
import Head from 'next/head';
import { generateBreadcrumbSchema } from 'src/lib/Schema/breadcrumb';

import { processBreadcrumb } from 'src/lib/utils/breadcrumb-utils';

const BreadCrumb = (props: ComponentProps): JSX.Element => {
  const styles = props?.params?.styles;
  const { page } = useSitecore();

  let breadcrumbData = page.layout.sitecore?.context?.breadCrumbsContext as BreadcrumbType[];
  const currentTemplateId = page.layout.sitecore?.route?.templateId;

  // Check if HideBreadcrumb is checked
  const hideBreadcrumbField = page.layout.sitecore?.route?.fields?.HideBreadcrumb as {
    value: boolean;
  };

  if (hideBreadcrumbField?.value === true) {
    return <></>;
  }

  // Process breadcrumb based on template ID
  breadcrumbData = processBreadcrumb({
    breadcrumbData,
    templateId: currentTemplateId,
  });

  if (
    page.mode.isDesignLibrary ||
    (page.mode.isEditing && page.layout.sitecore.route?.templateName === 'Partial Design')
  ) {
    breadcrumbData = [
      { Url: '/', PageTitle: 'Home', HideInBreadcrumb: false },
      { Url: '/fake-page', PageTitle: 'Fake', HideInBreadcrumb: false },
    ];
  }

  // Filter out items that should be hidden in breadcrumb
  const visibleBreadcrumbs = (breadcrumbData || []).filter(
    (crumb: BreadcrumbType) => !crumb.HideInBreadcrumb && crumb.PageTitle
  );

  if (!visibleBreadcrumbs.length) {
    return <></>;
  }

  // Get base URL from environment variable, fallback to window.location.origin in client
  const baseUrl =
    typeof window !== 'undefined' ? window.location.origin : process.env.NEXT_PUBLIC_SITE_URL || '';

  // Calculate total character count including spaces and arrows
  const totalCharacters = visibleBreadcrumbs.reduce((count, crumb, index) => {
    const titleLength = crumb.PageTitle?.length || 0;
    // Add separator " > " (3 characters: space + arrow + space) between items
    const separatorLength = index < visibleBreadcrumbs.length - 1 ? 3 : 0;
    return count + titleLength + separatorLength;
  }, 0);

  // Determine if we need ellipsis (after 256 characters including spaces and arrows)
  const needsEllipsis = totalCharacters > 256;

  // Generate breadcrumb schema
  const breadcrumbListSchema = generateBreadcrumbSchema({
    baseUrl,
    breadcrumbs: visibleBreadcrumbs,
  });

  const renderBreadcrumbItems = () => {
    if (!needsEllipsis) {
      // Render all items normally (2 or fewer items)
      return visibleBreadcrumbs.map((crumb: BreadcrumbType, index: number) => (
        <React.Fragment key={`${crumb.Url}-${index}`}>
          <BreadcrumbItem>
            {index === visibleBreadcrumbs.length - 1 ? (
              <BreadcrumbPage>{crumb.PageTitle}</BreadcrumbPage>
            ) : (
              <BreadcrumbLink href={crumb.Url.toLowerCase() || '#'}>
                {crumb.PageTitle}
              </BreadcrumbLink>
            )}
          </BreadcrumbItem>
          {index < visibleBreadcrumbs.length - 1 && <BreadcrumbSeparator />}
        </React.Fragment>
      ));
    }

    // Render with ellipsis (more than 256 characters total)
    const items = [];

    // Show first item
    items.push(
      <React.Fragment key={`${visibleBreadcrumbs[0].Url}-0`}>
        <BreadcrumbItem>
          <BreadcrumbLink href={visibleBreadcrumbs[0].Url.toLowerCase() || '#'}>
            {visibleBreadcrumbs[0].PageTitle}
          </BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
      </React.Fragment>
    );

    // Add ellipsis (3 dots) to show hidden items
    items.push(
      <React.Fragment key="ellipsis">
        <BreadcrumbItem>
          <BreadcrumbEllipsis />
        </BreadcrumbItem>
      </React.Fragment>
    );

    return items;
  };

  return (
    <div className={styles}>
      {/* Inject JSON-LD into head */}
      <Head>
        <script type="application/ld+json">{JSON.stringify(breadcrumbListSchema)}</script>
      </Head>
      <div className="container mx-auto">
        <Breadcrumb className="mb-5">
          <BreadcrumbList>{renderBreadcrumbItems()}</BreadcrumbList>
        </Breadcrumb>
      </div>
    </div>
  );
};

export default BreadCrumb;
