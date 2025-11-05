import { JSX } from 'react';
import { PageTitleBannerProps } from 'src/core/molecules/PageTitleBanner/PageTitleBanner.type';
import PlaceholderBanner from 'src/core/molecules/PageTitleBanner/PlaceholderBanner';
import GradientBanner from 'src/core/molecules/PageTitleBanner/GradientBanner';
import PathHalfWidthBanner from 'src/core/molecules/PageTitleBanner/PathHalfWidthBanner';
import DirectoryBannerComponent from 'src/core/molecules/PageTitleBanner/DirectoryBanner';
import { useSitecore } from '@sitecore-content-sdk/nextjs';

/**
 * PageTitleBanner Component
 *
 * A flexible banner component that supports multiple variants based on FieldNames parameter:
 * 1. Gradient Banner (Default) - When FieldNames = "Default" or undefined, renders full-width banner with diagonal gradient background,
 *    responsive scroll behavior, and mobile CTA positioning
 * 2. Original Banner - When FieldNames = "MediaWithBackground", renders traditional banner layout with image/video support
 * 3. PathHalfWidth Banner - When FieldNames = "PathHalfWidth", renders banner with left image, right text, and decorative path element
 * 4. Directory Banner - When FieldNames = "DirectoryTopToRight" or "DirectoryLeftToRight", renders directory-style banner with configurable path decorations
 *
 * Features:
 * - Configurable gradient colors (BSW Green, Blue, Red, Purple, or Random)
 * - Scroll-based compact state with smooth animations (Gradient variant ONLY)
 * - Mobile-responsive CTA positioning
 * - WCAG 2.2 AA accessibility compliance
 * - Edge-to-edge layout with centered content
 * - Backend-driven variant selection via FieldNames parameter
 * - Decorative path styling with configurable width options (PathHalfWidth and Directory variants)
 * - Static layout without scroll behavior (PathHalfWidth and Directory variants)
 */

const PageTitleBanner = (props: PageTitleBannerProps): JSX.Element => {
  const id = props.params.RenderingIdentifier;
  const { page } = useSitecore();
  const fields = (page?.layout?.sitecore?.route?.fields ||
    props.fields) as PageTitleBannerProps['fields'];
  const updatedParams: PageTitleBannerProps['params'] = { ...props.params };

  // Determine which variant to render based on FieldNames
  // Gradient variants: "Default", "Hero", "Path" - render GradientBanner
  // PathHalfWidth variant: "PathHalfWidth" - render PathHalfWidthBanner
  // Original variant: "MediaWithBackground" - render PlaceholderBanner
  // Directory variant: "DirectoryBanner" - render DirectoryBanner

  const gradientVariants = ['Default', 'Hero', 'Path'];
  const isGradientVariant =
    !updatedParams.FieldNames || gradientVariants.includes(updatedParams.FieldNames);
  const isPathHalfWidthVariant = updatedParams.FieldNames === 'PathHalfWidth';
  const isDirectoryVariant = updatedParams.FieldNames === 'DirectoryBanner';

  return (
    <div
      className={isPathHalfWidthVariant || isDirectoryVariant ? '' : props.params.styles}
      id={id}
    >
      {isGradientVariant ? (
        <GradientBanner
          fields={fields}
          params={updatedParams}
          rendering={props.rendering}
          headerTag="h1"
        />
      ) : isPathHalfWidthVariant ? (
        <PathHalfWidthBanner
          fields={fields}
          params={updatedParams}
          rendering={props.rendering}
          headerTag="h1"
        />
      ) : isDirectoryVariant ? (
        <DirectoryBannerComponent
          fields={fields}
          params={updatedParams}
          rendering={props.rendering}
          headerTag="h1"
        />
      ) : (
        <PlaceholderBanner fields={fields} params={updatedParams} rendering={props.rendering} />
      )}
    </div>
  );
};

// Gradient variant as default
export const Default = PageTitleBanner;

// Original banner variant
const OriginalBanner = (props: PageTitleBannerProps): JSX.Element => {
  const updatedParams = { ...props.params, BannerVariant: 'default' as const };
  const updatedProps: PageTitleBannerProps = {
    ...props,
    params: updatedParams,
  };
  return PageTitleBanner(updatedProps);
};

export const MediaWithBackground = OriginalBanner;

// Additional gradient variants
export const Hero = PageTitleBanner;
export const Path = PageTitleBanner;

// Placeholder variant
export const Placeholder = PageTitleBanner;

// PathHalfWidth variant
export const PathHalfWidth = PageTitleBanner;

// DirectoryBanner variants
export const DirectoryBanner = PageTitleBanner;
