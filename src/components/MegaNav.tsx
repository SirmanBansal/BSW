import { JSX, useEffect, useMemo, useState } from 'react';
import { useEditor } from 'src/hooks/useEditor';
import { useRouter } from 'next/router';
import { useIsClient } from 'src/hooks/useIsClient';
import { MegaNavProps, MeganavItem } from 'src/core/molecules/MegaNav/MegaNav.type';
import MobileNav from 'src/core/molecules/MegaNav/MobileNav';
import DesktopNav from 'src/core/molecules/MegaNav/DesktopNav';
import { cn } from 'src/core/lib/utils';
import SubSiteMegaNavMain from 'src/core/molecules/MegaNav/SubSite/SubSiteMegaNavMain';
import { Placeholder } from '@sitecore-content-sdk/nextjs';
import { useAppContext } from 'src/core/context/AppContext';

const MegaNavComponent = (props: MegaNavProps): JSX.Element | null => {
  const isEditing = useEditor();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { activeItem, setActiveItem } = useAppContext();
  const isClient = useIsClient();

  const dynamicPlaceholderKey = isEditing
    ? 'meganav-{*}'
    : `meganav-${props.params.DynamicPlaceholderId}`;
  // 'meganav-{*}';
  const allPlaceholders = props.rendering?.placeholders?.[dynamicPlaceholderKey] || [];

  const meganav = useMemo(() => {
    return allPlaceholders.filter(
      (item): item is MeganavItem =>
        typeof item === 'object' && item !== null && 'uid' in item && 'fields' in item
    );
  }, [allPlaceholders]);

  const tabPhKey = `meganav-${props.params.DynamicPlaceholderId}`;

  const handleItemChange = (uid: string) => {
    if (activeItem === uid) {
      setActiveItem('');
      if (typeof window !== 'undefined') {
        localStorage.removeItem('active-menu-item');
      }
    } else {
      setActiveItem(uid);
      if (typeof window !== 'undefined') {
        localStorage.setItem('active-menu-item', uid);
      }
    }
  };

  // Close on mobile menu open
  useEffect(() => {
    if (isMobileMenuOpen) {
      setActiveItem('');
    }
  }, [isMobileMenuOpen]);

  // Disable body scroll when mega menu is open (desktop) or mobile menu is open
  useEffect(() => {
    if (activeItem || isMobileMenuOpen) {
      // Store the current scroll position
      const scrollY = window.scrollY;

      // Disable scroll by setting overflow hidden and preserving scroll position
      document.body.style.position = 'fixed';
      document.body.style.top = `-${scrollY}px`;
      document.body.style.width = '100%';
      document.body.style.overflow = 'hidden';
    } else {
      // Re-enable scroll and restore scroll position
      const scrollY = document.body.style.top;
      document.body.style.position = '';
      document.body.style.top = '';
      document.body.style.width = '';
      document.body.style.overflow = '';

      // Restore scroll position
      if (scrollY) {
        window.scrollTo(0, parseInt(scrollY || '0') * -1);
      }
    }

    // Cleanup function to ensure scroll is re-enabled
    return () => {
      document.body.style.position = '';
      document.body.style.top = '';
      document.body.style.width = '';
      document.body.style.overflow = '';
    };
  }, [activeItem, isMobileMenuOpen]);

  // Close on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (activeItem && !(event.target as Element).closest('.mega-nav-container')) {
        setActiveItem('');
      }
    };

    const handleEscapeKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveItem('');
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscapeKey);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscapeKey);
    };
  }, [activeItem]);

  const router = useRouter();

  useEffect(() => {
    const handleRouteChange = () => {
      setActiveItem('');
      setIsMobileMenuOpen(false);
    };

    router.events.on('routeChangeStart', handleRouteChange);

    return () => {
      router.events.off('routeChangeStart', handleRouteChange);
    };
  }, [router]);
  if (!isClient) return null;
  return (
    <>
      {!props.isSubsite ? (
        <>
          <DesktopNav
            props={props}
            meganav={meganav}
            activeItem={activeItem}
            setActiveItem={setActiveItem}
            isEditing={isEditing}
            handleItemChange={handleItemChange}
            tabPhKey={tabPhKey}
          />
          <MobileNav
            activeItem={activeItem}
            setActiveItem={setActiveItem}
            isMobileMenuOpen={isMobileMenuOpen}
            setIsMobileMenuOpen={setIsMobileMenuOpen}
            props={props}
            meganav={meganav}
            handleItemChange={handleItemChange}
            isEditing={isEditing}
            tabPhKey={tabPhKey}
          />
        </>
      ) : (
        <div className="w-full h-[var(--subsite-header-height)] bg-primary-c1 md:bg-primary-a2 ">
          <SubSiteMegaNavMain
            activeItem={activeItem}
            setActiveItem={setActiveItem}
            isMobileMenuOpen={isMobileMenuOpen}
            setIsMobileMenuOpen={setIsMobileMenuOpen}
            props={props}
            meganav={meganav}
            handleItemChange={handleItemChange}
            isEditing={isEditing}
            tabPhKey={tabPhKey}
          />
        </div>
      )}
    </>
  );
};

export const Default = (props: MegaNavProps): JSX.Element => {
  return (
    <div
      className={cn(
        'w-full h-[var(--header-height)] bg-primary-c1 shadow-[0_3px_3px_-2px_rgba(0,0,0,0.1)] mega-nav-container'
      )}
    >
      <MegaNavComponent {...props} />
    </div>
  );
};

export const SubSite = (props: MegaNavProps): JSX.Element => {
  return (
    <div className={cn('w-full  ')}>
      <div className={cn('w-full shadow-[0_3px_3px_-2px_rgba(0,0,0,0.1)] mega-nav-container')}>
        <MegaNavComponent {...props} isSubsite={true} />
        <div className="hidden md:block">
          <Placeholder name={'subsitenavigation-{*}'} rendering={props.rendering} />
        </div>
      </div>
    </div>
  );
};
