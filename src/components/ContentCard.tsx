import { RichText, Text } from '@sitecore-content-sdk/nextjs';
import NextLink from 'next/link';
import { JSX } from 'react';
import { ContentCardFields } from 'src/core/molecules/ContentCard/ContentCard.type';
import { useEditor } from 'src/hooks/useEditor';
import { Card } from 'src/core/ui/card';
import { cn } from 'src/core/lib/utils';
import { SitecoreImage } from 'src/core/atom/Images';
import { CTA, type IconPosition, type CTAVariant, type CTASize } from 'src/core/atom/CTA';
import { Placeholder } from './PlaceholderCard';
import InteractiveCard from './InteractiveCard';

/**
 * ContentCard Component
 *
 * A flexible card component that supports multiple variants based on FieldNames parameter:
 * 1. Default - Standard card with configurable orientation and link type
 * 2. InteractiveCards - Enhanced card with hover effects, lift animation, and interactive overlay
 *
 * Features:
 * - Multiple card orientations (vertical, verticalwide, horizontalequal, horizontalflex)
 * - Configurable image placement and visibility
 * - Multiple link types (Card, Button, Text)
 * - Border customization
 * - Interactive hover effects (InteractiveCards variant)
 */

const ContentCard = (props: ContentCardFields): JSX.Element => {
  const {
    fields,
    params: {
      CardOrientation = 'vertical',
      ImageOrder,
      LinkType,
      HeaderTag: headingTag,
      HideImage,
      HideBorder,
      UseTitleAsLinkText,
      SwapImage,
      FieldNames,
      // Legacy (partial; only FlagIconStyle still used)
      FlagIconStyle,
      // New BE params
      PrimaryButtonVariantType,
      SecondaryButtonVariantType,
      PrimaryButtonIconPosition,
      SecondaryButtonIconPosition,
      PrimaryButtonSize,
      SecondaryButtonSize,
      SecondaryButtonIconName,
      FlagIconPosition,
      DefaultIconPosition,
      PrimaryButtonIconName,
    } = {},
  } = props;

  const isEditing = useEditor();
  const isInteractiveVariant = FieldNames === 'InteractiveCards';

  // If InteractiveCards variant, render InteractiveCard component
  if (isInteractiveVariant) {
    return <InteractiveCard {...props} />;
  }

  // Otherwise, render default card
  const hideImage = HideImage === '1';
  const hideBorder = HideBorder === '1';
  const useTitleAsLinkText = UseTitleAsLinkText === '1';
  const swapImage = SwapImage === '1';
  const shouldRenderButton = LinkType !== 'Card';
  const isVertical = CardOrientation === 'vertical' || CardOrientation === 'verticalwide';
  const isHorizontal =
    CardOrientation === 'horizontalequal' || CardOrientation === 'horizontalflex';
  const showFlagIcon = fields?.ShowFlagIcon?.value;
  const iconSize = fields?.IconSize?.value || '24px';
  const inverseBrandIcon = fields?.InverseBrandIcon?.value;
  // Support legacy FlagIconStyle and new FlagIconPosition
  const flagIconAboveContent = FlagIconStyle === '1' || FlagIconPosition === 'above';
  const flagIconInlineRight = FlagIconPosition === '1';
  const iconAboveTitle = DefaultIconPosition === '1';

  // Use CTA defaults and types directly per ATOM-CTA spec
  const primaryVariant: CTAVariant | undefined =
    (PrimaryButtonVariantType as CTAVariant) || 'primary';
  const secondaryVariant: CTAVariant = (SecondaryButtonVariantType as CTAVariant) || 'secondary';
  const primarySize: CTASize | undefined = (PrimaryButtonSize as CTASize) || 'default';
  const secondarySize: CTASize | undefined = (SecondaryButtonSize as CTASize) || 'default';
  const primaryIconPos: IconPosition | undefined =
    (PrimaryButtonIconPosition as IconPosition) || 'trailing';
  const secondaryIconPos: IconPosition | undefined =
    (SecondaryButtonIconPosition as IconPosition) || 'trailing';

  // Normalize icon names (arrow-right doesn't exist, use arrow instead)
  const primaryIconName =
    PrimaryButtonIconName === 'none' ? null : PrimaryButtonIconName || 'arrow';
  const secondaryIconName =
    SecondaryButtonIconName === 'none' ? null : SecondaryButtonIconName || 'arrow';

  const cardContent = (
    <section className="mx-auto">
      <Card
        className={cn('bsw-flex flex-col h-full', !hideBorder && 'border border-border rounded-lg')}
      >
        <div
          className={cn('flex w-full', {
            'flex-col': isVertical,
            'flex-col sm:flex-row sm:gap-6': CardOrientation === 'horizontalequal',
            'flex-col lg:flex-row lg:gap-6': CardOrientation === 'horizontalflex',
          })}
        >
          {fields?.Image?.value && !hideImage && (
            <div
              className={cn('relative overflow-hidden group', {
                'w-full': isVertical,
                'sm:w-1/2': CardOrientation === 'horizontalequal',
                'lg:w-1/3': CardOrientation === 'horizontalflex',
                'order-first':
                  (!isVertical && ImageOrder !== 'right') || (isVertical && !swapImage),
                'order-last': (!isVertical && ImageOrder === 'right') || (isVertical && swapImage),
              })}
            >
              <SitecoreImage
                field={fields.Image}
                className={cn(
                  'object-cover w-full h-full group-hover:scale-105 transition-transform duration-300',
                  {
                    'aspect-[16/9]': isVertical,
                    'aspect-[4/3]': isHorizontal,
                  }
                )}
                priority
              />
            </div>
          )}

          <div
            className={cn('flex flex-col p-6', {
              'sm:w-1/2': CardOrientation === 'horizontalequal',
              'lg:w-2/3': CardOrientation === 'horizontalflex',
              'order-first': (!isVertical && ImageOrder === 'right') || (isVertical && swapImage),
              'order-last': (!isVertical && ImageOrder !== 'right') || (isVertical && !swapImage),
              // When in last order (right position), align width from right
              'sm:ml-auto':
                !isVertical && ImageOrder !== 'right' && CardOrientation === 'horizontalequal',
              'lg:ml-auto':
                !isVertical && ImageOrder !== 'right' && CardOrientation === 'horizontalflex',
            })}
          >
            {/* Flag Icon - Default position: below image, aligned right */}
            {showFlagIcon &&
              fields?.FlagIcon?.value &&
              !flagIconAboveContent &&
              !flagIconInlineRight && (
                <div className={cn('flex-shrink-0 mb-2 ml-auto', inverseBrandIcon && 'filter')}>
                  <SitecoreImage
                    field={fields.FlagIcon}
                    className={`object-contain w-[${iconSize}] h-[${iconSize}]`}
                  />
                </div>
              )}

            {/* Flag Icon - Above content position (legacy) */}
            {showFlagIcon && fields?.FlagIcon?.value && flagIconAboveContent && (
              <div className={cn('flex-shrink-0 mb-2 ml-auto', inverseBrandIcon && 'filter')}>
                <SitecoreImage
                  field={fields.FlagIcon}
                  className={`object-contain w-[${iconSize}] h-[${iconSize}]`}
                />
              </div>
            )}

            {/* Icon - Above title when DefaultIconPosition = '1' */}
            {fields?.Icon?.value && iconAboveTitle && (
              <div className={cn('flex-shrink-0 mb-2', inverseBrandIcon && 'filter')}>
                {typeof fields.Icon.value === 'string' ? (
                  <i
                    className={cn(
                      fields.Icon.value.startsWith('bsw-icon-')
                        ? fields.Icon.value
                        : `bsw-icon-${fields.Icon.value}`
                    )}
                    style={{ fontSize: iconSize }}
                    aria-hidden="true"
                  />
                ) : (
                  (fields.Icon.value as unknown as React.ReactNode)
                )}
              </div>
            )}
            <div className={cn('flex items-center mb-4', flagIconInlineRight && 'justify-between')}>
              <div className="flex items-center gap-4">
                {/* Icon - Default position: inline left of title */}
                {fields?.Icon?.value && !iconAboveTitle && (
                  <div className={cn('flex-shrink-0', inverseBrandIcon && 'filter')}>
                    {typeof fields.Icon.value === 'string' ? (
                      <i
                        className={cn(
                          fields.Icon.value.startsWith('bsw-icon-')
                            ? fields.Icon.value
                            : `bsw-icon-${fields.Icon.value}`
                        )}
                        style={{ fontSize: iconSize }}
                        aria-hidden="true"
                      />
                    ) : (
                      (fields.Icon.value as unknown as React.ReactNode)
                    )}
                  </div>
                )}
                {fields?.Title?.value && (
                  <Text
                    tag={headingTag || 'h3'}
                    field={fields.Title}
                    className="font-sharp-sans-semibold text-2xl leading-8 text-primary-a2"
                  />
                )}
              </div>
              {/* Flag Icon - Inline right edge when FlagIconPosition = '1' */}
              {showFlagIcon && fields?.FlagIcon?.value && flagIconInlineRight && (
                <div
                  className={cn('flex-shrink-0', inverseBrandIcon && 'filter')}
                  style={{ width: iconSize, height: iconSize }}
                >
                  <SitecoreImage field={fields.FlagIcon} className="w-full h-full object-contain" />
                </div>
              )}
            </div>

            {fields?.IntroText?.value && (
              <div className="[&_p]:font-sharp-sans-semibold [&_p]:text-base [&_p]:leading-6 [&_p]:text-ex-text-secondary mb-6 [&_p]:text-secondary-a2 [&_ol]:list-inside [&_ul]:list-inside">
                <RichText field={fields.IntroText} />
              </div>
            )}

            {shouldRenderButton && (
              <div className="mt-auto flex flex-col gap-4">
                {fields?.CalltoActionLinkMain && (
                  <CTA
                    field={fields.CalltoActionLinkMain}
                    text={useTitleAsLinkText ? fields.Title?.value?.toString() : undefined}
                    variant={primaryVariant}
                    size={primarySize}
                    iconPosition={primaryIconPos}
                    icon={primaryIconName}
                    fullWidth
                    className="[&_span]:font-sharp-sans-bold [&_span]:text-sm [&_span]:leading-5 [&_i]:text-base"
                  />
                )}
                {fields?.CalltoActionLinkSecondary?.value?.href && (
                  <CTA
                    field={fields.CalltoActionLinkSecondary}
                    variant={secondaryVariant}
                    size={secondarySize}
                    iconPosition={secondaryIconPos}
                    icon={secondaryIconName}
                    fullWidth
                    className="[&_span]:font-sharp-sans-bold [&_span]:text-sm [&_span]:leading-5 [&_i]:text-base"
                  />
                )}
              </div>
            )}
          </div>
        </div>
      </Card>
    </section>
  );

  return LinkType === 'Card' && fields?.CalltoActionLinkMain?.value?.href && !isEditing ? (
    <NextLink href={fields.CalltoActionLinkMain.value.href}>{cardContent}</NextLink>
  ) : (
    cardContent
  );
};

export const Default = ContentCard;
export const InteractiveCards = ContentCard;
export { Placeholder };
