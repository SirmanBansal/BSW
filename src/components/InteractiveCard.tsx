import { RichText, Text, LinkField } from '@sitecore-content-sdk/nextjs';
import NextLink from 'next/link';
import { JSX } from 'react';
import { ContentCardFields } from 'src/core/molecules/ContentCard/ContentCard.type';
import { cn } from 'src/core/lib/utils';
import { SitecoreImage } from 'src/core/atom/Images';
import { useEditor } from 'src/hooks/useEditor';

/**
 * InteractiveCard Component
 *
 * A versatile card system designed to highlight key content with optional icon, title, description, and CTA link.
 * Supports three layout options with configurable styling and hover effects.
 *
 * Layout Options:
 * - Center Aligned: Icon on top, all content centered
 * - Left Aligned: Icon on left side, content on right
 * - Top Left Aligned: Icon on top, all content left-aligned
 *
 * Features:
 * - Configurable background and border colors
 * - Hover effects: zoom, shadow, background/border color change, icon shadow effect
 * - Entire card clickable when link configured
 * - Static CTA text for visual indication
 * - Responsive grid layout
 * - WCAG 2.2 AA accessibility compliant
 */

// Helper function to get color classes based on color keyword
const getColorClasses = (colorString: string) => {
  const normalized = colorString.toLowerCase().trim();

  if (normalized.includes('red')) {
    return {
      background: 'bg-system-b3', // #F9E8EB
      border: 'border-system-b1', // #B12943
      hoverBackground: 'hover:bg-system-b3',
      hoverBorder: 'hover:border-system-b1',
      iconShadow: 'drop-shadow-icon-red',
      iconHoverShadow: 'group-hover:drop-shadow-icon-red-hover',
      iconScale: 'group-hover:scale-110',
    };
  }

  if (normalized.includes('purple')) {
    return {
      background: 'bg-tertiary-b2', // #DACDE0
      border: 'border-tertiary-b1', // #5F277E
      hoverBackground: 'hover:bg-tertiary-b2',
      hoverBorder: 'hover:border-tertiary-b1',
      iconShadow: 'drop-shadow-icon-purple',
      iconHoverShadow: 'group-hover:drop-shadow-icon-purple-hover',
      iconScale: 'group-hover:scale-110',
    };
  }

  if (normalized.includes('green')) {
    return {
      background: 'bg-system-a2', // #DDF5F2
      border: 'border-system-a1', // #3F9F90
      hoverBackground: 'hover:bg-system-a2',
      hoverBorder: 'hover:border-system-a1',
      iconShadow: 'drop-shadow-icon-green',
      iconHoverShadow: 'group-hover:drop-shadow-icon-green-hover',
      iconScale: 'group-hover:scale-110',
    };
  }

  if (normalized.includes('yellow')) {
    return {
      background: 'bg-secondary-b2', // #FFF8E6
      border: 'border-primary-b1', // #FFB71B
      hoverBackground: 'hover:bg-interaction-hover-bg',
      hoverBorder: 'hover:border-primary-b1',
      iconShadow: 'drop-shadow-icon-yellow',
      iconHoverShadow: 'group-hover:drop-shadow-icon-yellow-hover',
      iconScale: 'group-hover:scale-110',
    };
  }

  // Default: white
  return {
    background: 'bg-primary-c1', // #FFFFFF
    border: 'border-primary-c1', // #FFFFFF
    hoverBackground: 'hover:bg-primary-c1',
    hoverBorder: 'hover:border-primary-c1',
    iconShadow: 'drop-shadow-icon-white',
    iconHoverShadow: 'group-hover:drop-shadow-icon-white-hover',
    iconScale: 'group-hover:scale-110',
  };
};

