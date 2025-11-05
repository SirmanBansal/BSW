import React from 'react';
import { PageTitleBannerProps } from './PageTitleBanner.type';
import { SitecoreImage } from 'src/core/atom/Images';
import { cn } from 'src/core/lib/utils';
import PageTitleContent from './PageTitleContent';
import { Placeholder } from '@sitecore-content-sdk/nextjs';
import type { ImageField } from '@sitecore-content-sdk/nextjs';

interface PlaceholderBannerProps extends PageTitleBannerProps {
  headerTag: string;
}

type BackgroundColor = 'bg-primary' | 'bg-secondary' | 'bg-tertiary';

const getBgColor = (styles?: string): BackgroundColor | undefined => {
  const match = styles?.match(/\bbg-[^\s]+/g)?.[0];
  return match as BackgroundColor | undefined;
};

const getPlaceholderWidth = (size?: string): string => {
  switch (size) {
    case 'Low':
      return 'lg:w-[30%]';
    case 'High':
      return 'lg:w-[70%]';
    case 'Medium':
    default:
      return 'lg:w-[50%]';
  }
};

const hasValidImage = (imageField: ImageField): boolean => {
  if (!imageField) return false;

  const hasValue = imageField?.value;
  const hasSrc = imageField?.value?.src;
  const hasMediaId = imageField?.value?.id;
  const hasAlt = imageField?.value?.alt;
  const srcIsValid = hasSrc && hasSrc !== '' && !hasSrc.includes('/-/media/');

  return !!(hasValue && (srcIsValid || hasMediaId || hasAlt));
};

const PlaceholderBanner: React.FC<PlaceholderBannerProps> = ({
  fields,
  params,
  rendering,
  headerTag,
}) => {
  const { Image } = fields || {};
  const [contentRef, setContentRef] = React.useState<HTMLDivElement | null>(null);
  const [imageHeight, setImageHeight] = React.useState<number>(0);
  const [contentHeight, setContentHeight] = React.useState<number>(0);

  React.useEffect(() => {
    if (!contentRef) return;
    const updateHeights = () => {
      setContentHeight(contentRef.scrollHeight);
      setImageHeight(contentRef.parentElement?.clientHeight || 0);
    };
    updateHeights();
    window.addEventListener('resize', updateHeights);
    return () => window.removeEventListener('resize', updateHeights);
  }, [contentRef]);

  const shouldAlignTop = contentHeight > imageHeight;
  const BackgroundColor = getBgColor(params?.styles);
  const ImageOrder = params?.ImageOrder || 'left';
  const CardOrientation = params?.CardOrientation || 'horizontal';
  const bannerKey = `bannercontent-${params?.DynamicPlaceholderId || ''}`;
  const hasPlaceholder = params?.FieldNames === 'MediaWithBackground';
  const imageExists = Image ? hasValidImage(Image) : false;
  const isCentered = params?.styles?.includes('position-center');
  const isLeft = params?.styles?.includes('position-left');
  const isRight = params?.styles?.includes('position-right');
  const isFullWidth = !hasPlaceholder || params?.FieldNames === 'Default';

  return (
    <section
      className={cn('w-full relative flex justify-center items-center overflow-hidden', {
        'lg:min-h-96': imageExists || BackgroundColor,
      })}
    >
      {imageExists && (
        <div className="absolute inset-0 z-0">
          <SitecoreImage
            field={Image}
            className="w-full h-full object-cover"
            priority
            fill
            alt="Background Image"
          />
        </div>
      )}

      {BackgroundColor && (
        <div
          className={cn('absolute inset-0 z-5', {
            'bg-primary': BackgroundColor === 'bg-primary',
            'bg-secondary': BackgroundColor === 'bg-secondary',
            'bg-tertiary': BackgroundColor === 'bg-tertiary',
          })}
          style={{
            opacity: imageExists ? 0.7 : 1,
          }}
        />
      )}

      <div
        className={cn('relative z-10 flex w-full h-full gap-10 bsw-container mx-auto', {
          'py-12 lg:px-12 px-4': imageExists || BackgroundColor,
          'py-6': !imageExists && !BackgroundColor,
          'flex-col items-center': isFullWidth,
          'flex-col lg:flex-row max-md:flex-col items-start': !isFullWidth,
          'text-center': isCentered,
          'text-left': isLeft && !isCentered,
          'text-right': isRight && !isCentered,
        })}
      >
        <div
          ref={setContentRef}
          className={cn(
            'flex flex-col z-20 max-w-full h-full',
            {
              'text-primary-foreground': BackgroundColor === 'bg-primary',
              'text-secondary-foreground': BackgroundColor === 'bg-secondary',
              'text-tertiary-foreground': BackgroundColor === 'bg-tertiary',
              'text-background': !BackgroundColor && imageExists,
              'text-card-foreground': !BackgroundColor && !imageExists,
              'items-start': !isCentered,
              'items-center': isCentered,
              'justify-start pt-0': shouldAlignTop,
              'justify-center': !shouldAlignTop,
              'basis-1/2': CardOrientation === 'horizontalflex' && !isFullWidth,
            },
            // Responsive order behavior
            'order-first', // Mobile & Tablet = first
            {
              // Desktop (lg 1200px+) logic based on ImageOrder
              'lg:order-last': ImageOrder === 'left' && !isFullWidth,
              'lg:order-first': ImageOrder !== 'left' && !isFullWidth,
              'lg:ml-auto': ImageOrder !== 'left',
            }
          )}
        >
          {((fields?.Title && fields.Title.value) || params?.DynamicPlaceholderId) && (
            <div
              className={cn('flex flex-col w-full', {
                'gap-8': (fields?.Title && fields.Title.value) || params?.DynamicPlaceholderId,
              })}
            >
              {fields?.Title && fields.Title.value && (
                <div className="[&_.mt-2.border-t.border-t-border]:border-0 [&_.ck-content_p]:!mb-0">
                  <PageTitleContent
                    fields={fields}
                    params={params}
                    rendering={rendering}
                    headerTag={headerTag}
                    isCentered={isCentered}
                    isLeft={isLeft}
                    isRight={isRight}
                  />
                </div>
              )}
              {params?.DynamicPlaceholderId && (
                <div className="w-full">
                  <Placeholder
                    name={`extendedcontentsection-${params?.DynamicPlaceholderId}`}
                    rendering={rendering}
                  />
                </div>
              )}
            </div>
          )}
        </div>

        {hasPlaceholder && !isFullWidth && (
          <div
            className={cn(
              'w-full lg:h-full relative flex items-center justify-center z-10',
              {
                [getPlaceholderWidth(params?.PlaceholderSize)]: true,
              },
              {
                'basis-1/2': CardOrientation === 'horizontalflex',
                'w-full': CardOrientation === 'vertical',
                'lg:ml-auto': ImageOrder !== 'left',
              }
            )}
          >
            <div
              className={cn('rounded-sm overflow-hidden [&_img]:w-full [&_video]:w-full w-full', {
                'basis-1/2': CardOrientation === 'horizontalflex',
                'w-full': CardOrientation === 'vertical',
                'bg-white p-[30px] ![color:var(--color-primary-a5)]':
                  params?.ShowPlaceholderBorder === '1',
              })}
            >
              <Placeholder name={bannerKey} rendering={rendering} />
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default PlaceholderBanner;
