/**
 * CTA (Call-to-Action) ATOM Component
 *
 * A comprehensive button component supporting 5 variants (Primary, Secondary, Link, Outline, Ghost)
 * with 3 icon positions (none, leading, trailing) and 4 states (default, hover, focus, disabled).
 *
 * @see ATOM-CTA-PROMPT.md for complete specifications
 */

import React, { forwardRef } from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from 'src/core/lib/utils';
import { SitecoreLink } from 'src/core/atom/Link';
import type {
  CTAProps,
  IconWrapperProps,
  ExtendedLinkFieldValue,
  AriaHasPopup,
} from 'src/core/atom/CTA/CTA.types';

// ========== Icon Wrapper Component ==========
const IconWrapper: React.FC<IconWrapperProps> = ({ icon, className, isExternal, iconColor }) => {
  if (!icon) return null;

  // If icon is a string, it's a BSW icon class name
  if (typeof icon === 'string') {
    // Check if it's already a bsw-icon class, otherwise prepend it
    const iconClass = icon.startsWith('bsw-icon-') ? icon : `bsw-icon-${icon}`;

    return (
      <i
        className={cn(
          iconClass,
          'inline-flex items-center justify-center',
          isExternal && 'transform rotate-45',
          iconColor,
          className
        )}
        style={iconColor && !iconColor.startsWith('text-') ? { color: iconColor } : undefined}
        aria-hidden="true"
      />
    );
  }

  // If icon is a React component
  return (
    <span
      className={cn(
        'inline-flex items-center justify-center',
        isExternal && 'transform rotate-45',
        iconColor,
        className
      )}
      style={iconColor && !iconColor.startsWith('text-') ? { color: iconColor } : undefined}
      aria-hidden="true"
    >
      {icon}
    </span>
  );
};

