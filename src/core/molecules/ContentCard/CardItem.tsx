import { LinkField, RichText, Text } from '@sitecore-content-sdk/nextjs';
import { JSX } from 'react';
import { cn } from 'src/core/lib/utils';
import { Card } from 'src/core/ui/card';
import { CardItemProps } from './ContentCard.type';
import { SitecoreImage } from 'src/core/atom/Images';
import ContentCardBtn from './ContentCardBtn';
import Link from 'next/link';

const CardItem = ({
  type,
  fields,
  CardOrientation,
  ImageOrder,
  headingTag,
  LinkType,
  HideImage,
  HideBorder,
  UseTitleAsLinkText,
  SwapImage,
  ShowHeadingArrow,
}: CardItemProps): JSX.Element => {
  const isVertical = CardOrientation === 'vertical';
  const isVerticalWide = CardOrientation === 'verticalwide';
  const isHorizontal = CardOrientation === 'horizontalequal';
  const isHorizontalFlex = CardOrientation === 'horizontalflex';
  const shouldRenderButton = LinkType !== 'Card';
  const hideImage = HideImage === '1';
  const hideBorder = HideBorder === '1';
  const useTitleAsLinkText = UseTitleAsLinkText === '1';
  const swapImage = SwapImage === '1';
  const showHeadingArrow = ShowHeadingArrow;
  const buttonComponent = shouldRenderButton ? (
    <ContentCardBtn
      CalltoActionLinkMain={fields?.CalltoActionLinkMain as LinkField}
      LinkType={LinkType}
      UseTitleAsLinkText={useTitleAsLinkText}
      titleText={fields?.Title?.value?.toString()}
    />
  ) : null;
  return (
    <Card
      className={cn(
        'content-stretch flex flex-col items-start justify-start relative size-full ',
        !hideBorder && 'outline outline-1 outline-offset-[-1px] outline-border'
      )}
    >
      <div
        className={cn('content-stretch flex w-full', {
          'gap-6': type !== 'relatedArticle',
          'flex-col md:items-start items-center': isVertical || isVerticalWide,
          'flex-col sm:flex-row sm:items-center sm:gap-6': isHorizontal,
        })}
      >
        {fields?.Image?.value && !hideImage && (
          <Link
            href={fields?.CalltoActionLinkMain?.value?.href || '#'}
            className={cn('group w-full  flex flex-col', {
              'flex-1 basis-1/2': isHorizontal,
            })}
          >
            <div
              className={cn('relative overflow-hidden', {
                'w-full order-2': (isVertical || isVerticalWide) && !swapImage,
                'w-full order-1': (isVertical || isVerticalWide) && swapImage,
                'flex-1 basis-1/2': isHorizontal,
                'flex-1 basis-3/12': isHorizontalFlex,
                'order-1': ImageOrder === 'right',
              })}
              style={isVerticalWide ? { aspectRatio: '21/9' } : undefined}
            >
              <SitecoreImage
                field={fields?.Image}
                className={cn(
                  'object-contain w-full h-full group-hover:scale-105 transition-transform duration-300',
                  {
                    'object-cover': isVerticalWide,
                    'object-cover aspect-[16/9]  md:h-[246px] ':
                      type === 'relatedArticle' && isVertical,
                    'object-cover aspect-[4/3] sm:aspect-[16/10] max-h-[550px]':
                      isVertical && type !== 'relatedArticle',
                    'object-cover aspect-[4/3]': isHorizontal,
                  }
                )}
              />
            </div>
          </Link>
        )}

        <div
          className={cn('flex flex-col w-full', {
            'flex-1 order-1': (isVertical || isVerticalWide) && !swapImage,
            'flex-1 order-2': (isVertical || isVerticalWide) && swapImage,
            'basis-1/2 gap-4': isHorizontal,
            'basis-3/4 gap-4': isHorizontalFlex,
          })}
        >
          <div
            className={cn('', {
              'flex flex-col gap-2': type !== 'relatedArticle',
              // 'gap-1': type !== 'relatedArticle',
              ' flex flex-col flex-1 p-size-medium gap-4': type === 'relatedArticle',
            })}
          >
            {fields?.Title?.value && (
              <Link href={fields.CalltoActionLinkMain?.value?.href || '#'} className="group">
                <Text
                  tag={headingTag || 'h3'}
                  field={fields.Title}
                  className={cn(
                    'font-sharp-sans-bold text-primary-a3 group-hover:text-primary-a3-hover transition-colors duration-500 tracking-[0px]',
                    showHeadingArrow && 'bsw-icon-arrow-after',
                    type === 'relatedArticle'
                      ? 'text-xl leading-tight group-hover:underline'
                      : {
                          'text-xl md:text-2xl lg:text-2xl': isVertical || isHorizontal,
                        }
                  )}
                />
              </Link>
            )}

            {fields?.IntroText?.value && (
              <RichText
                field={fields.IntroText}
                className="font-sharp-sans-semibold text-secondary-a2 text-base leading-6 "
              />
            )}
            {(fields?.blogTag || fields?.blogDate) && (
              <div className="flex gap-2 items-center justify-start text-secondary-a2 text-sm leading-5">
                <RichText
                  field={fields.blogTag}
                  className={cn(
                    'font-sharp-sans-bold uppercase text-primary-a2',
                    type === 'relatedArticle' &&
                      'hover:underline hover:text-primary-a3-hover transition-colors duration-500 hover:cursor-pointer'
                  )}
                />
                {/* <RichText field={fields.blogDate} className="font-sharp-sans-semibold" /> */}
              </div>
            )}
          </div>
          {(isHorizontal || isHorizontalFlex || (!isVertical && !isVerticalWide)) &&
            shouldRenderButton && <div className="flex w-max">{buttonComponent}</div>}
        </div>

        {(isVertical || isVerticalWide) && shouldRenderButton && (
          <div className="flex order-3 w-full">{buttonComponent}</div>
        )}
      </div>
    </Card>
  );
};

export default CardItem;
