import React, { useState, useEffect } from 'react';
import { PageTitleBannerProps } from './PageTitleBanner.type';
import { cn } from 'src/core/lib/utils';
import { Button } from 'src/core/ui/button';
import { SitecoreLink } from 'src/core/atom/Link';
import { Text, RichText, useSitecore } from '@sitecore-content-sdk/nextjs';
import { SitecoreImage } from 'src/core/atom/Images';
import {
  BSW_BRAND_COLORS,
  getRandomBrandColor,
  DEFAULT_BRAND_COLOR,
  FALLBACK_BRAND_COLOR,
  RANDOM_COLOR_VALUE,
} from 'src/lib/utils/brand-colors';
import tailwindConfig from '../../../../tailwind.config';

// CSS class constants
const MOBILE_CTA_PADDING_CLASS = 'pb-mobile-cta';

// Tailwind breakpoint constants
const DESKTOP_BREAKPOINT = parseInt(tailwindConfig.theme?.extend?.screens?.md || '992px');

interface GradientBannerProps extends PageTitleBannerProps {
  headerTag: string;
}

const GradientBanner: React.FC<GradientBannerProps> = ({ fields, params }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isScrollingDown, setIsScrollingDown] = useState(false);
  const [lastScrollY, setLastScrollY] = useState(0);

  // Initialize selectedColor based on params to prevent flash
  const getInitialColor = (): keyof typeof BSW_BRAND_COLORS => {
    const gradientColor = params?.GradientColor;
    if (gradientColor === RANDOM_COLOR_VALUE) {
      return getRandomBrandColor();
    } else if (gradientColor && gradientColor in BSW_BRAND_COLORS) {
      return gradientColor as keyof typeof BSW_BRAND_COLORS;
    }
    return DEFAULT_BRAND_COLOR;
  };

  const [selectedColor, setSelectedColor] = useState<keyof typeof BSW_BRAND_COLORS>(
    getInitialColor()
  );
  const { page } = useSitecore();
  const isEditing = page.mode.isEditing;

  const {
    Image,
    Title,
    Category,
    IntroText,
    LocationDetails,
    LinkText,
    LinkUrl,
    CalltoActionLinkMain,
    CalltoActionLinkSecondary,
  } = fields || {};
  const hasCTA = !!(CalltoActionLinkMain?.value?.href || CalltoActionLinkSecondary?.value?.href);
  const hasTwoCTAs = !!(
    CalltoActionLinkMain?.value?.href && CalltoActionLinkSecondary?.value?.href
  );

  // Update gradient color when params change (for editing mode or dynamic updates)
  useEffect(() => {
    const gradientColor = params?.GradientColor;
    const newColor =
      gradientColor === RANDOM_COLOR_VALUE
        ? getRandomBrandColor()
        : gradientColor && gradientColor in BSW_BRAND_COLORS
        ? (gradientColor as keyof typeof BSW_BRAND_COLORS)
        : DEFAULT_BRAND_COLOR;

    // Only update if the color actually changed to prevent unnecessary re-renders
    if (newColor !== selectedColor) {
      setSelectedColor(newColor);
    }
  }, [params?.GradientColor, selectedColor]);

  // Handle scroll behavior with throttling to prevent fluctuation
  useEffect(() => {
    let ticking = false;

    const updateScrollState = () => {
      const scrollTop = window.scrollY;

      // Check if we're on desktop (using Tailwind's md breakpoint)
      const isDesktop = window.innerWidth >= DESKTOP_BREAKPOINT;

      // Desktop: immediate compact mode (no threshold)
      // Mobile: keep existing threshold behavior
      const shouldBeScrolled = isDesktop ? scrollTop > 0 : scrollTop > 100;

      // Track scroll direction for mobile CTA behavior (only for mobile/tablet)
      const scrollingDown = scrollTop > lastScrollY && scrollTop > 50;
      setIsScrollingDown(scrollingDown);
      setLastScrollY(scrollTop);

      // Only update if state actually needs to change
      if (shouldBeScrolled !== isScrolled) {
        setIsScrolled(shouldBeScrolled);
      }
    };

    const handleScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          updateScrollState();
          ticking = false;
        });
        ticking = true;
      }
    };

    const handleResize = () => {
      // Recalculate on resize to handle desktop/mobile transitions
      updateScrollState();
    };

    // Initial state check
    updateScrollState();

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleResize, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
    };
  }, [isScrolled, lastScrollY]);

  // Add bottom padding to body when mobile CTA is visible to prevent content overlap
  useEffect(() => {
    if (hasCTA && typeof window !== 'undefined') {
      const body = document.body;
      const shouldShowMobileCTA = !isScrollingDown || !isScrolled;

      if (shouldShowMobileCTA) {
        body.classList.add(MOBILE_CTA_PADDING_CLASS);
      } else {
        body.classList.remove(MOBILE_CTA_PADDING_CLASS);
      }

      // Cleanup on unmount
      return () => {
        body.classList.remove(MOBILE_CTA_PADDING_CLASS);
      };
    }
    return undefined;
  }, [hasCTA, isScrollingDown, isScrolled]);

  // Get gradient config with fallback
  const gradientConfig = BSW_BRAND_COLORS[selectedColor] || BSW_BRAND_COLORS[FALLBACK_BRAND_COLOR];
  // Adjust gradient width based on CTA count - more CTAs need more space
  const gradientPosition = hasTwoCTAs ? '65%' : hasCTA ? '70%' : '80%';
  // Adjust diagonal angle - less steep when compact (scrolled)
  const diagonalOffset = isScrolled ? '6%' : '12%';

  // Safety check - if gradientConfig is still undefined, return error boundary
  if (!gradientConfig) {
    return (
      <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
        <strong>Error:</strong> Unable to load gradient banner configuration.
      </div>
    );
  }

  return (
    <>
      {/* Spacer div to prevent content jump when banner becomes fixed */}
      {isScrolled && <div className="h-[100px]" />}
      <section
        className={cn('w-full transition-all duration-300 ease-in-out', {
          // Desktop: fixed positioning when compact, relative when normal
          'fixed top-0 left-0 right-0 z-50 h-[100px]': isScrolled,
          'relative min-h-auto': !isScrolled,
        })}
        style={{
          background: gradientConfig.gradient,
        }}
        role="banner"
        aria-label="Page title banner"
      >
        {/* Diagonal overlay for gradient separator effect - Always visible */}
        <div
          className="absolute inset-0 bg-white/10"
          style={{
            clipPath: `polygon(${gradientPosition} 0, 100% 0, 100% 100%, calc(${gradientPosition} - ${diagonalOffset}) 100%)`,
          }}
        />

        {/* Content Container */}
        <div className="container mx-auto px-6 lg:px:0 relative z-10 h-full">
          <div className="h-full">
            <div
              className={cn('flex h-full items-center', {
                'justify-between': isScrolled,
                'py-[24px] lg:py-[40px]': !isScrolled, // Add proper padding for normal state
              })}
            >
              {/* Left Content Area */}
              <div
                className={cn('transition-all duration-300 ease-in-out gradient-banner-content', {
                  'flex-1 max-w-2xl': isScrolled, // Smaller width when sticky to make room for CTAs
                  'flex-1 max-w-3xl': !isScrolled,
                })}
                style={{
                  transform: isScrolled ? 'scale(0.85)' : 'scale(1)', // Less aggressive scaling
                  transformOrigin: 'left center',
                }}
              >
                <div className="text-white">
                  {/* Category - Hidden when image is displayed on frontend */}
                  {Category && !isScrolled && (isEditing || Title?.value || !Image?.value?.src) && (
                    <Text
                      tag="div"
                      field={Category}
                      className="text-[14px] leading-[20px] font-bold mb-2 opacity-90 transition-opacity duration-300 text-white/80"
                      editable={isEditing}
                    />
                  )}

                  {/* Title - Always visible in editing mode, conditional in frontend */}
                  {(isEditing || Title?.value) && (
                    <Text
                      tag="h1"
                      field={Title}
                      className={cn(
                        'font-semibold leading-[1.2] transition-all duration-300 text-white drop-shadow-sm whitespace-pre-line',
                        {
                          'text-[24px] leading-[1.2]': isScrolled, // Smaller when sticky
                          'text-[30px] mb-2 leading-[1.2]': !isScrolled, // Match Figma design
                        }
                      )}
                      id="page-title"
                      editable={isEditing}
                    />
                  )}

                  {/* Image - Always visible in editing mode, conditional in frontend, only show if no title or in editing */}
                  {(isEditing || (!Title?.value && Image?.value?.src)) && (
                    <div
                      className={cn('transition-all duration-300 flex justify-start', {
                        'max-h-[60px]': isScrolled, // Smaller when sticky
                        'max-h-[120px]': !isScrolled, // Larger when not scrolled
                      })}
                    >
                      <SitecoreImage
                        field={Image}
                        className={cn('object-contain drop-shadow-sm object-left', {
                          'max-h-[60px]': isScrolled,
                          'max-h-[120px]': !isScrolled,
                        })}
                      />
                    </div>
                  )}

                  {/* Intro Text - Hidden when scrolled (except in editing mode) and hidden when image is displayed on frontend */}
                  {IntroText &&
                    (!isScrolled || isEditing) &&
                    (isEditing || Title?.value || !Image?.value?.src) && (
                      <div
                        className={cn(
                          'font-sharp-sans-semibold text-[16px] leading-[24px] font-semibold opacity-90 transition-opacity duration-300 text-white/90 max-w-2xl whitespace-pre-line richtext-content',
                          {
                            'opacity-0': isScrolled && !isEditing, // Hide when scrolled but not editing
                            'opacity-90': !isScrolled || isEditing, // Show when not scrolled or in editing mode
                          }
                        )}
                        aria-describedby="page-title"
                      >
                        <RichText
                          className="font-sharp-sans-semibold text-[16px] leading-[24px] font-semibold"
                          field={IntroText}
                          editable={isEditing}
                        />
                      </div>
                    )}

                  {/* Location Details - Hidden when scrolled */}
                  {LocationDetails && !isScrolled && (
                    <div className="flex flex-col gap-[8px] items-start">
                      <div className="flex gap-[8px] items-center">
                        <div className="w-[17.778px] h-[17.778px] flex items-center justify-center">
                          <svg
                            width="12"
                            height="15"
                            viewBox="0 0 12 15"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <path
                              d="M6 0C2.69 0 0 2.69 0 6C0 10.5 6 15 6 15S12 10.5 12 6C12 2.69 9.31 0 6 0ZM6 8.25C4.76 8.25 3.75 7.24 3.75 6C3.75 4.76 4.76 3.75 6 3.75C7.24 3.75 8.25 4.76 8.25 6C8.25 7.24 7.24 8.25 6 8.25Z"
                              fill="white"
                            />
                          </svg>
                        </div>
                        <Text
                          tag="span"
                          field={LocationDetails}
                          className="text-[16px] leading-[24px] font-semibold text-white"
                          editable={isEditing}
                        />
                      </div>
                    </div>
                  )}

                  {/* Link Button - Hidden when scrolled */}
                  {(LinkText || LinkUrl) && !isScrolled && (
                    <div className="flex gap-[8px] items-center h-[44px] py-[8px]">
                      {LinkUrl?.value?.href ? (
                        <SitecoreLink
                          field={LinkUrl}
                          className="flex gap-[8px] items-center text-white hover:text-white/80 transition-colors"
                        >
                          <Text
                            tag="span"
                            field={LinkText || { value: LinkUrl.value.text || 'Link' }}
                            className="text-[14px] leading-[20px] font-bold text-white"
                            editable={isEditing}
                          />
                          <div className="w-[24px] h-[24px] flex items-center justify-center">
                            <svg
                              width="12"
                              height="12"
                              viewBox="0 0 12 12"
                              fill="none"
                              xmlns="http://www.w3.org/2000/svg"
                            >
                              <path
                                d="M4.5 1.5L9 6L4.5 10.5"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            </svg>
                          </div>
                        </SitecoreLink>
                      ) : (
                        <div className="flex gap-[8px] items-center">
                          <Text
                            tag="span"
                            field={LinkText || { value: 'Link' }}
                            className="text-[14px] leading-[20px] font-bold text-white"
                            editable={isEditing}
                          />
                          <div className="w-[24px] h-[24px] flex items-center justify-center">
                            <svg
                              width="12"
                              height="12"
                              viewBox="0 0 12 12"
                              fill="none"
                              xmlns="http://www.w3.org/2000/svg"
                            >
                              <path
                                d="M4.5 1.5L9 6L4.5 10.5"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            </svg>
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>

              {/* Right CTA Area - Desktop - Horizontal layout (992px and above) */}
              {hasCTA && (
                <div
                  className={cn(
                    'hidden md:flex flex-shrink-0 transition-all duration-300 ease-in-out',
                    {
                      // Scrolled state - smaller, horizontal layout, positioned relative to content
                      'flex-row gap-2 ml-4': isScrolled,
                      // Normal state - horizontal layout with proper spacing, absolute positioned
                      'flex-row gap-[16px] absolute right-[24px] top-1/2 -translate-y-1/2':
                        !isScrolled,
                    }
                  )}
                  style={{
                    opacity: 1,
                    transform: isScrolled ? 'scale(0.85)' : 'scale(1) translateY(-50%)',
                  }}
                  role="group"
                  aria-label="Call to action buttons"
                >
                  {CalltoActionLinkMain?.value?.href && (
                    <Button
                      asChild
                      variant="default"
                      className={cn(
                        'bg-primary-b2 text-secondary-a1 hover:bg-primary-b2/90 hover:no-underline rounded font-bold shadow-xl justify-center h-11',
                        {
                          'px-4 py-2 text-sm leading-5 min-w-36': isScrolled,
                          'px-4 py-2 text-sm leading-5 min-w-44': !isScrolled,
                        }
                      )}
                    >
                      <SitecoreLink field={CalltoActionLinkMain}>
                        {CalltoActionLinkMain.value.text || 'Call to Book'}
                      </SitecoreLink>
                    </Button>
                  )}

                  {CalltoActionLinkSecondary?.value?.href && (
                    <Button
                      asChild
                      variant="outline"
                      className={cn(
                        'border-2 border-white bg-white/20 text-white hover:bg-white hover:text-[#364248] hover:no-underline rounded-[4px] font-bold backdrop-blur-sm justify-center h-[44px]',
                        {
                          'px-[16px] py-[8px] text-[14px] leading-[20px] min-w-[140px]': isScrolled,
                          'px-[16px] py-[8px] text-[14px] leading-[20px] min-w-[180px]':
                            !isScrolled,
                        }
                      )}
                    >
                      <SitecoreLink field={CalltoActionLinkSecondary}>
                        {CalltoActionLinkSecondary.value.text || 'Learn More'}
                      </SitecoreLink>
                    </Button>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Mobile CTA - Fixed bottom with scroll-based show/hide (991px and below) */}
        {hasCTA && (
          <div
            className={cn(
              'max-[991px]:flex hidden fixed bottom-0 left-0 right-0 z-50 transition-all duration-300 ease-in-out bg-white/95 backdrop-blur-sm border-t border-gray-200 p-4',
              {
                // Hide when scrolling down, show when scrolling up or at top
                'translate-y-full opacity-0': isScrollingDown && isScrolled,
                'translate-y-0 opacity-100': !isScrollingDown || !isScrolled,
              }
            )}
            role="group"
            aria-label="Mobile call to action buttons"
            aria-hidden={isScrollingDown && isScrolled}
          >
            <div className="flex flex-col gap-[12px] max-w-sm mx-auto">
              {CalltoActionLinkMain?.value?.href && (
                <Button
                  asChild
                  variant="default"
                  className={cn(
                    'bg-[#ffc342] text-[#364248] hover:bg-[#ffc342]/90 hover:no-underline rounded-[4px] font-bold shadow-xl justify-center h-[44px]',
                    {
                      'px-[16px] py-[8px] text-[14px] leading-[20px] min-w-[140px]': isScrolled,
                      'px-[16px] py-[8px] text-[14px] leading-[20px] min-w-[180px]': !isScrolled,
                    }
                  )}
                >
                  <SitecoreLink field={CalltoActionLinkMain}>
                    {CalltoActionLinkMain.value.text || 'Call to Book'}
                  </SitecoreLink>
                </Button>
              )}

              {CalltoActionLinkSecondary?.value?.href && (
                <Button
                  asChild
                  variant="outline"
                  className={cn(
                    'border-2 border-white bg-white/20 hover:bg-white hover:text-[#364248] hover:no-underline rounded-[4px] font-bold backdrop-blur-sm justify-center h-[44px]',
                    {
                      'px-4 py-2 text-sm leading-5 min-w-36': isScrolled,
                      'px-4 py-2 text-sm leading-5 min-w-44': !isScrolled,
                    }
                  )}
                >
                  <SitecoreLink field={CalltoActionLinkSecondary}>
                    {CalltoActionLinkSecondary.value.text || 'Learn More'}
                  </SitecoreLink>
                </Button>
              )}
            </div>
          </div>
        )}
      </section>
    </>
  );
};

export default GradientBanner;
