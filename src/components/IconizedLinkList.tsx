import { JSX } from 'react';
import { SitecoreLink } from 'src/core/atom/Link';
import { cn } from 'src/core/lib/utils';
import { ENV, DEV_MESSAGES, getComponentDisplayName } from 'src/lib/constants/environment';
import { useEditor } from 'src/hooks/useEditor';
import {
  IconizedLinkListFields,
  IconizedLinkListItemProps,
  EXTERNAL_LINK_INDICATORS,
  STYLES,
  ARIA_LABELS,
  SVG_PROPS,
} from './types/IconizedLinkList.types';

// Helper function to determine if a link is external
const isExternalLink = (href: string, target?: string): boolean => {
  if (!href) return false;

  // Check if target="_blank" is set (CMS editors can mark links as external this way)
  if (target === EXTERNAL_LINK_INDICATORS.TARGET_BLANK) {
    return true;
  }

  // Check if it's an absolute URL (starts with http/https)
  if (
    href.startsWith(EXTERNAL_LINK_INDICATORS.HTTP_PREFIX) ||
    href.startsWith(EXTERNAL_LINK_INDICATORS.HTTPS_PREFIX)
  ) {
    return true;
  }

  // Check if it's a mailto or tel link
  if (
    href.startsWith(EXTERNAL_LINK_INDICATORS.MAILTO_PREFIX) ||
    href.startsWith(EXTERNAL_LINK_INDICATORS.TEL_PREFIX)
  ) {
    return true;
  }

  return false;
};

const IconizedLinkListItem = ({ field, isLast, isEditing }: IconizedLinkListItemProps) => {
  const linkField = field?.link;
  const href = linkField?.value?.href;
  const text = linkField?.value?.text;
  const target = linkField?.value?.target;
  const isExternal = href ? isExternalLink(href, target) : false;

  // Don't render if there's no link field at all
  if (!linkField) {
    return null;
  }

  // Show placeholder text only in editing mode, otherwise use actual text
  const displayText = isEditing ? text || 'Click to edit link text' : text;

  return (
    <div
      className={`box-border content-stretch flex flex-col items-start w-full border-t border-[var(--color-secondary-a4)] ${
        isLast ? 'border-b' : ''
      }`}
    >
      {/* Entire item is clickable */}
      {linkField && (
        <SitecoreLink
          field={linkField}
          className="box-border content-stretch flex items-center justify-between w-full pl-4 pr-2 py-2.5 leading-5 relative transition-colors duration-200 no-underline group min-w-0"
          target={target}
          rel={target === '_blank' ? 'noopener noreferrer' : undefined}
        >
          {/* Link text */}
          <div className="flex flex-col font-sharp-sans-bold font-bold justify-center leading-[0] not-italic relative flex-1 text-[var(--color-bsw-blue)] text-[14px] group-hover:text-[var(--color-secondary-a1)] transition-colors duration-200 pr-2 min-w-0 overflow-hidden">
            <span
              className="leading-[22px] font-sharp-sans-bold font-bold break-all group-hover:underline transition-all duration-200 hyphens-auto"
              style={{ wordBreak: 'break-word', overflowWrap: 'anywhere' }}
            >
              {displayText}
            </span>
          </div>

          {/* Link icon - always show, rotate for external links */}
          <div className="box-border content-stretch flex items-center justify-center p-px rounded-[20px] size-10 group-hover:bg-[var(--color-iconized-link-hover-bg)] group-hover:border group-hover:border-[var(--color-iconized-link-hover-border)] transition-all duration-200">
            <div className="flex items-center justify-center relative shrink-0">
              <div className="relative size-[18px]">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="17"
                  height="14"
                  viewBox="0 0 17 14"
                  fill="none"
                  className={`block max-w-none transition-all duration-200 ${
                    isExternal ? 'rotate-[-45deg]' : ''
                  }`}
                  role="img"
                  aria-label={isExternal ? ARIA_LABELS.EXTERNAL_LINK : ARIA_LABELS.INTERNAL_LINK}
                >
                  <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d={SVG_PROPS.PATH_DATA}
                    fill={STYLES.ICON_FILL_COLOR}
                    className="group-hover:fill-[var(--color-secondary-a1)] transition-all duration-200"
                  />
                </svg>
              </div>
            </div>
          </div>
        </SitecoreLink>
      )}
    </div>
  );
};

export const Default = ({ fields, params, rendering }: IconizedLinkListFields): JSX.Element => {
  const datasource = fields?.data?.datasource;
  const styles = params?.styles || '';
  const id = params?.RenderingIdentifier;
  const isEditing = useEditor();

  if (!datasource?.children?.results) {
    // In development, show a placeholder
    if (process.env.NODE_ENV === ENV.DEVELOPMENT) {
      // Generate user-friendly component display name
      const componentDisplayName = getComponentDisplayName(
        rendering?.componentName,
        params?.FieldNames
      );

      return (
        <section className="w-full py-size-large bg-gray-100 border-2 border-dashed border-gray-300">
          <div className="container mx-auto text-center">
            <p className="text-gray-600">
              {componentDisplayName}: {DEV_MESSAGES.NO_CONTENT}
            </p>
          </div>
        </section>
      );
    }
    return <div className={styles} id={id} />;
  }

  // Filter links based on editing mode
  const links = datasource.children.results.filter((element) => {
    const linkField = element?.field?.link;

    if (!linkField) {
      return false;
    }

    // In editing mode, show all links that have a link field (even if incomplete)
    if (isEditing) {
      return true;
    }

    // On front-end, only show links with both href and text
    const href = linkField?.value?.href;
    const text = linkField?.value?.text;
    return href && text;
  });

  if (links.length === 0) {
    // In development, show a placeholder
    if (process.env.NODE_ENV === ENV.DEVELOPMENT) {
      // Generate user-friendly component display name
      const componentDisplayName = getComponentDisplayName(
        rendering?.componentName,
        params?.FieldNames
      );

      return (
        <section className="w-full py-size-large bg-gray-100 border-2 border-dashed border-gray-300">
          <div className="container mx-auto text-center">
            <p className="text-gray-600">
              {componentDisplayName}: {DEV_MESSAGES.NO_CONTENT}
            </p>
          </div>
        </section>
      );
    }
    return <div className={styles} id={id} />;
  }

  return (
    <div className={cn('component iconized-link-list', styles)} id={id}>
      <div className="flex flex-col w-full">
        {links.map((element, index) => (
          <IconizedLinkListItem
            key={`${index}-${element.field?.link?.value?.href}`}
            field={element.field}
            isLast={index === links.length - 1}
            isEditing={isEditing}
          />
        ))}
      </div>
    </div>
  );
};
