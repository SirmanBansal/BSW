/**
 * CTA (Call-to-Action) Component Type Definitions
 *
 * Supports 5 variants with 4 icon positions and 4 interaction states
 */

import { ReactNode } from 'react';
import { LinkField } from '@sitecore-content-sdk/nextjs';

/**
 * Extended Sitecore link field value with iconclass support
 */
export interface ExtendedLinkFieldValue {
  href?: string;
  text?: string;
  target?: string;
  title?: string;
  querystring?: string;
  anchor?: string;
  linktype?: string;
  id?: string;
  iconclass?: string; // BSW icon class name
}

/**
 * Available CTA variants
 */
export type CTAVariant = 'primary' | 'secondary' | 'link' | 'outline' | 'ghost';

/**
 * Icon positioning options
 */
export type IconPosition = 'none' | 'leading' | 'trailing' | 'icon-only';

/**
 * Button size options
 */
export type CTASize = 'small' | 'default' | 'large';

/**
 * Link target options
 */
export type LinkTarget = '_self' | '_blank' | '_parent' | '_top';

/**
 * ARIA haspopup attribute values
 * Indicates the availability and type of interactive popup element
 */
export type AriaHasPopup =
  | boolean
  | 'dialog'
  | 'menu'
  | 'listbox'
  | 'tree'
  | 'grid'
  | 'false'
  | 'true'
  | undefined;

/**
 * Main CTA component props
 */
export interface CTAProps {
  // ========== Content ==========
  /**
   * Text label displayed on the CTA (optional when iconPosition is 'icon-only')
   */
  text?: string;

  // ========== Link/Action ==========
  /**
   * Sitecore link field (preferred for Sitecore content)
   */
  field?: LinkField;

  /**
   * URL or path for navigation (fallback when field is not provided)
   */
  href?: string;

  /**
   * Link target attribute
   */
  target?: LinkTarget;

  /**
   * Link rel attribute (auto-set for external links)
   */
  rel?: string;

  /**
   * Click handler for custom actions
   */
  onClick?: (e: React.MouseEvent<HTMLElement>) => void;

  // ========== Styling ==========
  /**
   * Visual variant of the CTA
   */
  variant?: CTAVariant;

  /**
   * Icon position relative to text
   */
  iconPosition?: IconPosition;

  /**
   * Icon component or icon name
   * Can be a React component or string identifier for icon library
   */
  icon?: ReactNode | string;

  /**
   * Icon color (CSS color value or Tailwind color class)
   * Examples: 'text-primary-a3', '#007EB4', 'text-red-500'
   */
  iconColor?: string;

  /**
   * Size variant
   */
  size?: CTASize;

  /**
   * Make CTA full width of container
   */
  fullWidth?: boolean;

  /**
   * Additional CSS classes
   */
  className?: string;

  // ========== State ==========
  /**
   * Disable interaction
   */
  disabled?: boolean;

  // ========== Accessibility ==========
  /**
   * Accessible label for screen readers
   */
  ariaLabel?: string;

  /**
   * ID of element that describes this CTA
   */
  ariaDescribedBy?: string;

  /**
   * Additional ARIA attributes
   */
  ariaAttributes?: Record<string, string | boolean | undefined>;

  // ========== Advanced ==========
  /**
   * Force render as button or link
   * Auto-determined based on href if not specified
   */
  as?: 'button' | 'a';

  /**
   * Form-related attributes (when used as submit button)
   */
  type?: 'button' | 'submit' | 'reset';

  /**
   * Tab index for custom focus order
   */
  tabIndex?: number;
}

/**
 * Icon wrapper component props
 */
export interface IconWrapperProps {
  icon?: ReactNode | string;
  className?: string;
  isExternal?: boolean;
  iconColor?: string;
}
