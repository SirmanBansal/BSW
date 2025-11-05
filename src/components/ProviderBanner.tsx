import React, { JSX, useMemo, useEffect, useState } from 'react';
import { cn } from 'src/core/lib/utils';
import { ProviderBannerCombinedProps } from 'src/core/molecules/ProviderBanner/ProviderBanner.sitecore.types';
import type { ProviderContextData } from 'src/core/molecules/ProviderBanner/ProviderBanner.types';
import {
  useProviderData,
  useProviderDescription,
} from 'src/core/molecules/ProviderBanner/useProviderData';
import { useGradientBackground } from 'src/core/molecules/ProviderBanner/useGradientBackground';
import {
  useSupportingInfo,
  useSupportingInfoDisplay,
} from 'src/core/molecules/ProviderBanner/useSupportingInfo';
import {
  useProviderCTA,
  useProviderCTALayout,
} from 'src/core/molecules/ProviderBanner/useProviderCTA';
import { CTA } from 'src/core/atom/CTA';
import { SitecoreImage } from 'src/core/atom/Images';
import type { ImageField } from '@sitecore-content-sdk/nextjs';

export const Default = (props: ProviderBannerCombinedProps): JSX.Element => {
  const { fields, params } = props;
  // Check if we have API data or need to use Sitecore fields
  const hasApiData = fields.data?.contextItem;

  // Create fallback data for when API data is not available
  const fallbackData = useMemo(
    () => ({
      name: String(fields.CustomTitle?.value || 'Provider Name'),
      image: fields.CustomImage?.value?.src || '',
      // Only include properties that are actually used in the component
    }),
    [fields.CustomTitle?.value, fields.CustomImage?.value?.src]
  );

  // Always call hooks unconditionally
  const apiProviderData = useProviderData(fields.data?.contextItem || ({} as ProviderContextData));
  const apiDescription = useProviderDescription(apiProviderData);
  const apiCTA = useProviderCTA(apiProviderData);
  const apiSupportingInfo = useSupportingInfo(apiProviderData, params?.ShowSupportingInfo !== '0');

  // Use API data if available, otherwise use fallback data
  const providerData = hasApiData ? apiProviderData : fallbackData;
  const description = hasApiData
    ? apiDescription
    : String(fields.CustomDescription?.value || 'Healthcare Provider');

  // Conditional CTA logic: Only show CTA if provider is referable
  const shouldShowCTA = hasApiData ? apiProviderData.referable : false;
  const cta = shouldShowCTA ? (hasApiData ? apiCTA : null) : null;
  const supportingInfo = hasApiData ? apiSupportingInfo : [];

  // Check if secondary button should be shown (has contact number)
  const hasContactNumber = hasApiData
    ? apiProviderData.callCenterNumber?.trim() ||
      apiProviderData.locations?.some((location) => location.locationPhone?.trim())
    : false;
  const hasScheduling = hasApiData
    ? apiProviderData.hasScheduling && apiProviderData.openSchedulingAvailable
    : false;

  // Show "Call to Schedule" only when openSchedulingAvailable is false and contact number exists
  const showCallToSchedule = hasApiData
    ? !apiProviderData.openSchedulingAvailable && hasContactNumber
    : false;

  // Extract secondary CTA from Sitecore field (independent of providerReferable)
  const secondaryCTAField = fields.data?.contextItem?.providerSecondaryCTA?.jsonValue;
  const hasSecondaryCTA = secondaryCTAField?.value?.text?.trim() ? true : false;

  // Helper function to get the appropriate phone number
  const getContactNumber = () => {
    if (!hasApiData) return '';

    // First priority: callCenterNumber
    if (apiProviderData.callCenterNumber?.trim()) {
      return apiProviderData.callCenterNumber;
    }

    // Second priority: locationPhone from first location
    const firstLocationWithPhone = apiProviderData.locations?.find((location) =>
      location.locationPhone?.trim()
    );

    return firstLocationWithPhone?.locationPhone || '';
  };

  // Ultra-stable scroll functionality - maximum flicker prevention
  const [isSticky, setIsSticky] = useState(false);

  useEffect(() => {
    const threshold = 150; // Higher threshold for stability
    let ticking = false;

    const checkSticky = () => {
      const scrollY = window.scrollY;
      const isDesktop = window.innerWidth >= 992;

      // Ultra-massive hysteresis: 120px dead zone for zero flickering
      const upperThreshold = threshold;
      const lowerThreshold = threshold - 120;

      if (!isDesktop) {
        if (isSticky) setIsSticky(false);
        ticking = false;
        return;
      }

      // Only change state at clear boundaries
      if (!isSticky && scrollY > upperThreshold) {
        setIsSticky(true);
      } else if (isSticky && scrollY < lowerThreshold) {
        setIsSticky(false);
      }

      ticking = false;
    };

    const handleScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(checkSticky);
      }
    };

    const handleResize = () => {
      const isDesktop = window.innerWidth >= 992;
      if (!isDesktop && isSticky) {
        setIsSticky(false);
      }
    };

    // Initial check
    checkSticky();

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleResize, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
    };
  }, [isSticky]);

  const ctaLayout = useProviderCTALayout(cta, false, true);

  // Background configuration - handle both BackgroundColor and GradientColor params
  const backgroundColorParam = params?.BackgroundColor || params?.GradientColor;

  // For gradient separator positioning: use desktop CTA presence (mobile CTA doesn't affect banner layout)
  const hasDesktopCTA = cta && ctaLayout.showDesktopCTA;
  const gradientConfig = useGradientBackground(backgroundColorParam, !!hasDesktopCTA);

  // Supporting information display
  const supportingInfoDisplay = useSupportingInfoDisplay(supportingInfo);

  // Default placeholder image - using a data URL for a simple placeholder
  const defaultImage =
    'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTYwIiBoZWlnaHQ9IjE2MCIgdmlld0JveD0iMCAwIDE2MCAxNjAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIxNjAiIGhlaWdodD0iMTYwIiBmaWxsPSIjRjNGNEY2Ii8+CjxjaXJjbGUgY3g9IjgwIiBjeT0iNjAiIHI9IjI0IiBmaWxsPSIjOUI5QkEwIi8+CjxwYXRoIGQ9Ik00MCA5NkM0MCA4NS4yIDQ5LjIgNzYgNjAgNzZIOTBDMTAwLjggNzYgMTEwIDg1LjIgMTEwIDk2VjEyMEg0MFY5NloiIGZpbGw9IiM5QjlCQTAiLz4KPC9zdmc+';

  // Create ImageField object for SitecoreImage component
  const providerImageField: ImageField = hasApiData
    ? {
        value: {
          src: providerData.image || defaultImage,
          alt: `${providerData.name} - Healthcare Provider`,
          width: '160',
          height: '160',
        },
      }
    : fields.CustomImage || {
        value: {
          src: defaultImage,
          alt: 'Provider Image',
          width: '160',
          height: '160',
        },
      };

  // For true 45-degree angle: use transform skew approach
  // This will maintain exact 45 degrees regardless of screen size

  return (
    <>
      {/* Main Provider Banner - Edge to Edge */}
      <section
        id={params?.DynamicPlaceholderId || ''}
        className={cn('bg-section-light relative py-6', {
          'sticky top-0 z-50 shadow-lg': isSticky,
        })}
      >
        {/* Background Color Fill - Darker solid color for mobile, normal for desktop */}
        <div
          className="absolute inset-0"
          style={{
            background: `var(--color-${gradientConfig.variant})`,
          }}
        />

        {/* Darker overlay for mobile only */}
        <div
          className="absolute inset-0 sm:hidden"
          style={{
            background: `color-mix(in srgb, var(--color-${gradientConfig.variant}) 70%, black 30%)`,
          }}
        />

        {/* Hard Edge Diagonal Section at exact 45 degrees - From tablet (sm and above) */}
        <div className="hidden sm:block absolute inset-0 overflow-hidden">
          <div
            className="absolute inset-0"
            style={{
              background: `var(--provider-banner-shade, color-mix(in srgb, var(--color-${gradientConfig.variant}) 85%, black 15%))`,
              width: hasDesktopCTA ? '80%' : '70%',
              transformOrigin: 'top right',
              transform: 'skewX(-45deg)',
              position: 'absolute',
              right: hasDesktopCTA ? '-15%' : '-10%',
              top: 0,
              bottom: 0,
            }}
          />
        </div>

        {/* Content Container */}
        <div className="relative z-10 w-full bsw-container">
          {/* Mobile Layout (320-639px) - Vertical Stack with Image on Top */}
          <div className="flex flex-col gap-4 px-4 py-4 sm:hidden">
            {/* Provider Image - Top */}
            <div className="flex justify-start">
              <div
                className="relative overflow-hidden rounded-lg shadow-lg"
                style={{
                  display: 'flex',
                  width: '100px',
                  height: '100px',
                  flexDirection: 'column',
                  alignItems: 'flex-start',
                  aspectRatio: '1/1',
                }}
              >
                <SitecoreImage
                  field={providerImageField}
                  className="w-full h-full object-cover"
                  priority={false}
                />
              </div>
            </div>

            {/* Provider Information - Below Image */}
            <div className="text-left">
              <h1 className="font-sharp-sans-bold text-white text-3xl font-semibold leading-tight mb-2">
                {providerData.name}
              </h1>
              <p className="font-sharp-sans-book text-white  font-semibold text-lg leading-relaxed">
                {description}
              </p>
            </div>
          </div>

          {/* Tablet Layout (640-991px) - Horizontal with Image, NO CTA */}
          <div className="hidden sm:flex md:hidden items-center gap-6 px-6 py-6">
            {/* Provider Image */}
            <div className="flex-shrink-0">
              <div
                className="relative overflow-hidden rounded-lg shadow-lg"
                style={{
                  display: 'flex',
                  width: '100px',
                  height: '100px',
                  flexDirection: 'column',
                  alignItems: 'flex-start',
                  aspectRatio: '1/1',
                }}
              >
                <SitecoreImage
                  field={providerImageField}
                  className="w-full h-full object-cover"
                  priority={false}
                />
              </div>
            </div>

            {/* Provider Information */}
            <div className="flex-1 min-w-0">
              <h1 className="font-sharp-sans-bold text-white text-3xl font-semibold mb-2">
                {providerData.name}
              </h1>
              <p className="font-sharp-sans-book text-white  font-semibold text-lg leading-relaxed">
                {description}
              </p>
            </div>
          </div>

          {/* Desktop Layout (992px+) - Horizontal with CTA */}
          <div className="hidden md:flex items-center w-full">
            {/* Info Panel - Takes remaining space */}
            <div className="flex-1 flex items-center gap-8">
              {/* Provider Image - Hide when sticky on desktop */}
              {!isSticky && (
                <div
                  className="flex-shrink-0"
                  style={{
                    width: '150px',
                    height: '150px',
                  }}
                >
                  <div
                    className="relative overflow-hidden rounded-lg shadow-lg"
                    style={{
                      width: '150px',
                      height: '150px',
                    }}
                  >
                    <SitecoreImage
                      field={providerImageField}
                      className="w-full h-full object-cover"
                      priority={true}
                    />
                  </div>
                </div>
              )}

              {/* Provider Information */}
              <div className="flex-1 min-w-0">
                {/* Sticky Layout: Name left, Specialties right */}
                {isSticky && (
                  <div className="flex items-center w-full">
                    <h1 className="font-sharp-sans-semibold text-white text-xl font-semibold text-left flex-shrink-0 mr-8">
                      {providerData.name}
                    </h1>
                    <p className="font-sharp-sans-book text-white text-base leading-snug text-left font-semibold flex-1">
                      {description}
                    </p>
                  </div>
                )}

                {/* Normal Layout: Stacked vertically - Only render when not sticky */}
                {!isSticky && (
                  <div className="space-y-2">
                    {/* Provider Name and Credentials */}
                    <h1 className="font-sharp-sans-semibold text-white text-3xl text-left font-semibold">
                      {providerData.name}
                    </h1>

                    {/* Provider Description/Specialties */}
                    <p className="font-sharp-sans-book text-white leading-relaxed max-w-2xl text-left font-semibold text-lg">
                      {description}
                    </p>

                    {/* Supporting Information - Desktop (only shown when not sticky) */}
                    {supportingInfoDisplay.length > 0 && (
                      <div className="flex flex-wrap gap-x-6 gap-y-4 pt-4">
                        {supportingInfoDisplay.map((item) => (
                          <div key={item.id} className="flex items-center gap-2">
                            <span
                              className={cn(item.icon, 'text-sm', 'flex-shrink-0', {
                                'text-white opacity-80': item.id !== 'rating',
                                'text-primary-b1': item.id === 'rating',
                              })}
                            ></span>
                            <span className="font-sharp-sans-medium text-white opacity-80 text-xs font-semibold">
                              {item.displayValue}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>

            {/* Desktop CTA Container - Show if has secondary CTA or main CTA */}
            {(hasSecondaryCTA || (cta && ctaLayout.showDesktopCTA)) && (
              <div className="flex flex-shrink-0 self-stretch items-center">
                {/* CTA Container with gradient background */}
                <div className="flex items-center gap-4 px-6">
                  {/* Secondary CTA from Sitecore - Left side */}
                  {hasSecondaryCTA && secondaryCTAField && (
                    <CTA
                      field={secondaryCTAField}
                      variant="secondary"
                      size="small"
                      iconPosition={secondaryCTAField.value?.iconclass ? 'trailing' : 'none'}
                      ariaLabel={secondaryCTAField.value?.title || secondaryCTAField.value?.text}
                      className="whitespace-nowrap"
                    />
                  )}

                  {/* Primary Button */}
                  {cta && hasScheduling && (
                    <CTA
                      text={cta.text}
                      variant="primary"
                      size="small"
                      onClick={() => {
                        if (cta.url.startsWith('tel:')) {
                          window.location.href = cta.url;
                        } else {
                          window.open(cta.url, '_blank', 'noopener,noreferrer');
                        }
                      }}
                      ariaLabel={`${cta.text} for ${providerData.name}`}
                      className="whitespace-nowrap"
                    />
                  )}

                  {/* Call to Schedule Button - Only show if openSchedulingAvailable is false */}
                  {cta && showCallToSchedule && (
                    <CTA
                      text="Call to Schedule"
                      variant="primary"
                      size="large"
                      onClick={() => {
                        // Call the contact number
                        const contactNumber = getContactNumber();
                        if (contactNumber) {
                          window.location.href = `tel:${contactNumber}`;
                        }
                      }}
                      ariaLabel={`Call ${providerData.name} at ${getContactNumber()}`}
                      className="whitespace-nowrap"
                    />
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Mobile CTA - Fixed Bottom (Mobile and Tablet only) */}
      {(hasSecondaryCTA || cta) && (
        <div className="md:hidden">
          <div
            className={cn(
              'fixed',
              'bottom-0',
              'left-0',
              'right-0',
              'bg-white',
              'border-t',
              'border-gray-200',
              'px-4',
              'py-4',
              'shadow-lg',
              'z-50'
            )}
          >
            <div className="flex flex-col gap-3 w-full">
              {/* Secondary CTA from Sitecore - Top */}
              {hasSecondaryCTA && secondaryCTAField && (
                <CTA
                  field={secondaryCTAField}
                  variant="secondary"
                  size="small"
                  fullWidth
                  iconPosition={secondaryCTAField.value?.iconclass ? 'trailing' : 'none'}
                  ariaLabel={secondaryCTAField.value?.title || secondaryCTAField.value?.text}
                />
              )}

              {/* Mobile Call to Schedule Button - Only show if openSchedulingAvailable is false */}
              {cta && showCallToSchedule && (
                <CTA
                  text="Call to Schedule"
                  variant="primary"
                  size="small"
                  fullWidth
                  onClick={() => {
                    // Call the contact number
                    const contactNumber = getContactNumber();
                    if (contactNumber) {
                      window.location.href = `tel:${contactNumber}`;
                    }
                  }}
                  ariaLabel={`Call ${providerData.name} at ${getContactNumber()}`}
                />
              )}

              {/* Mobile Primary Button */}
              {cta && hasScheduling && (
                <CTA
                  text={cta.text}
                  variant="primary"
                  size="small"
                  fullWidth
                  onClick={() => {
                    if (cta.url.startsWith('tel:')) {
                      window.location.href = cta.url;
                    } else {
                      window.open(cta.url, '_blank', 'noopener,noreferrer');
                    }
                  }}
                  ariaLabel={`${cta.text} for ${providerData.name}`}
                />
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Default;
