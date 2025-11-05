import { LinkField } from '@sitecore-content-sdk/nextjs';

// Constants for reference and non-Tailwind values
// Note: Tailwind classes are kept hardcoded for proper compilation and purging
export const EXTERNAL_LINK_INDICATORS = {
  TARGET_BLANK: '_blank',
  HTTP_PREFIX: 'http://',
  HTTPS_PREFIX: 'https://',
  MAILTO_PREFIX: 'mailto:',
  TEL_PREFIX: 'tel:',
} as const;

export const STYLES = {
  // Used for SVG fill (not Tailwind)
  ICON_FILL_COLOR: 'var(--color-bsw-blue)',
  // Reference values (Tailwind classes are hardcoded below)
  BORDER_COLOR: 'var(--color-secondary-a4)', // Used in: border-[#dddddd]
  TEXT_COLOR: 'var(--color-bsw-blue)', // Used in: text-[#007eb4]
} as const;

export const ARIA_LABELS = {
  EXTERNAL_LINK: 'External link',
  INTERNAL_LINK: 'Internal link',
} as const;

export const SVG_PROPS = {
  WIDTH: '14',
  HEIGHT: '11',
  VIEWBOX: '0 0 14 11',
  PATH_DATA: 'M10 0H6L11.5 5.5H2L0 8.5H11.5L6 14H10L17 7L10 0Z',
} as const;

/**
 * Represents a single link item in the IconizedLinkList component
 */
export interface LinkItem {
  field?: {
    link?: LinkField;
  };
}

/**
 * Props interface for the IconizedLinkList component
 * Contains all the fields, parameters, and rendering data from Sitecore
 */
export interface IconizedLinkListFields {
  fields?: {
    data?: {
      datasource?: {
        children?: {
          results?: LinkItem[];
        };
      };
    };
  };
  params?: {
    RenderingIdentifier?: string;
    styles?: string;
    FieldNames?: string;
  };
  rendering?: {
    componentName?: string;
  };
}

/**
 * Props interface for the IconizedLinkListItem component
 */
export interface IconizedLinkListItemProps {
  field?: LinkItem['field'];
  isLast?: boolean;
  isEditing?: boolean;
}
