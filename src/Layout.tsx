/**
 * This Layout is needed for Starter Kit.
 */
import React, { JSX } from 'react';
import Head from 'next/head';
import { Placeholder, Field, DesignLibrary, Page } from '@sitecore-content-sdk/nextjs';
import Scripts from 'src/Scripts';
import { cn } from 'src/core/lib/utils';

interface LayoutProps {
  page: Page;
}

interface RouteFields {
  [key: string]: unknown;
  Title?: Field;
  MetaTitle?: Field;
  MetaDescription?: Field;
  MetaKeywords?: Field;
  MetaImage?: {
    value: {
      src: string;
      alt?: string;
      width?: number;
      height?: number;
    };
  };
}

const Layout = ({ page }: LayoutProps): JSX.Element => {
  const { layout, mode } = page;
  const { route } = layout.sitecore;
  const fields = route?.fields as RouteFields;
  const mainClassPageEditing = mode.isEditing ? 'editing-mode' : 'prod-mode';

  // Extract metadata from fields with fallbacks
  const metaTitle =
    fields?.MetaTitle?.value?.toString() || fields?.Title?.value?.toString() || 'Page';
  const metaDescription = fields?.MetaDescription?.value?.toString() || '';
  const metaKeywords = fields?.MetaKeywords?.value?.toString() || '';
  const metaImageSrc = fields?.MetaImage?.value?.src || '';
  const metaImageUrl = metaImageSrc ?? '';

  // Use route.name which typically contains the path in Sitecore JSS
  // If that's not available, default to an empty string
  const routePath = route?.name || '';
  const canonicalUrl = routePath;

  return (
    <>
      <Scripts />
      <Head>
        {/* Basic Metadata */}
        <title>{metaTitle}</title>
        <meta name="description" content={metaDescription} />
        <meta name="keywords" content={metaKeywords} />
        <link rel="icon" href={`/favicon.ico`} />

        {/* Open Graph / Social Media Metadata */}
        <meta property="og:title" content={metaTitle} />
        <meta property="og:description" content={metaDescription} />
        {metaImageUrl && <meta property="og:image" content={metaImageUrl} />}
        <meta property="og:type" content="website" />
        <meta property="og:url" content={canonicalUrl} />

        {/* Twitter Card Metadata */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={metaTitle} />
        <meta name="twitter:description" content={metaDescription} />
        {metaImageUrl && <meta name="twitter:image" content={metaImageUrl} />}

        {/* Canonical URL */}
        <link rel="canonical" href={canonicalUrl} />
      </Head>

      {/* root placeholder for the app, which we add components to using route data */}
      <div className={`${mainClassPageEditing} m-0`}>
        {mode.isDesignLibrary ? (
          <DesignLibrary />
        ) : (
          <div className="flex flex-col min-h-screen m-0">
            <header id="header" className={cn('  sticky top-0 z-50  ')}>
              {route && <Placeholder name="headless-header" rendering={route} />}
            </header>
            <main className="grow m-0">
              <div id="content">
                {route && <Placeholder name="headless-main" rendering={route} />}
              </div>
            </main>
            <footer className="m-0 !m-0 !mt-0 !mb-0 !ml-0 !mr-0" style={{ margin: '0 !important' }}>
              <div
                id="footer"
                className={`global-footer global-footer bg-primary-a2 text-primary-c1 gap-size-large m-0 !m-0 [&_.component]:mx-0 [&_.col-6]:px-0 py-10 px-6 sm:px-10 md:px-10 

                  /* Global Styles */
                  [&_.global-footer_.row.c]:flex [&_.global-footer_.row.c]:w-full [&_.global-footer_.component.row-splitter]:w-full [&_.global-footer_.row.component.column-splitter]:justify-between [&_.global-footer_.row.component.column-splitter]:items-start [&_.global-footer_.component.row-splitter]:grid [&_.global-footer_.component.row-splitter]:grid-rows [&_.global-footer_.component.row-splitter.basis-full]:gap-0 [&_.global-footer_p]:mt-0 

                  /* Desktop Styling */
                  /* Footer Links Section */
                  md:[&_.global-footer-links]:after:content-[''] md:[&_.global-footer-links]:after:block md:[&_.global-footer-links]:after:h-[1px] md:[&_.global-footer-links]:after:border-b md:[&_.global-footer-links]:after:border-secondary-a8 md:[&_.global-footer-links]:after:w-full md:[&_.global-footer-links]:after:basis [&_.global-footer-links]:my-size-large
                  [&_.global-footer-links_.global-footer-heading]:text-base [&_.global-footer-links_.global-footer-heading]:font-bold [&_.global-footer-links_.global-footer-heading]:leading-6 [&_.global-footer-links_.global-footer-heading]:mb-[8px]
                  md:[&_.global-footer-links]:before:hidden

                  /* Desktop & iPad Utility Links Section */
                  [&_.global-footer-utility-links]:after:content-[''] [&_.global-footer-utility-links]:after:block [&_.global-footer-utility-links]:after:h-[1px] [&_.global-footer-utility-links]:after:border-b [&_.global-footer-utility-links]:after:border-secondary-a8 [&_.global-footer-utility-links]:after:w-full [&_.global-footer-utility-links]:after:basis [&_.global-footer-utility-links]:mb-size-large
                  [&_.global-footer-utility-links_.global-footer-downloads]:mb-size-xlarge
                  max-sm:[&_.global-footer-utility-links_.global-footer-downloads]:!mb-size-medium
                  
                  /* Copyright margin for mobile and iPad only */
                  max-md:[&_.component.rich-text.inline-block.basis-full.global-footer-copyright]:!mb-size-large
                  
                  /* Desktop Downloads Section */
                  [&_.global-footer-utility-links_.global-footer-downloads_.component.rich-text_.component-content_.ck-content_.flex]:gap-size-small
                  [&_.global-footer-utility-links_.global-footer-downloads_.component.rich-text_.component-content_.ck-content_p]:mb-3 [&_.global-footer-utility-links_.global-footer-downloads_.component.rich-text_.component-content_.ck-content_p]:text-base [&_.global-footer-utility-links_.global-footer-downloads_.component.rich-text_.component-content_.ck-content_p]:font-bold [&_.global-footer-utility-links_.global-footer-downloads_.component.rich-text_.component-content_.ck-content_p]:leading-6 [&_.global-footer-utility-links_.global-footer-downloads_.component.rich-text_.component-content_.ck-content_p]:focus-visible:outline [&_.global-footer-utility-links_.global-footer-downloads_.component.rich-text_.component-content_.ck-content_p]:focus-visible:outline-2 [&_.global-footer-utility-links_.global-footer-downloads_.component.rich-text_.component-content_.ck-content_p]:focus-visible:outline-offset-2 [&_.global-footer-utility-links_.global-footer-downloads_.component.rich-text_.component-content_.ck-content_p]:focus-visible:outline-primary-c1 [&_.global-footer-utility-links_.global-footer-downloads_.component.rich-text_.component-content_.ck-content_p]:tabindex-0 [&_.global-footer-utility-links_.global-footer-downloads_.component.rich-text_.component-content_.ck-content_p]:role-button [&_.global-footer-utility-links_.global-footer-downloads_.component.rich-text_.component-content_.ck-content_p]:aria-label-download-app [&_.global-footer-utility-links_.global-footer-downloads_.component.rich-text_.component-content_.ck-content_p]:cursor-default [&_.global-footer-utility-links_.global-footer-downloads_.component.rich-text_.component-content_.ck-content_image_img]:height-[33px] [&_.global-footer-utility-links_.global-footer-downloads_.component.rich-text_.component-content_.ck-content_image_img]:width-[109px]

                  /* Mobile & Tablet Styling */
                  /* Footer Links Section */
                  [&_.global-footer-links]:before:content-[''] [&_.global-footer-links]:before:block [&_.global-footer-links]:before:h-[1px] [&_.global-footer-links]:before:border-b [&_.global-footer-links]:before:border-secondary-a8 [&_.global-footer-links]:before:w-full [&_.global-footer-links]:before:basis
                  max-md:[&_.global-footer-links]:before:block
                  max-md:[&_.global-footer-links_.global-footer-heading]:mb-0
                  max-md:[&_.global-footer-links_ul]:my-0

                  /* Mobile & Tablet List Item Styles */
                  [&_.global-footer-links_.global-footer-list-item]:mb-3 [&_.global-footer-links_.global-footer-list-item_.global-footer-list-item_a_a]:mb-sm
                  [&_.global-footer-downloads_.container-fluid_.row]:leading-[0px]
                  [&_.global-footer-social-media-list_li_a_i]:transition-[transform] [&_.global-footer-social-media-list_li_a_i]:duration-500 [&_.basis-full.global-footer-social-media_img]:h-6 [&_.basis-full.global-footer-social-media_img]:w-6 hover:[&_.basis-full.global-footer-social-media_img]:h-[22px] hover:[&_.basis-full.global-footer-social-media_img]:w-[22px] [&_a.block.hover\:opacity-80.transition-opacity]:!opacity-100 [&_a.block.hover\:opacity-80.transition-opacity]:hover:!opacity-100 [&_.basis-full.global-footer-social-media]:hover:!opacity-100 [&_a.block]:hover:!opacity-100 [&_a.block.hover\:opacity-80]:hover:!opacity-100 [&_a.block.hover\:opacity-80.transition-opacity]:hover:!opacity-100 [&_.global-footer_.global-footer-social-media_a]:target-[_blank] [&_.global-footer_.global-footer-social-media_a]:rel-noopener [&_.global-footer_.global-footer-social-media_a]:rel-noreferrer [&_.global-footer_.global-footer-social-media_a_img]:target-[_blank] [&_.global-footer_.global-footer-social-media_a_img]:rel-noopener [&_.global-footer_.global-footer-social-media_a_img]:rel-noreferrer [&_.global-footer_.global-footer-social-media_a]:cursor-pointer
                  [&_.global-footer-copyright-and-notices_.global-footer-copyright_.ck-content_p]:text-xs [&_.global-footer-copyright-and-notices_.global-footer-copyright_.ck-content_p]:leading-[15px] [&_.global-footer-copyright-and-notices_.global-footer-copyright_.ck-content_p]:font-semibold [&_.global-footer-copyright-and-notices_.global-footer-copyright_.ck-content_p]:mb-0
                  [&_.global-footer-copyright-and-notices_.global-footer-notices-list_.global-footer-list-item_a]:text-[12px]
                  max-md:[&_.global-footer-social-media]:mb-2
                 
                  [&_.global-footer-notices-list_.global-footer-list-item]:inline [&_.global-footer-notices-list_.global-footer-list-item]:after:inline-block [&_.global-footer-notices-list_.global-footer-list-item]:after:w-[1px] [&_.global-footer-notices-list_.global-footer-list-item]:after:h-[14px] [&_.global-footer-notices-list_.global-footer-list-item]:after:bg-primary-c1 [&_.global-footer-notices-list_.global-footer-list-item]:after:mx-[6px] [&_.global-footer-notices-list_.global-footer-list-item]:after:align-middle [&_.global-footer-notices-list_.global-footer-list-item]:text-xs [&_.global-footer-notices-list_.global-footer-list-item]:leading-4 [&_.global-footer-notices-list_.global-footer-list-item]:font-semibold [&_.global-footer-notices-list_.global-footer-list-item:last-child]:p-0 [&_.global-footer-notices-list_.global-footer-list-item:last-child]:m-0 [&_.global-footer-notices-list_.global-footer-list-item:last-child]:text-right [&_.global-footer-notices-list_.global-footer-list-item:last-child]:cursor-default [&_.global-footer-notices-list_.global-footer-list-item:last-child]:after:hidden
                  [&_.global-footer-notices-list_.global-footer-list]:inline-block
                  [&_.global-footer-notices-list_.global-footer-list.p-0.flex.flex-col.mb-size-xlarge]:!mb-0
                  [&_.global-footer-copyright-and-notices]:flex-row
                  /* Column splitter default styles - except utility links */
                  [&_.global-footer_.row.component.column-splitter:not(.global-footer-utility-links)]:flex-col [&_.global-footer_.row.component.column-splitter:not(.global-footer-utility-links)]:gap-0 [&_.global-footer_.row.component.column-splitter:not(.global-footer-utility-links)]:items-stretch
                  [&_.global-footer_.row.component.column-splitter:not(.global-footer-utility-links)]:!flex-col [&_.global-footer_.row.component.column-splitter:not(.global-footer-utility-links)]:!flex-nowrap
                  md:[&_.global-footer_.row.component.column-splitter:not(.global-footer-utility-links)]:!flex-row md:[&_.global-footer_.row.component.column-splitter:not(.global-footer-utility-links)]:!flex-wrap md:[&_.global-footer_.row.component.column-splitter:not(.global-footer-utility-links)]:!justify-between md:[&_.global-footer_.row.component.column-splitter:not(.global-footer-utility-links)]:!items-start
                  
                  /* Specific styles for utility links */
                  md:[&_.global-footer_.global-footer-utility-links]:!flex md:[&_.global-footer_.global-footer-utility-links]:!flex-row md:[&_.global-footer_.global-footer-utility-links]:!justify-between md:[&_.global-footer_.global-footer-utility-links]:!items-center
                  sm:[&_.global-footer_.global-footer-utility-links]:!items-center
                  [&_.global-footer_.row.component.column-splitter.global-footer-utility-links]:!gap-0
                  max-sm:[&_.global-footer-social-media]:!w-full max-sm:[&_.global-footer-social-media]:!mt-4 max-sm:[&_.global-footer-social-media]:!basis-full
                  max-sm:[&_.global-footer-utility-links]:!flex-wrap max-sm:[&_.global-footer-utility-links]:!flex-col
                  max-sm:[&_.global-footer-utility-links>div]:!w-full max-sm:[&_.global-footer-utility-links>div]:!flex-[0_0_100%]
                  [&_.global-footer-social-media_a.translate]:!w-auto [&_.global-footer-social-media_a.translate]:!min-w-0 [&_.global-footer-social-media_a.translate]:!max-w-none max-md:[&_.global-footer-social-media_a.translate]:!ml-0 max-md:[&_.global-footer-social-media_a]:!py-2 max-md:[&_.global-footer-social-media_a]:!px-2
                  max-md:[&_.flex.flex-wrap.md\:flex-nowrap]:mb-2
                  
                  /* Footer copyright margin for mobile and iPad */
                  md:[&_.global-footer-column]:!w-auto md:[&_.global-footer-column]:!mb-0
                  md:[&_.global-footer-links]:!w-auto md:[&_.global-footer-links]:!mb-size-large
                  md:[&_.global-footer-links]:!after:hidden
                  [&_.global-footer-column_[data-radix-accordion-trigger]]:text-primary-c1 [&_.global-footer-column_[data-radix-accordion-trigger]]:hover:text-primary-c1 [&_.global-footer-column_[data-radix-accordion-trigger]]:focus:text-primary-c1
                  [&_.global-footer-column_[data-radix-accordion-trigger]]:border-b [&_.global-footer-column_[data-radix-accordion-trigger]]:border-secondary-a7
                  [&_.global-footer-column_[data-radix-accordion-trigger]]:py-4 [&_.global-footer-column_[data-radix-accordion-trigger]]:text-left
                  [&_.global-footer-column_[data-radix-accordion-trigger]]:font-bold [&_.global-footer-column_[data-radix-accordion-trigger]]:text-base [&_.global-footer-column_[data-radix-accordion-trigger]]:leading-6
                  [&_.global-footer-column_[data-radix-accordion-trigger_svg]]:text-primary-c1 [&_.global-footer-column_[data-radix-accordion-trigger_svg]]:transition-transform [&_.global-footer-column_[data-radix-accordion-trigger_svg]]:duration-200
                  [&_.global-footer-column_[data-radix-accordion-content]]:text-primary-c1 [&_.global-footer-column_[data-radix-accordion-content]]:pb-4
                  [&_.global-footer-column_[data-radix-accordion-content]_ul]:space-y-3 [&_.global-footer-column_[data-radix-accordion-content]_ul]:p-0 [&_.global-footer-column_[data-radix-accordion-content]_ul]:flex [&_.global-footer-column_[data-radix-accordion-content]_ul]:flex-col
                  !m-0 !mt-0 !mb-0 !ml-0 !mr-0
                  [&_.global-footer_.flex]:w-full
                 
                  [&_.global-footer_.component.image.col-12.footer-logo]:max-w-[150px]
                  [&_.global-footer_.col-12.col-md-12.px-\[40px\]]:!p-0 [&_.global-footer_.row.component.column-splitter]:!mx-0 [&_.global-footer_.row.component.column-splitter_div]:!px-0 [&_.global-footer-downloads_.ck-content_.image]:!m-0 max-md:[&_.global-footer-social-media_a:first-child]:!pl-0`}
              >
                <div className="max-w-[1440px] w-full mx-auto">
                  {route && <Placeholder name="headless-footer" rendering={route} />}
                </div>
              </div>
            </footer>
          </div>
        )}
      </div>
    </>
  );
};

export default Layout;
