import Link from 'next/link';
import React from 'react';
import { MegaNavButtontype } from './MegaNav.type';
import { cn } from 'src/core/lib/utils';

const MegaNavButtonSubSite = ({
  cta,
  displayName,
  isSubsite = false,
  ariaLabel,
  iconClassName,
}: {
  cta?: MegaNavButtontype;
  variant?: 'ghost' | 'outline' | 'default';
  size?: 'icon' | 'sm' | 'default' | 'lg';
  displayName?: string;
  icon?: React.ReactNode;
  isSubsite?: boolean;
  ariaLabel?: string;
  iconClassName?: string;
}) => {
  const { ButtonLink } = cta?.fields || {};
  const linkProps = ButtonLink?.value;
  const buttonContent = (
    <button
      className={`flex items-center ${displayName ? 'gap-2' : 'gap-0'} py-0.5 px-0  `}
      aria-label={ariaLabel}
    >
      <i className={cn('bsw-icon', iconClassName)} aria-hidden="true"></i>

      <span
        className={cn(
          'hidden md:block text-lg font-sharp-sans-bold leading-7',
          isSubsite ? 'text-primary-a2 md:text-primary-c1' : 'text-primary-a2'
        )}
      >
        {displayName}
      </span>
    </button>
  );

  if (linkProps?.href) {
    if (linkProps.linktype === 'external' || linkProps.target === '_blank') {
      return (
        <Link
          href={linkProps.href}
          target={linkProps.target || '_blank'}
          rel={linkProps.target === '_blank' ? 'noopener noreferrer' : undefined}
          className="inline-block"
        >
          {buttonContent}
        </Link>
      );
    } else {
      return <Link href={linkProps.href}>{buttonContent}</Link>;
    }
  }

  return buttonContent;
};

export default MegaNavButtonSubSite;
