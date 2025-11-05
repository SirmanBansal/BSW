import * as React from 'react';

export function useIsMobile() {
  const [isMobile, setIsMobile] = React.useState<boolean | undefined>(undefined);

  React.useEffect(() => {
    const mql = window.matchMedia('(max-width: 639px)'); // sm breakpoint - 1
    const onChange = () => {
      setIsMobile(window.innerWidth < 640); // sm breakpoint
    };
    mql.addEventListener('change', onChange);
    setIsMobile(window.innerWidth < 640); // sm breakpoint
    return () => mql.removeEventListener('change', onChange);
  }, []);

  return !!isMobile;
}

export function useIsTablet() {
  const [isTablet, setIsTablet] = React.useState<boolean | undefined>(undefined);

  React.useEffect(() => {
    // iPad range: 640px to 991px (mobile + iPad should have accordion)
    const mql = window.matchMedia(
      '(min-width: 640px) and (max-width: 991px)' // Between sm and md-1 breakpoints
    );
    const onChange = () => {
      setIsTablet(window.innerWidth >= 640 && window.innerWidth < 992); // Between sm and md breakpoints
    };
    mql.addEventListener('change', onChange);
    setIsTablet(window.innerWidth >= 640 && window.innerWidth < 992); // Between sm and md breakpoints
    return () => mql.removeEventListener('change', onChange);
  }, []);

  return !!isTablet;
}

export function useIsMobileOrTablet() {
  const [isMobileOrTablet, setIsMobileOrTablet] = React.useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      return window.innerWidth < 992;
    }
    return false;
  });

  React.useEffect(() => {
    // Mobile and iPad range: below 992px (mobile + iPad should have accordion)
    const checkSize = () => {
      const newValue = window.innerWidth < 992;
      setIsMobileOrTablet(newValue);
    };

    // Set initial value
    checkSize();

    // Use resize event for reliable updates at all breakpoints
    window.addEventListener('resize', checkSize);
    return () => window.removeEventListener('resize', checkSize);
  }, []);

  return isMobileOrTablet;
}
