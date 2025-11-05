import * as React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { ChevronRight, ChevronDown } from 'lucide-react';

import { cn } from '../lib/utils';

// Add focus styles
if (typeof document !== 'undefined') {
  const styleId = 'breadcrumb-focus-styles';
  if (!document.getElementById(styleId)) {
    const style = document.createElement('style');
    style.id = styleId;
    style.textContent = `
      .breadcrumb-focus-style:focus {
        border-radius: rounded-default;
        box-shadow: 0 0 3px 3px var(--color-interaction-focus) !important;
        outline: none;
      }
    `;
    document.head.appendChild(style);
  }
}

const Breadcrumb = React.forwardRef<
  HTMLElement,
  React.ComponentPropsWithoutRef<'nav'> & {
    separator?: React.ReactNode;
  }
>(({ ...props }, ref) => <nav ref={ref} aria-label="breadcrumb" {...props} />);
Breadcrumb.displayName = 'Breadcrumb';

const BreadcrumbList = React.forwardRef<HTMLOListElement, React.ComponentPropsWithoutRef<'ol'>>(
  ({ className, ...props }, ref) => (
    <ol
      ref={ref}
      className={cn(
        'flex flex-wrap items-center gap-2.5 break-words text-sm sm:gap-2.5',
        className
      )}
      {...props}
    />
  )
);
BreadcrumbList.displayName = 'BreadcrumbList';

const BreadcrumbItem = React.forwardRef<HTMLLIElement, React.ComponentPropsWithoutRef<'li'>>(
  ({ className, ...props }, ref) => (
    <li ref={ref} className={cn('inline-flex items-center gap-2.5', className)} {...props} />
  )
);
BreadcrumbItem.displayName = 'BreadcrumbItem';

const BreadcrumbLink = React.forwardRef<
  HTMLAnchorElement,
  React.ComponentPropsWithoutRef<'a'> & {
    asChild?: boolean;
    isDropdown?: boolean;
  }
>(({ asChild, isDropdown = false, className, ...props }, ref) => {
  const Comp = asChild ? Slot : 'a';

  return (
    <Comp
      ref={ref}
      className={cn(
        'font-semibold text-primary-a2 text-sm leading-5 hover:text-primary-a3 hover:opacity-100',
        'focus:outline-none breadcrumb-focus-style',
        isDropdown ? 'decoration-dotted underline' : 'underline',
        className
      )}
      onFocus={props.onFocus}
      onBlur={props.onBlur}
      {...props}
    />
  );
});
BreadcrumbLink.displayName = 'BreadcrumbLink';

const BreadcrumbPage = React.forwardRef<HTMLSpanElement, React.ComponentPropsWithoutRef<'span'>>(
  ({ className, ...props }, ref) => (
    <span
      ref={ref}
      role="link"
      aria-disabled="true"
      aria-current="page"
      className={cn(
        'font-semibold text-primary-a2 text-sm leading-5',
        'focus:outline-none breadcrumb-focus-style',
        className
      )}
      onFocus={props.onFocus}
      onBlur={props.onBlur}
      {...props}
    />
  )
);
BreadcrumbPage.displayName = 'BreadcrumbPage';

const BreadcrumbSeparator = ({ children, className, ...props }: React.ComponentProps<'li'>) => (
  <li
    role="presentation"
    aria-hidden="true"
    className={cn('flex items-center', className)}
    {...props}
  >
    {children ?? <ChevronRight className="w-4 h-4 text-secondary-a8" />}
  </li>
);
BreadcrumbSeparator.displayName = 'BreadcrumbSeparator';

const BreadcrumbEllipsis = ({ className, ...props }: React.ComponentProps<'button'>) => (
  <button
    type="button"
    className={cn(
      'flex h-9 w-9 items-center justify-center text-primary-a2 hover:text-primary-a2 hover:opacity-100',
      'focus:outline-none breadcrumb-focus-style',
      'cursor-pointer',
      className
    )}
    onFocus={props.onFocus}
    onBlur={props.onBlur}
    {...props}
  >
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="12"
      height="4"
      viewBox="0 0 12 4"
      fill="none"
      className="w-3 h-1"
    >
      <path
        d="M5.99999 2.66668C6.36818 2.66668 6.66666 2.3682 6.66666 2.00001C6.66666 1.63182 6.36818 1.33334 5.99999 1.33334C5.6318 1.33334 5.33332 1.63182 5.33332 2.00001C5.33332 2.3682 5.6318 2.66668 5.99999 2.66668Z"
        stroke="currentColor"
        strokeWidth="1.33"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M10.6667 2.66668C11.0348 2.66668 11.3333 2.3682 11.3333 2.00001C11.3333 1.63182 11.0348 1.33334 10.6667 1.33334C10.2985 1.33334 9.99999 1.63182 9.99999 2.00001C9.99999 2.3682 10.2985 2.66668 10.6667 2.66668Z"
        stroke="currentColor"
        strokeWidth="1.33"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M1.33332 2.66668C1.70151 2.66668 1.99999 2.3682 1.99999 2.00001C1.99999 1.63182 1.70151 1.33334 1.33332 1.33334C0.965133 1.33334 0.666656 1.63182 0.666656 2.00001C0.666656 2.3682 0.965133 2.66668 1.33332 2.66668Z"
        stroke="currentColor"
        strokeWidth="1.33"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
    <span className="sr-only">More</span>
  </button>
);
BreadcrumbEllipsis.displayName = 'BreadcrumbElipssis';

/**
 * BreadcrumbDropdown component for dropdown-style breadcrumb items
 * Usage: <BreadcrumbDropdown onClick={handleDropdownClick}>Category</BreadcrumbDropdown>
 */
const BreadcrumbDropdown = React.forwardRef<
  HTMLButtonElement,
  React.ComponentPropsWithoutRef<'button'> & {
    asChild?: boolean;
  }
>(({ asChild, className, children, ...props }, ref) => {
  const Comp = asChild ? Slot : 'button';

  return (
    <Comp
      ref={ref}
      className={cn(
        'font-semibold text-primary-a2 text-sm leading-5 hover:text-primary-a3 hover:opacity-100',
        'focus:outline-none breadcrumb-focus-style',
        'decoration-dotted underline flex items-center gap-1',
        className
      )}
      onFocus={props.onFocus}
      onBlur={props.onBlur}
      {...props}
    >
      {children}
      <ChevronDown className="h-3 w-3" />
    </Comp>
  );
});
BreadcrumbDropdown.displayName = 'BreadcrumbDropdown';

export {
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbPage,
  BreadcrumbSeparator,
  BreadcrumbEllipsis,
  BreadcrumbDropdown,
};
