import React, { useState, useEffect } from 'react';
import { PageTitleBannerProps } from './PageTitleBanner.type';
import { Placeholder, useSitecore } from '@sitecore-content-sdk/nextjs';
import { Button } from 'src/core/ui/button';
import { SitecoreLink } from 'src/core/atom/Link';
import Link from 'next/link';
import { cn } from 'src/core/lib/utils';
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

interface PlaceholderBannerProps extends PageTitleBannerProps {
  headerTag?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
}

const PlaceholderBanner: React.FC<PlaceholderBannerProps> = ({ params, rendering, fields }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isScrollingDown, setIsScrollingDown] = useState(false);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [animationPlayed, setAnimationPlayed] = useState(false);
  const { page } = useSitecore();
  const isEditing = page?.mode?.isEditing;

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

  // Show CTAs from backend or single subscribe button
  const hasCTA = !!(
    fields?.CalltoActionLinkMain?.value?.href || fields?.CalltoActionLinkSecondary?.value?.href
  );
  const hasTwoCTAs = !!(
    fields?.CalltoActionLinkMain?.value?.href && fields?.CalltoActionLinkSecondary?.value?.href
  );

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

  // Add bottom padding to body when mobile CTA is visible
  useEffect(() => {
    if (hasCTA && typeof window !== 'undefined') {
      const body = document.body;
      const shouldShowMobileCTA = !isScrollingDown || !isScrolled;

      if (shouldShowMobileCTA) {
        body.classList.add(MOBILE_CTA_PADDING_CLASS);
      } else {
        body.classList.remove(MOBILE_CTA_PADDING_CLASS);
      }

      return () => {
        body.classList.remove(MOBILE_CTA_PADDING_CLASS);
      };
    }
    return undefined;
  }, [hasCTA, isScrollingDown, isScrolled]);

  // Update gradient color when params change
  useEffect(() => {
    const gradientColor = params?.GradientColor;
    const newColor =
      gradientColor === RANDOM_COLOR_VALUE
        ? getRandomBrandColor()
        : gradientColor && gradientColor in BSW_BRAND_COLORS
        ? (gradientColor as keyof typeof BSW_BRAND_COLORS)
        : DEFAULT_BRAND_COLOR;

    if (newColor !== selectedColor) {
      setSelectedColor(newColor);
    }
  }, [params?.GradientColor, selectedColor]);

  // Mark animation as played after it completes to prevent re-triggering
  useEffect(() => {
    // Animation completes after 1.4s (last element animates at 1.3s + 0.6s animation duration)
    const timer = setTimeout(() => {
      setAnimationPlayed(true);
    }, 2000); // 2 seconds to ensure all animations complete
    return () => clearTimeout(timer);
  }, []);

  // Get gradient config with fallback
  const gradientConfig = BSW_BRAND_COLORS[selectedColor] || BSW_BRAND_COLORS[FALLBACK_BRAND_COLOR];
  // Adjust gradient width based on CTA count
  const gradientPosition = hasTwoCTAs ? '65%' : hasCTA ? '70%' : '80%';
  // Adjust diagonal angle
  const diagonalOffset = isScrolled ? '6%' : '12%';

  // Safety check for gradient config
  if (!gradientConfig) {
    return (
      <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
        <strong>Error:</strong> Unable to load gradient banner configuration.
      </div>
    );
  }

  return (
    <>
      <section
        className={cn('w-full relative transition-all duration-300 ease-in-out', {
          // Compact state: reduced height, content scales down
          'h-[100px]': isScrolled,
          'min-h-auto': !isScrolled,
        })}
        style={{
          background: gradientConfig.gradient,
        }}
        role="banner"
        aria-label="Page title banner"
      >
        {/* Diagonal overlay for gradient separator effect */}
        <div
          className="absolute inset-0 bg-white/10"
          style={{
            clipPath: `polygon(${gradientPosition} 0, 100% 0, 100% 100%, calc(${gradientPosition} - ${diagonalOffset}) 100%)`,
          }}
        />

        {/* Content Container */}
        <div className="container mx-auto px-6 lg:px-0 relative z-10 h-full">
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
                  'animation-complete': animationPlayed, // Prevent re-animation on scroll
                })}
                style={{
                  transform: isScrolled ? 'scale(0.85)' : 'scale(1)', // Less aggressive scaling
                  transformOrigin: 'left center',
                }}
              >
                <div className="text-white w-full">
                  <div className="richtext-content w-full [&_.component]:text-left [&_.component-content]:text-left [&_svg]:w-full [&_svg]:max-w-none [&_svg]:enable-background-[new_0_0_800_250] [&_svg]:isolation-auto [&_.richtext-content]:m-0 [&_.richtext-content]:inline-block [&_svg]:!m-0 [&_svg]:!max-h-none">
                    <Placeholder
                      name={`PlaceholderBlogVariant-${params?.DynamicPlaceholderId || '*'}`}
                      rendering={rendering}
                      editable={isEditing}
                      componentName="PageTitleBanner"
                    />
                  </div>
                </div>
              </div>

              {/* Right CTA Area - Desktop - Horizontal layout (992px and above) */}
              <div
                className={cn(
                  'hidden md:flex flex-shrink-0 transition-all duration-300 ease-in-out flex-row items-center',
                  {
                    // Scrolled state - smaller gap
                    'gap-2 ml-4': isScrolled,
                    // Normal state - larger gap
                    'gap-[16px] ml-auto': !isScrolled,
                  }
                )}
                style={{
                  transform: isScrolled ? 'scale(0.85)' : 'scale(1)',
                  transformOrigin: 'center center',
                }}
                role="group"
                aria-label="Call to action buttons"
              >
                {fields?.CalltoActionLinkMain?.value?.href ? (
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
                    <SitecoreLink field={fields.CalltoActionLinkMain}>
                      {fields.CalltoActionLinkMain.value.text || 'Call to Book'}
                    </SitecoreLink>
                  </Button>
                ) : (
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
                    <Link href="/subscribe">Subscribe</Link>
                  </Button>
                )}

                {fields?.CalltoActionLinkSecondary?.value?.href && (
                  <Button
                    asChild
                    variant="outline"
                    className={cn(
                      'border-2 border-white bg-white/20 text-white hover:bg-white hover:text-primary-a2 hover:no-underline rounded-[4px] font-bold backdrop-blur-sm justify-center h-[44px]',
                      {
                        'px-4 py-2 text-[14px] leading-5 min-w-[140px]': isScrolled,
                        'px-4 py-2 text-[14px] leading-5 min-w-[180px]': !isScrolled,
                      }
                    )}
                  >
                    <SitecoreLink field={fields.CalltoActionLinkSecondary}>
                      {fields.CalltoActionLinkSecondary.value.text || 'Learn More'}
                    </SitecoreLink>
                  </Button>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Mobile CTA - Fixed bottom with scroll-based show/hide (991px and below) */}
        <div
          className={cn(
            'max-[991px]:flex hidden fixed bottom-0 left-0 right-0 z-50 transition-all duration-300 ease-in-out bg-white/95 backdrop-blur-sm border-t border-gray-200 px-6 py-3',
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
          <div className="flex flex-col gap-3 w-full">
            {fields?.CalltoActionLinkMain?.value?.href ? (
              <Button
                asChild
                variant="default"
                className="w-full bg-primary-b2 text-primary-a2 hover:bg-primary-b2/90 hover:no-underline rounded-[4px] font-bold shadow-xl justify-center h-[44px] px-[16px] py-[8px] text-[14px] leading-[20px]"
              >
                <SitecoreLink field={fields.CalltoActionLinkMain}>
                  {fields.CalltoActionLinkMain.value.text || 'Call to Book'}
                </SitecoreLink>
              </Button>
            ) : (
              <Button
                asChild
                variant="default"
                className="w-full bg-primary-b2 text-primary-a2 hover:bg-primary-b2/90 hover:no-underline rounded-[4px] font-bold shadow-xl justify-center h-[44px] px-[16px] py-[8px] text-[14px] leading-[20px]"
              >
                <Link href="/subscribe">Subscribe</Link>
              </Button>
            )}

            {fields?.CalltoActionLinkSecondary?.value?.href && (
              <Button
                asChild
                variant="outline"
                className="w-full border-2 border-white bg-white/20 hover:bg-white hover:text-primary-a2 hover:no-underline rounded-[4px] font-bold backdrop-blur-sm justify-center h-[44px] px-[16px] py-[8px] text-[14px] leading-[20px]"
              >
                <SitecoreLink field={fields.CalltoActionLinkSecondary}>
                  {fields.CalltoActionLinkSecondary.value.text || 'Learn More'}
                </SitecoreLink>
              </Button>
            )}
          </div>
        </div>
      </section>
    </>
  );
};

export default PlaceholderBanner;
