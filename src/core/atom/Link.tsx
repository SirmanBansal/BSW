import React from 'react';
import { Link, LinkField } from '@sitecore-content-sdk/nextjs';

interface SitecoreLinkProps {
  field: LinkField;
  className?: string;
  children?: React.ReactNode;
  editable?: boolean;
  onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
  target?: string;
  rel?: string;
  'aria-haspopup'?: boolean | 'dialog' | 'menu' | 'listbox' | 'tree' | 'grid' | 'false' | 'true';
  'aria-expanded'?: boolean;
}

export const SitecoreLink: React.FC<SitecoreLinkProps> = ({
  field,
  className,
  children,
  editable,
  onClick,
  target,
  rel,
  ...props
}) => {
  // Check if this is a social media link
  const isSocialLink =
    field?.value?.href?.includes('facebook.com') ||
    field?.value?.href?.includes('instagram.com') ||
    field?.value?.href?.includes('linkedin.com') ||
    field?.value?.href?.includes('twitter.com') ||
    field?.value?.href?.includes('youtube.com');

  // Use provided target/rel or fallback to social link logic
  const finalTarget = target || (isSocialLink ? '_blank' : undefined);
  const finalRel = rel || (isSocialLink ? 'noopener noreferrer' : undefined);

  return (
    <Link
      field={field}
      className={className}
      target={finalTarget}
      rel={finalRel}
      editable={editable}
      onClick={onClick}
      {...props}
    >
      {children}
    </Link>
  );
};
