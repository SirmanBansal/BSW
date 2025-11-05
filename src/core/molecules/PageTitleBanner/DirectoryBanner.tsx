import React, { useState, useEffect } from 'react';
import { PageTitleBannerProps } from './PageTitleBanner.type';
import { cn } from 'src/core/lib/utils';
import { SitecoreLink } from 'src/core/atom/Link';
import { SitecoreImage } from 'src/core/atom/Images';
import { Text, RichText, useSitecore } from '@sitecore-content-sdk/nextjs';
import { CTA } from 'src/core/atom/CTA/CTA';

interface DirectoryBannerProps extends PageTitleBannerProps {
  headerTag: string;
}

/**
 * DirectoryBanner Component
 *
 * A configurable banner for directory-style pages featuring:
 * - Decorative path styling with two types: Top-to-Right and Left-to-Right
 * - Optional image section
 * - Flexible text blocks with category, title, description
 * - Address/link field with icon
 * - Two configurable CTAs
 * - Responsive behavior with mobile sticky footer for CTAs
 * - WCAG 2.2 AA accessibility compliance
 */
const DirectoryBannerComponent: React.FC<DirectoryBannerProps> = ({ fields, params }) => {
  const { page } = useSitecore();
  const isEditing = page.mode.isEditing;
  const [isMobile, setIsMobile] = useState(false);

  const {
    Image,
    Title,
    Category,
    IntroText,
    // LinkText,
    // LinkUrl,
    CalltoActionLinkMain,
    CalltoActionLinkSecondary,
    // LocationDetails,
    BodyCssClass,
  } = fields || {};

  // Get parameters from CMS
  const pathSize = params?.PathSize || 'medium';
  const showLocation = params?.ShowLocation === '1';
  const showPathWithThreeStripes = params?.ShowPathWithThreeStripes === '1';
  // Get dynamic CSS class from BodyCssClass field, fallback to default
  const dynamicCssClass = BodyCssClass?.value || 'specialty-neuro';
  const staticAddress = {
    LinkUrl: {
      value: {
        href: 'https://www.google.com/maps/place/621%20N%20Hall%20St,%20Dallas,%20TX,%2075226',
        text: '621 N Hall St, Dallas, TX, 75226',
        target: '_blank',
      },
    },
    LinkText: {
      value: '621 N Hall St, Dallas, TX, 75226',
    },
  };

  // Detect mobile for sticky footer
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 992);
    };

    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Check if image exists and is valid
  const hasValidImage = () => {
    if (!Image?.value) return false;
    const hasSrc =
      Image.value.src && Image.value.src !== '' && !Image.value.src.includes('/-/media/');
    return !!(hasSrc || Image.value.id || Image.value.alt);
  };

  const imageExists = hasValidImage();

  // Check if CTAs exist
  const hasCTAs = CalltoActionLinkMain?.value?.href || CalltoActionLinkSecondary?.value?.href;

  // Render path decoration based on Figma design
  const renderPath = () => {
    return (
      <>
        {/* Top horizontal path with diagonal end (red) */}
        {showPathWithThreeStripes ? <div className="directory-path-horizontal-top"></div> : null}

        {/* Vertical path section (red) */}
        <div className="directory-path-vertical"></div>

        {/* Top corner cap (dark) - where horizontal meets vertical */}
        <div
          className={`${
            !showPathWithThreeStripes
              ? 'directory-path-corner-top-three-stripes'
              : 'directory-path-corner-top'
          }`}
        ></div>

        {/* Bottom corner transition (dark) - where vertical meets bottom horizontal */}
        <div className="directory-path-corner-bottom"></div>
      </>
    );
  };

  // Render category with optional icon
  const renderCategory = () => {
    if (!Category?.value) return null;

    return (
      <Text
        tag="div"
        field={Category}
        className="font-sharp-sans-semibold font-semibold text-sm text-primary-a2"
        editable={isEditing}
      />
    );
  };

  // Render address/link field
  const renderAddressLink = () => {
    // Only show if ShowLocation is enabled and there's content to display
    if (!showLocation) return null;
    // if (!LinkUrl?.value?.href && !LocationDetails?.value) return null;

    return (
      <div className="flex items-center gap-2">
        {/* Location icon */}
        <div className="flex items-center justify-center flex-shrink-0">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="27"
            height="27"
            viewBox="0 0 27 27"
            fill="none"
          >
            <path
              fill-rule="evenodd"
              clip-rule="evenodd"
              d="M13.3333 13.3328C12.1111 13.3328 11.1111 12.3328 11.1111 11.1106C11.1111 9.88835 12.1111 8.88835 13.3333 8.88835C14.5556 8.88835 15.5556 9.88835 15.5556 11.1106C15.5556 12.3328 14.5556 13.3328 13.3333 13.3328ZM20 11.3328C20 7.29946 17.0556 4.4439 13.3333 4.4439C9.61112 4.4439 6.66668 7.29946 6.66668 11.3328C6.66668 13.9328 8.83335 17.3772 13.3333 21.4883C17.8333 17.3772 20 13.9328 20 11.3328ZM13.3333 2.22168C18 2.22168 22.2222 5.79946 22.2222 11.3328C22.2222 15.0217 19.2556 19.3883 13.3333 24.4439C7.41112 19.3883 4.44446 15.0217 4.44446 11.3328C4.44446 5.79946 8.66668 2.22168 13.3333 2.22168Z"
              fill="#364248"
            />
          </svg>
        </div>
        <div className="flex-1">
          {/* <div className="font-sharp-sans-semibold text-base text-primary-a2 cursor-pointer">
                    {'621 N Hall St, Dallas, TX, 75226'}
          </div> */}

          <SitecoreLink
            field={staticAddress.LinkUrl}
            className="font-sharp-sans-semibold text-base text-primary-a2 hover:underline transition-colors"
            target={staticAddress.LinkUrl.value.target}
            rel={
              staticAddress.LinkUrl.value.target === '_blank' ? 'noopener noreferrer' : undefined
            }
            aria-label={
              staticAddress.LinkText?.value ||
              staticAddress.LinkUrl.value.text ||
              'View location details'
            }
          >
            {staticAddress.LinkText?.value ||
              staticAddress.LinkUrl.value.text ||
              'A Link to the address. Link text goes here.'}
          </SitecoreLink>
        </div>
      </div>
    );
  };

  // Render CTAs for desktop/tablet
  const renderDesktopCTAs = () => {
    if (!hasCTAs || isMobile) return null;

    return (
      <div className="directory-banner-ctas">
        {CalltoActionLinkMain?.value?.href && (
          <CTA
            field={CalltoActionLinkMain}
            variant="primary"
            size="default"
            iconPosition="trailing"
            icon="arrow"
            aria-label={CalltoActionLinkMain.value.text || 'Primary action'}
          />
        )}
        {CalltoActionLinkSecondary?.value?.href && (
          <CTA
            field={CalltoActionLinkSecondary}
            variant="secondary"
            size="default"
            iconPosition="trailing"
            icon="arrow"
            aria-label={CalltoActionLinkSecondary.value.text || 'Secondary action'}
          />
        )}
      </div>
    );
  };

  // Render mobile sticky footer with CTAs
  const renderMobileFooter = () => {
    if (!hasCTAs || !isMobile || isEditing) return null;

    return (
      <div className="directory-banner-mobile-footer">
        <div className="directory-banner-mobile-ctas">
          {CalltoActionLinkMain?.value?.href && (
            <CTA
              field={CalltoActionLinkMain}
              variant="primary"
              size="default"
              fullWidth
              iconPosition="trailing"
              icon="arrow"
              aria-label={CalltoActionLinkMain.value.text || 'Primary action'}
            />
          )}
          {CalltoActionLinkSecondary?.value?.href && (
            <CTA
              field={CalltoActionLinkSecondary}
              variant="secondary"
              size="default"
              fullWidth
              iconPosition="trailing"
              icon="arrow"
              aria-label={CalltoActionLinkSecondary.value.text || 'Secondary action'}
            />
          )}
        </div>
      </div>
    );
  };

  return (
    <>
      <section
        className={cn('directory-banner', dynamicCssClass, `path-size-${pathSize}`, params?.Styles)}
        role="banner"
        aria-label="Page title banner with directory information"
      >
        {/* Path Decoration */}
        <div className="directory-path-container">{renderPath()}</div>

        {/* Main Content Container */}
        <div className="directory-banner-container">
          <div className="directory-banner-content">
            {/* Image Section (Optional) */}
            {imageExists && (
              <div className="directory-banner-image">
                <SitecoreImage
                  field={Image}
                  className="w-full h-full object-cover"
                  editable={isEditing}
                  loading="eager"
                  sizes="150px"
                  alt={Image?.value?.alt || Title?.value || 'Directory image'}
                />
              </div>
            )}

            {/* Text Section */}
            <div className="directory-banner-text">
              {/* Category Text */}
              {renderCategory()}

              {/* Page Title */}
              {Title && (
                <Text
                  tag="h1"
                  field={Title}
                  className="font-sharp-sans-semibold text-3xl font-semibold text-primary-a2"
                  id="page-title"
                  editable={isEditing}
                />
              )}

              {/* Description/Intro Text */}
              {IntroText && (
                <RichText
                  field={IntroText}
                  editable={isEditing}
                  className="richtext-content text-base [&_*]:font-sharp-sans-semibold [&_*]:leading-7 text-secondary-a2 p-0"
                  aria-describedby="page-title"
                />
              )}

              {/* Address/Link Field */}
              {renderAddressLink()}
            </div>

            {/* CTAs Section (Desktop/Tablet) */}
            {renderDesktopCTAs()}
          </div>

          {/* Bottom Green Path - positioned at bottom of container */}
          <div className="directory-banner-path-bottom">
            <div className="path-line-bottom-grow"></div>
            <div className="path-cap-bottom-right"></div>
          </div>
        </div>
      </section>

      {/* Mobile Sticky Footer with CTAs */}
      {renderMobileFooter()}
    </>
  );
};

export default DirectoryBannerComponent;