// ========== CTA Variants with CVA ==========
const ctaVariants = cva(
  // Base styles applied to all CTAs
  [
    'inline-flex items-center justify-center',
    'rounded',
    'transition-all duration-200',
    'focus-visible:outline-none',
    'disabled:cursor-not-allowed disabled:opacity-50',
    'select-none',
  ],
  {
    variants: {
      variant: {
        // Primary: Solid yellow button
        primary: [
          'bg-primary-b2 text-primary-a2',
          'border border-primary-b2',
          'font-sharp-sans-bold font-bold',
          'hover:bg-interaction-hover-bg hover:border-primary-b2',
          'active:bg-interaction-active-bg active:border-interaction-active-border',
          'focus:shadow-[0_0_3px_3px_var(--color-interaction-focus)]',
          'disabled:bg-secondary-a5 disabled:text-secondary-a3 disabled:border-secondary-a5',
        ],
        // Secondary: Light yellow button
        secondary: [
          'bg-secondary-b1 text-primary-a2',
          'border border-secondary-b1',
          'font-sharp-sans-bold font-bold',
          'hover:bg-interaction-hover-bg hover:border-primary-b2',
          'active:bg-interaction-active-bg active:border-interaction-active-border',
          'focus:shadow-[0_0_3px_3px_var(--color-interaction-focus)]',
          'disabled:bg-white disabled:text-secondary-a3 disabled:border-secondary-a4',
        ],
        // Link: Text-based link
        link: [
          'bg-transparent text-primary-a3',
          'border border-transparent',
          'font-sharp-sans-bold font-bold',
          'hover:text-primary-a2',
          'active:text-primary-a3-hover',
          'focus:shadow-[0_0_3px_3px_var(--color-interaction-focus)]',
          'disabled:text-secondary-a3',
          'p-0 min-h-0',
        ],
        // Outline: Outlined for dark backgrounds
        outline: [
          'bg-transparent text-primary-c1',
          'border-2 border-primary-c1',
          'font-sharp-sans-bold font-bold',
          'hover:bg-secondary-b2 hover:text-primary-a2 hover:border-primary-b1',
          'active:bg-interaction-active-bg active:border-interaction-active-border',
          'focus:shadow-[0_0_3px_3px_var(--color-interaction-focus)] focus:bg-white focus:text-primary-a2',
          'disabled:border-secondary-a3 disabled:text-secondary-a3',
        ],
        // Ghost: Minimal white button
        ghost: [
          'bg-primary-c1 text-primary-a2',
          'border border-primary-c1',
          'font-sharp-sans-bold font-bold',
          'hover:bg-secondary-b2 hover:text-primary-a2 hover:border-primary-b1',
          'active:bg-secondary-b2 active:border-secondary-b2',
          'focus:shadow-[0_0_3px_3px_var(--color-interaction-focus)] focus:bg-white focus:text-primary-a2',
          'disabled:bg-secondary-a5 disabled:text-secondary-a3 disabled:border-secondary-a6',
        ],
      },
      size: {
        small: 'px-size-small py-size-xsmall text-sm gap-size-xsmall',
        default: 'px-size-small py-size-xsmall text-sm gap-size-xsmall',
        large: 'px-size-large py-size-xsmall text-sm gap-size-xsmall',
      },
      iconOnly: {
        true: 'w-[44px] h-[44px] shrink-0 grow-0 rounded-full',
        false: '',
      },
      fullWidth: {
        true: 'w-full',
        false: 'w-auto',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'default',
      iconOnly: false,
      fullWidth: false,
    },
  }
);

// ========== Main CTA Component ==========
export const CTA = forwardRef<HTMLButtonElement | HTMLAnchorElement, CTAProps>(
  (
    {
      // Content
      text,

      // Link/Action
      field,
      href,
      target,
      rel,
      onClick,

      // Styling
      variant = 'primary',
      iconPosition = 'none',
      icon,
      iconColor,
      size = 'default',
      fullWidth = false,
      className,

      // State
      disabled = false,

      // Accessibility
      ariaLabel,
      ariaDescribedBy,
      ariaAttributes,

      // Advanced
      as,
      type = 'button',
      tabIndex,
    },
    ref
  ) => {
    // Extract href from field if provided
    const linkHref = field?.value?.href || href;
    const linkTarget = field?.value?.target || target;
    const linkText = field?.value?.text || text || '';

    // Extract icon class from Sitecore field (iconclass property)
    const fieldIconClass = (field?.value as ExtendedLinkFieldValue)?.iconclass;

    // Use icon from field if available, otherwise use icon prop
    const finalIcon = icon || fieldIconClass;

    // Determine if this is icon-only mode
    const isIconOnly = iconPosition === 'icon-only';

    // Determine if this should render as link or button
    const isLink = as === 'a' || (!as && (field || linkHref) && !disabled);

    // Check if external link for icon rotation
    const isExternal = Boolean(linkHref && linkTarget === '_blank');

    // Auto-set rel for external links
    const finalRel = rel || (isExternal ? 'noopener noreferrer' : undefined);

    // Determine if we should show icon
    const showIcon = (iconPosition !== 'none' && finalIcon) || isIconOnly;
    const hasLeadingIcon = showIcon && iconPosition === 'leading';
    const hasTrailingIcon = showIcon && iconPosition === 'trailing';

    // Combine classes
    const combinedClassName = cn(
      ctaVariants({ variant, size, iconOnly: isIconOnly, fullWidth }),
      className
    );

    // Common props for both button and link
    const commonProps = {
      className: combinedClassName,
      onClick: disabled ? undefined : onClick,
      'aria-label': ariaLabel,
      'aria-describedby': ariaDescribedBy,
      'aria-disabled': disabled,
      tabIndex: disabled ? -1 : tabIndex,
      ...ariaAttributes,
    };

    // Content to render inside button/link
    const content = (
      <>
        {isIconOnly ? (
          <>
            {/* Icon Only Mode */}
            <IconWrapper icon={finalIcon} isExternal={isExternal} iconColor={iconColor} />
            {/* Screen reader text for accessibility */}
            {linkText && <span className="sr-only">{linkText}</span>}
          </>
        ) : (
          <>
            {/* Leading Icon */}
            {hasLeadingIcon && (
              <IconWrapper icon={finalIcon} isExternal={false} iconColor={iconColor} />
            )}

            {/* Text Content */}
            {linkText && (
              <span className={cn('font-bold', variant === 'link' && 'hover:underline')}>
                {linkText}
              </span>
            )}

            {/* Trailing Icon */}
            {hasTrailingIcon && (
              <IconWrapper icon={finalIcon} isExternal={isExternal} iconColor={iconColor} />
            )}
          </>
        )}

        {/* Screen reader announcement for external links */}
        {isExternal && <span className="sr-only">(opens in new window)</span>}
      </>
    );

    // Render as link using SitecoreLink
    if (isLink) {
      // Create field object if we only have href
      const linkField = field || {
        value: {
          href: linkHref,
          text: linkText,
          target: linkTarget,
        },
      };

      // Extract specific aria attributes supported by SitecoreLink
      const ariaHaspopup = ariaAttributes?.['aria-haspopup'] as AriaHasPopup;
      const ariaExpanded =
        typeof ariaAttributes?.['aria-expanded'] === 'boolean'
          ? ariaAttributes['aria-expanded']
          : undefined;

      return (
        <SitecoreLink
          field={linkField}
          className={combinedClassName}
          onClick={onClick}
          target={linkTarget}
          rel={finalRel}
          aria-haspopup={ariaHaspopup}
          aria-expanded={ariaExpanded}
        >
          {content}
        </SitecoreLink>
      );
    }

    // Render as button
    return (
      <button
        ref={ref as React.Ref<HTMLButtonElement>}
        type={type}
        disabled={disabled}
        {...commonProps}
      >
        {content}
      </button>
    );
  }
);

CTA.displayName = 'CTA';

// ========== Export Variant Props Type ==========
export type CTAVariantProps = VariantProps<typeof ctaVariants>;
