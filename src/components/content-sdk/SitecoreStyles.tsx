import client from 'lib/sitecore-client';
import { LayoutServiceData, HTMLLink } from '@sitecore-content-sdk/nextjs';

/**
 * Component to render `<link>` elements for Sitecore styles
 */
const SitecoreStyles = ({
  layoutData,
  enableStyles,
  enableThemes,
}: {
  layoutData?: LayoutServiceData;
  enableStyles?: boolean;
  enableThemes?: boolean;
}) => {
  // Return null if layoutData is not available (e.g., during static generation)
  if (!layoutData) {
    return null;
  }

  const headLinks = client.getHeadLinks(layoutData, { enableStyles, enableThemes });

  if (headLinks.length === 0) {
    return null;
  }

  return (
    <>
      {headLinks.map(({ rel, href }: HTMLLink) => (
        <link rel={rel} key={href} href={href} />
      ))}
    </>
  );
};

export default SitecoreStyles;
