import React from 'react';
import { PageTitleBannerProps } from './PageTitleBanner.type';
import { cn } from 'src/core/lib/utils';
import { SitecoreLink } from 'src/core/atom/Link';
import { SitecoreImage } from 'src/core/atom/Images';
import { Text, RichText, useSitecore } from '@sitecore-content-sdk/nextjs';
interface PathHalfWidthBannerProps extends PageTitleBannerProps {
  headerTag: string;
}

const PathHalfWidthBanner: React.FC<PathHalfWidthBannerProps> = ({ fields, params }) => {
  const { page } = useSitecore();
  const isEditing = page.mode.isEditing;

  const { Image, Title, Category, IntroText, LinkText, LinkUrl, BodyCssClass } = fields || {};

  // Get path size from params or default to medium
  const pathSize = params?.PathSize || 'large';

  // Check if image exists and is valid
  const hasValidImage = () => {
    if (!Image?.value) return false;
    const hasSrc =
      Image.value.src && Image.value.src !== '' && !Image.value.src.includes('/-/media/');
    return !!(hasSrc || Image.value.id || Image.value.alt);
  };

  const imageExists = hasValidImage();

  // Get dynamic CSS class from fields, fallback to default
  const dynamicCssClass = BodyCssClass?.value || 'orthogroup-hip';

  return (
    <section
      className={cn(
        dynamicCssClass,
        `path-size-${pathSize}`,
        'w-full relative bg-white overflow-hidden'
      )}
      role="banner"
      aria-label="Page title banner with path decoration"
    >
      {/* Main Content Container */}
      <div className="lg:container pl-6 lg:pl-0 lg:mx-auto">
        <div className="relative z-20 overflow-hidden">
          <div className="max-w-xl flex flex-col lg:flex-row items-stretch min-h-[356px] lg:min-h-48 py-6">
            {/* Left Section - Image */}
            {imageExists && (
              <div className="flex-shrink-0 mb-8 lg:mb-0 flex items-center">
                <div className="lg:ml-10 relative">
                  <SitecoreImage
                    field={Image}
                    className="w-[150px] h-[150px] object-cover rounded-full shadow-lg"
                    editable={isEditing}
                    loading="eager"
                    sizes="150px"
                  />
                </div>
              </div>
            )}

            {/* Center Section - Content */}
            <div
              className={cn('flex flex-col justify-center', {
                // With image: add left margin for 24px gap and right margin to clear the path
                'w-full lg:ml-6': imageExists,
                // Without image: full width but with right margin to clear the path
                'w-full': !imageExists,
              })}
            >
              <div className="max-w-2xl">
                {/* Category Text */}
                {Category && (
                  <Text
                    tag="div"
                    field={Category}
                    className="font-sharp-sans-semibold text-[14px] mb-2 leading-[20px] font-semibold text-primary-a2 capitalize tracking-wider"
                    editable={isEditing}
                  />
                )}

                {/* Page Title */}
                {Title && (
                  <Text
                    tag="h1"
                    field={Title}
                    className="font-sharp-sans-semibold text-[30px] mb-2 leading-[36px] text-primary-a2 font-semibold whitespace-pre-line"
                    id="page-title"
                    editable={isEditing}
                  />
                )}

                {/* Description (IntroText) */}
                {IntroText && (
                  <div
                    className="font-sharp-sans-normal richtext-content pr-3 text-[16px] mb-4 font-normal leading-[28px] text-secondary-a2 max-w-xl whitespace-pre-line"
                    aria-describedby="page-title"
                  >
                    <RichText field={IntroText} editable={isEditing} />
                  </div>
                )}

                {/* Optional Link with Icon */}
                {(LinkText || LinkUrl) && (
                  <div className="flex items-center pt-[12px]">
                    {LinkUrl?.value?.href ? (
                      <SitecoreLink
                        field={LinkUrl}
                        className="flex items-center gap-[10px] text-gray-700 hover:text-gray-900 transition-colors group"
                      >
                        {/* Location Icon */}
                        <div className="w-[18px] h-[18px] flex items-center justify-center flex-shrink-0">
                          <svg
                            width="14"
                            height="17"
                            viewBox="0 0 12 15"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                            aria-hidden="true"
                          >
                            <path
                              d="M6 0C2.69 0 0 2.69 0 6C0 10.5 6 15 6 15S12 10.5 12 6C12 2.69 9.31 0 6 0ZM6 8.25C4.76 8.25 3.75 7.24 3.75 6C3.75 4.76 4.76 3.75 6 3.75C7.24 3.75 8.25 4.76 8.25 6C8.25 7.24 7.24 8.25 6 8.25Z"
                              fill="currentColor"
                            />
                          </svg>
                        </div>
                        <Text
                          tag="span"
                          field={LinkText || { value: LinkUrl.value.text || 'View Location' }}
                          className="text-[14px] lg:text-[15px] leading-[20px] lg:leading-[22px] font-medium group-hover:underline"
                          editable={isEditing}
                        />
                      </SitecoreLink>
                    ) : (
                      <div className="flex items-center gap-[10px] text-gray-600">
                        <div className="w-[18px] h-[18px] flex items-center justify-center flex-shrink-0">
                          <svg
                            width="14"
                            height="17"
                            viewBox="0 0 12 15"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                            aria-hidden="true"
                          >
                            <path
                              d="M6 0C2.69 0 0 2.69 0 6C0 10.5 6 15 6 15S12 10.5 12 6C12 2.69 9.31 0 6 0ZM6 8.25C4.76 8.25 3.75 7.24 3.75 6C3.75 4.76 4.76 3.75 6 3.75C7.24 3.75 8.25 4.76 8.25 6C8.25 7.24 7.24 8.25 6 8.25Z"
                              fill="currentColor"
                            />
                          </svg>
                        </div>
                        <Text
                          tag="span"
                          field={LinkText || { value: 'Location' }}
                          className="text-[14px] lg:text-[15px] leading-[20px] lg:leading-[22px] font-medium"
                          editable={isEditing}
                        />
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>

            {/* Right Section Path */}
            <div aria-hidden="true">
              <div className="path-container">
                <div className="path-col pcol-1">
                  <div className="path-row prow-1">
                    <div className="path-cap pcap-1">
                      <div className="cap-fill"></div>
                      <div className="cap-flip"></div>
                    </div>
                    <div className="path-fill"></div>
                    <div className="path-cap pcap-2">
                      <div className="cap-fill"></div>
                      <div className="cap-flip"></div>
                    </div>
                  </div>
                  <div className="path-row prow-2">
                    <div className="path-cap pcap-1">
                      <div className="cap-fill"></div>
                      <div className="cap-flip"></div>
                    </div>
                    <div className="path-fill"></div>
                    <div className="path-cap pcap-2">
                      <div className="cap-fill"></div>
                      <div className="cap-flip"></div>
                    </div>
                  </div>
                  <div className="path-row prow-3">
                    <div className="path-cap pcap-1">
                      <div className="cap-fill"></div>
                      <div className="cap-flip"></div>
                    </div>
                    <div className="path-fill"></div>
                    <div className="path-cap pcap-2">
                      <div className="cap-fill"></div>
                      <div className="cap-flip"></div>
                    </div>
                  </div>
                  <div className="path-row prow-4">
                    <div className="path-cap pcap-1">
                      <div className="cap-fill"></div>
                      <div className="cap-flip"></div>
                    </div>
                    <div className="path-fill"></div>
                    <div className="path-cap pcap-2">
                      <div className="cap-fill"></div>
                      <div className="cap-flip"></div>
                    </div>
                  </div>
                </div>
                <div className="path-col pcol-2">
                  <div className="path-row prow-1">
                    <div className="path-cap pcap-1">
                      <div className="cap-fill"></div>
                      <div className="cap-flip"></div>
                    </div>
                    <div className="path-fill"></div>
                    <div className="path-cap pcap-2">
                      <div className="cap-fill"></div>
                      <div className="cap-flip"></div>
                    </div>
                  </div>
                  <div className="path-row prow-2">
                    <div className="path-cap pcap-1">
                      <div className="cap-fill"></div>
                      <div className="cap-flip"></div>
                    </div>
                    <div className="path-fill"></div>
                    <div className="path-cap pcap-2">
                      <div className="cap-fill"></div>
                      <div className="cap-flip"></div>
                    </div>
                  </div>
                  <div className="path-row prow-3">
                    <div className="path-cap pcap-1">
                      <div className="cap-fill"></div>
                      <div className="cap-flip"></div>
                    </div>
                    <div className="path-fill"></div>
                    <div className="path-cap pcap-2">
                      <div className="cap-fill"></div>
                      <div className="cap-flip"></div>
                    </div>
                  </div>
                  <div className="path-row prow-4">
                    <div className="path-cap pcap-1">
                      <div className="cap-fill"></div>
                      <div className="cap-flip"></div>
                    </div>
                    <div className="path-fill"></div>
                    <div className="path-cap pcap-2">
                      <div className="cap-fill"></div>
                      <div className="cap-flip"></div>
                    </div>
                  </div>
                </div>
                <div className="path-col pcol-3">
                  <div className="path-row prow-1">
                    <div className="path-cap pcap-1">
                      <div className="cap-fill"></div>
                      <div className="cap-flip"></div>
                    </div>
                    <div className="path-fill"></div>
                    <div className="path-cap pcap-2">
                      <div className="cap-fill"></div>
                      <div className="cap-flip"></div>
                    </div>
                  </div>
                  <div className="path-row prow-2">
                    <div className="path-cap pcap-1">
                      <div className="cap-fill"></div>
                      <div className="cap-flip"></div>
                    </div>
                    <div className="path-fill"></div>
                    <div className="path-cap pcap-2">
                      <div className="cap-fill"></div>
                      <div className="cap-flip"></div>
                    </div>
                  </div>
                  <div className="path-row prow-3">
                    <div className="path-cap pcap-1">
                      <div className="cap-fill"></div>
                      <div className="cap-flip"></div>
                    </div>
                    <div className="path-fill"></div>
                    <div className="path-cap pcap-2">
                      <div className="cap-fill"></div>
                      <div className="cap-flip"></div>
                    </div>
                  </div>
                  <div className="path-row prow-4">
                    <div className="path-cap pcap-1">
                      <div className="cap-fill"></div>
                      <div className="cap-flip"></div>
                    </div>
                    <div className="path-fill"></div>
                    <div className="path-cap pcap-2">
                      <div className="cap-fill"></div>
                      <div className="cap-flip"></div>
                    </div>
                  </div>
                </div>
                <div className="path-col pcol-4">
                  <div className="path-row prow-1">
                    <div className="path-cap pcap-1">
                      <div className="cap-fill"></div>
                      <div className="cap-flip"></div>
                    </div>
                    <div className="path-fill"></div>
                    <div className="path-cap pcap-2">
                      <div className="cap-fill"></div>
                      <div className="cap-flip"></div>
                    </div>
                  </div>
                  <div className="path-row prow-2">
                    <div className="path-cap pcap-1">
                      <div className="cap-fill"></div>
                      <div className="cap-flip"></div>
                    </div>
                    <div className="path-fill"></div>
                    <div className="path-cap pcap-2">
                      <div className="cap-fill"></div>
                      <div className="cap-flip"></div>
                    </div>
                  </div>
                  <div className="path-row prow-3">
                    <div className="path-cap pcap-1">
                      <div className="cap-fill"></div>
                      <div className="cap-flip"></div>
                    </div>
                    <div className="path-fill"></div>
                    <div className="path-cap pcap-2">
                      <div className="cap-fill"></div>
                      <div className="cap-flip"></div>
                    </div>
                  </div>
                  <div className="path-row prow-4">
                    <div className="path-cap pcap-1">
                      <div className="cap-fill"></div>
                      <div className="cap-flip"></div>
                    </div>
                    <div className="path-fill"></div>
                    <div className="path-cap pcap-2">
                      <div className="cap-fill"></div>
                      <div className="cap-flip"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PathHalfWidthBanner;
