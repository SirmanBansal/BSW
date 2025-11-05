import React, { useEffect, useState } from 'react';
import { cn } from 'src/core/lib/utils';
import { BSWPrimaryBrandColor } from 'src/types/brand-colors.types';
import { getRandomBrandColor } from 'src/lib/utils/brand-colors';
import { MidPageBannerMoleculeProps, BSWColor } from './MidPageBanner.type';
import { RichText, useSitecore } from '@sitecore-content-sdk/nextjs';
import { Button } from 'src/core/ui/button';
import { SitecoreLink } from 'src/core/atom/Link';

// Map BSWPrimaryBrandColor to internal BSWColor keys
const mapBSWPrimaryColorToInternal = (colorName?: BSWPrimaryBrandColor): BSWColor => {
  return colorName ? mapBrandColorToInternal(colorName) : 'primary';
};

const getBackgroundColorClass = (color: BSWColor): string => {
  const colorMap = {
    primary: 'bg-primary-a3', // BSW Blue
    secondary: 'bg-secondary-e1', // BSW Purple
    tertiary: 'bg-system-a1', // BSW Green
    quaternary: 'bg-system-b2', // BSW Red
  };
  return colorMap[color];
};

const getTextColorClass = (color: BSWColor): string => {
  const colorMap = {
    primary: 'text-primary-c1', // White text for blue background
    secondary: 'text-primary-c1', // White text for purple background
    tertiary: 'text-primary-c1', // White text for green background
    quaternary: 'text-primary-c1', // White text for red background
  };
  return colorMap[color];
};

// Helper function to map any brand color name to internal BSWColor
const mapBrandColorToInternal = (colorName: string): BSWColor => {
  const colorMap: Record<string, BSWColor> = {
    'BSW Blue': 'primary',
    'bsw-blue': 'primary',
    'BSW Purple': 'secondary',
    'bsw-purple': 'secondary',
    'BSW Green': 'tertiary',
    'bsw-green': 'tertiary',
    'BSW Red': 'quaternary',
    'bsw-red': 'quaternary',
  };

  return colorMap[colorName] || 'primary';
};

const getRandomColor = (): BSWColor => {
  // Use the existing brand color utility and map to internal color
  const randomBrandColor = getRandomBrandColor();
  return mapBrandColorToInternal(randomBrandColor);
};

const MidPageBannerContent: React.FC<MidPageBannerMoleculeProps> = ({
  fields,
  params,
  pageTitleBannerColor,
}) => {
  const [selectedColor, setSelectedColor] = useState<BSWColor>('primary');
  const [isClient, setIsClient] = useState(false);

  // Get Sitecore page context to detect editing mode
  const { page } = useSitecore();

  // Extract field values - no need for helper function, use same format as Title
  const titleValue = fields?.Title;
  const linkValue = fields?.CalltoActionLinkMain;

  useEffect(() => {
    setIsClient(true);

    // Priority logic: Page Title Banner > Content Author Selection > Random Color
    let colorToUse: BSWColor;

    if (pageTitleBannerColor) {
      // Priority 1: Page Title Banner color
      colorToUse = pageTitleBannerColor;
    } else if (params?.BackgroundColor) {
      // Priority 2: Content author selection - map BSW color name to internal key
      colorToUse = mapBSWPrimaryColorToInternal(params.BackgroundColor);
    } else {
      // Priority 3: Random color
      colorToUse = getRandomColor();
    }

    setSelectedColor(colorToUse);
  }, [pageTitleBannerColor, params?.BackgroundColor]);

  // Don't render until client-side to avoid hydration mismatch
  if (!isClient) {
    return null;
  }

  const backgroundColorClass = getBackgroundColorClass(selectedColor);
  const textColorClass = getTextColorClass(selectedColor);

  // Check if we have actual content (title text or link with href)
  const hasTitle = titleValue?.jsonValue?.value && titleValue.jsonValue.value.trim() !== '';
  const hasLink = linkValue?.jsonValue?.value?.href && linkValue.jsonValue.value.href.trim() !== '';
  const hasNoContent = !hasTitle && !hasLink;
  const isEditingMode = page?.mode?.isEditing || page?.mode?.isPreview;

  // Fix 1: Don't render any block on frontend when both fields are empty
  if (hasNoContent && !isEditingMode) {
    return null;
  }

  return (
    <section
      className={cn('w-full py-size-large', backgroundColorClass)}
      role="banner"
      aria-label="Mid page banner"
    >
      <div className="container mx-auto">
        <div
          className={cn(
            'flex items-center justify-between gap-size-medium',
            'flex-col md:flex-row', // Stack vertically on mobile, horizontal on desktop
            'text-center md:text-left' // Center text on mobile, left-align on desktop
          )}
        >
          {/* Left Area - Title - Always render in editing mode for editability */}
          {(hasTitle || isEditingMode) && (
            <div
              className={cn('rich-content-mid-page-banner flex-1 w-full md:w-auto', textColorClass)}
            >
              <RichText
                field={titleValue?.jsonValue || { value: '' }}
                className={cn(
                  'text-2xl font-sharp-sans-semibold font-semibold leading-[32px]',
                  'break-words hyphens-auto',
                  textColorClass
                )}
                editable={true}
              />
            </div>
          )}

          {/* Right Area - CTA Button - Always render in editing mode for editability */}
          {(hasLink || isEditingMode) && (
            <div
              className={cn(
                'w-full md:w-auto flex justify-center md:justify-end',
                'mt-size-medium md:mt-0' // Add margin top on mobile only
              )}
            >
              <Button
                asChild
                variant="outline"
                className={cn(
                  'bg-[#ffc342] text-[#364248] border-none hover:bg-[#ffc342]/90 hover:no-underline rounded-[4px] font-bold shadow-xl justify-center h-[44px] px-[16px] py-[8px] text-[14px] leading-[20px] min-w-[180px] flex items-center transition-all duration-200'
                )}
              >
                <SitecoreLink
                  field={linkValue?.jsonValue || { value: { href: '', text: '' } }}
                  editable={true}
                >
                  {linkValue?.jsonValue?.value?.text || 'Learn More'}
                </SitecoreLink>
              </Button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default MidPageBannerContent;