const InteractiveCard = (props: ContentCardFields): JSX.Element => {
  const {
    fields,
    params: {
      RenderingIdentifier: id,
      BackgroundColor,
      IconPosition = 'left',
      HoverColor,
      EnableZoomEffect = '1',
      styles,
    },
  } = props;

  const isEditing = useEditor();
  const linkField = fields?.CalltoActionLinkMain as LinkField | undefined;
  const hasLink = linkField?.value?.href;

  // Map Sitecore IconPosition values to layout types
  // "Center Aligned Icon" or "center" -> icon top, content centered
  // "Left Aligned Icon" or "left" -> icon left, content right
  // "Top Left Aligned Icon" or "top-left" -> icon top, content left-aligned
  const iconPositionLower = IconPosition?.toLowerCase() || '';

  const isCenterAligned = iconPositionLower.includes('center');
  const isTopLeftAligned = iconPositionLower.includes('top') && iconPositionLower.includes('left');
  const isIconOnTop = isCenterAligned || isTopLeftAligned;

  const enableZoom = EnableZoomEffect === '1';

  // Get color styles based on BackgroundColor or HoverColor parameter
  // Checks if color string contains: "red", "purple", "green", "yellow", "white"
  // Works with: "BSW Red", "Red", "red", "Container Red", etc.
  const bgStyle = getColorClasses(BackgroundColor || 'white');
  const hoverStyle = HoverColor ? getColorClasses(HoverColor) : bgStyle;

  // Card content
  const cardContent = (
    <div
      className={cn(
        'group relative w-full h-full rounded-lg border transition-all duration-300',
        'shadow-interactive-card-shadow', // Custom box shadow from tailwind.config.ts
        bgStyle.background, // Static background color
        bgStyle.border, // Static border color
        hoverStyle.hoverBackground, // Hover background color
        hoverStyle.hoverBorder, // Hover border color
        enableZoom && 'hover:scale-105 hover:shadow-lg',
        'overflow-hidden'
      )}
    >
      <div
        className={cn(
          'content-stretch flex flex-col gap-size-small p-size-medium relative rounded-inherit w-full',
          isCenterAligned ? 'items-center text-center' : 'items-start'
        )}
      >
        {/* Card Header - Icon, Title, Description */}
        <div
          className={cn(
            'content-stretch flex w-full',
            isIconOnTop
              ? isCenterAligned
                ? 'flex-col items-center'
                : 'flex-col items-start'
              : 'flex-row items-start gap-size-small'
          )}
        >
          {/* Icon and/or Image Container */}
          {(fields?.Icon?.value || fields?.Image?.value) && (
            <div className={cn('flex items-center')}>
              {/* Icon with drop-shadow and scale on hover only */}
              {fields?.Icon?.value && (
                <div
                  className={cn(
                    'flex items-center justify-center shrink-0 transition-all duration-300 w-16 h-16',
                    hoverStyle.iconHoverShadow,
                    hoverStyle.iconScale
                  )}
                >
                  <img src={fields.Icon.value} alt="" className="w-full h-full object-contain" />
                </div>
              )}

              {/* Image with drop-shadow and scale on hover only (separate from Icon) */}
              {fields?.Image?.value && (
                <div
                  className={cn(
                    'flex items-center justify-center shrink-0 transition-all duration-300 w-16 h-16',
                    hoverStyle.iconHoverShadow,
                    hoverStyle.iconScale
                  )}
                >
                  <SitecoreImage field={fields.Image} className="w-full h-full object-contain" />
                </div>
              )}
            </div>
          )}

          {/* Title and Description Container */}
          <div
            className={cn(
              'flex flex-col gap-size-xsmall flex-1 min-w-0',
              isCenterAligned ? 'items-center w-full' : 'items-start',
              isIconOnTop && 'w-full'
            )}
          >
            {/* Title */}
            {fields?.Title?.value && (
              <Text
                tag="h3"
                field={fields.Title}
                className={cn(
                  'font-sharp-sans-semibold text-2xl leading-8 text-primary-a2 w-full',
                  isCenterAligned ? 'text-center' : 'text-left'
                )}
              />
            )}

            {/* Description */}
            {fields?.IntroText?.value && (
              <RichText
                field={fields.IntroText}
                className={cn(
                  '[&_*]:font-sharp-sans-semibold text-base leading-6 text-secondary-a2 w-full',
                  isCenterAligned ? 'text-center' : 'text-left'
                )}
              />
            )}
          </div>
        </div>

        {/* CTA Static Text - styled like CTA but not a link (entire card is clickable) */}
        {fields?.CalltoActionLinkMain?.value?.text && (
          <div
            className={cn(
              'flex w-full transition-colors duration-300',
              isCenterAligned
                ? 'justify-center'
                : isIconOnTop
                ? 'justify-start' // Top-left aligned: CTA at start
                : fields?.Icon?.value || fields?.Image?.value
                ? 'pl-16 ml-4' // Left icon: add padding
                : 'pl-0'
            )}
          >
            <span className="font-sharp-sans-semibold font-bold text-sm leading-5 text-primary-a2 inline-flex items-center gap-1">
              {fields.CalltoActionLinkMain.value.text}
              <span className="bsw-icon-arrow text-xs" aria-hidden="true"></span>
            </span>
          </div>
        )}
      </div>
    </div>
  );

  // Render card with entire card clickable if link exists
  // Per requirements: "If a link is configured, the entire card (not just CTA) becomes clickable"
  // The CTA inside has pointer-events-none to prevent nested anchor conflicts
  return (
    <div className={styles} id={id}>
      {hasLink && !isEditing ? (
        <NextLink
          href={linkField!.value!.href!}
          className={cn('block w-full h-full', 'cursor-pointer')}
          aria-label={
            linkField?.value?.text || String(fields?.Title?.value || 'Interactive card link')
          }
        >
          {cardContent}
        </NextLink>
      ) : (
        cardContent
      )}
    </div>
  );
};

export default InteractiveCard;
