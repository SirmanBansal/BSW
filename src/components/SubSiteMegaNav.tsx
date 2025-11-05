import { JSX, useEffect, useState, useRef, useCallback, useMemo } from 'react';
import { SitecoreImage } from 'src/core/atom/Images';
import { cn } from 'src/core/lib/utils';
import Link from 'next/link';
import { useRouter } from 'next/router';
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuList,
  NavigationMenuTrigger,
} from 'src/core/ui/navigation-menu';
import { Field, Placeholder, Text } from '@sitecore-content-sdk/nextjs';
import { MenuItems } from 'src/core/molecules/MegaNav/MenuItems';
import { useEditor } from 'src/hooks/useEditor';
import { useIsClient } from 'src/hooks/useIsClient';
import { useAppContext } from 'src/core/context/AppContext';
import { MeganavItem, SubSiteMegaNavProps } from 'src/core/molecules/MegaNav/MegaNav.type';
import SubPanel from 'src/core/molecules/MegaNav/SubSite/SubPanel';

export const Default = (props: SubSiteMegaNavProps): JSX.Element | null => {
  const isClient = useIsClient();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { activeSubMenu, setActiveSubMenu, setPanelTitle } = useAppContext();
  const [useRightPosition, setUseRightPosition] = useState<Record<string, boolean>>({});
  const dropdownRef = useRef<HTMLDivElement>(null);
  const menuItemRefs = useRef<Record<string, HTMLElement | null>>({});
  const handleItemChange = (uid: string) => {
    if (activeSubMenu === uid) {
      setActiveSubMenu('');
      setPanelTitle(''); // Clear panel title when closing
      if (typeof window !== 'undefined') {
        localStorage.removeItem('active-menu-item');
      }
    } else {
      setActiveSubMenu(uid);
      // Set panel title when opening
      const activeItemData = meganav.find((item: MeganavItem) => item.uid === uid);
      setPanelTitle(activeItemData?.fields?.MegaNavTitle?.value || '');
      if (typeof window !== 'undefined') {
        localStorage.setItem('active-menu-item', uid);
      }
    }
  };

  const isEditing = useEditor();
  const tabPhKey = `subsitemeganav-${props.params.DynamicPlaceholderId}`;

  const dynamicPlaceholderKey = isEditing
    ? 'subsitemeganav-{*}'
    : `subsitemeganav-${props.params.DynamicPlaceholderId}`;
  // 'subsitemeganav-{*}';
  const allPlaceholders = props.rendering?.placeholders?.[dynamicPlaceholderKey] || [];

  const meganav = useMemo(() => {
    return allPlaceholders.filter(
      (item: MeganavItem): item is MeganavItem =>
        typeof item === 'object' && item !== null && 'uid' in item && 'fields' in item
    );
  }, [allPlaceholders]);
  // Close on mobile menu open
  useEffect(() => {
    if (isMobileMenuOpen) {
      setActiveSubMenu('');
      setPanelTitle(''); // Clear panel title when mobile menu opens
    }
  }, [isMobileMenuOpen, setPanelTitle]);

  // Close on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (activeSubMenu && !(event.target as Element).closest('.mega-nav-container')) {
        setActiveSubMenu('');
        setPanelTitle(''); // Clear panel title when clicking outside
      }
    };

    const handleEscapeKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveSubMenu('');
        setPanelTitle(''); // Clear panel title when pressing escape
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscapeKey);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscapeKey);
    };
  }, [activeSubMenu]);

  const router = useRouter();

  useEffect(() => {
    const handleRouteChange = () => {
      setActiveSubMenu('');
      setPanelTitle(''); // Clear panel title on route change
      setIsMobileMenuOpen(false);
    };

    router.events.on('routeChangeStart', handleRouteChange);

    return () => {
      router.events.off('routeChangeStart', handleRouteChange);
    };
  }, [router]);

  // Memoized function to check if a specific item would overflow
  const checkItemOverflow = useCallback((itemUid: string): boolean => {
    if (typeof window === 'undefined') return false;

    const menuItemElement = menuItemRefs.current[itemUid];
    if (!menuItemElement) return false;

    const rect = menuItemElement.getBoundingClientRect();
    const viewportWidth = window.innerWidth;
    const dropdownMinWidth = 350; // min-w-[350px]
    const padding = 20;

    return rect.left + dropdownMinWidth + padding > viewportWidth;
  }, []);

  // Check overflow only for the active item when it changes
  useEffect(() => {
    if (activeSubMenu) {
      const shouldUseRight = checkItemOverflow(activeSubMenu);
      setUseRightPosition((prev) => ({
        ...prev,
        [activeSubMenu]: shouldUseRight,
      }));
    }
  }, [activeSubMenu, checkItemOverflow]);

  // Handle window resize with debouncing
  useEffect(() => {
    let timeoutId: NodeJS.Timeout;

    const handleResize = () => {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(() => {
        if (activeSubMenu) {
          const shouldUseRight = checkItemOverflow(activeSubMenu);
          setUseRightPosition((prev) => ({
            ...prev,
            [activeSubMenu]: shouldUseRight,
          }));
        }
      }, 150); // Debounce resize by 150ms
    };

    window.addEventListener('resize', handleResize);
    return () => {
      clearTimeout(timeoutId);
      window.removeEventListener('resize', handleResize);
    };
  }, [activeSubMenu, checkItemOverflow]);

  if (!isClient) return null;

  return (
    <>
      <div className="bsw-container bg-white">
        {/* Subsite mega nav Desktop */}
        <div className="  h-[var(--subsite-header-height)] hidden  md:block">
          <div className="flex items-center justify-between h-full gap-8">
            <div className="flex items-center justify-start gap-8 h-full">
              <Link
                href="/"
                className="flex justify-center items-center h-full cursor-pointer focus:outline-none focus:ring-2 focus:ring-primary-c1 focus:ring-offset-2 rounded-sm"
                aria-label="BSW Health Home Page"
              >
                <SitecoreImage field={props?.fields?.DesktopImage} className="h-[50px] w-[170px]" />
              </Link>
              <NavigationMenu
                className="flex-1 w-full h-full"
                role="navigation"
                aria-label="Main subsite navigation menu"
              >
                <NavigationMenuList className=" inline-flex h-[var(--subsite-header-height)] w-full gap-1 items-end justify-center [&_button]:!bg-transparent">
                  {meganav.map((item: MeganavItem) => {
                    const isActive = activeSubMenu === item.uid;
                    const title = item.fields?.MegaNavTitle;
                    return (
                      <>
                        <NavigationMenuItem
                          className="w-full relative"
                          key={item.uid}
                          ref={(el) => {
                            menuItemRefs.current[item.uid] = el;
                          }}
                        >
                          <NavigationMenuTrigger
                            onClick={() => handleItemChange(item?.uid || '')}
                            className={cn(
                              ' NavigationMenuTrigger inline-flex h-full w-full items-center px-4 py-3 justify-center whitespace-nowrap text-sm font-gt-maru-bold tracking-[0] transition-colors disabled:pointer-events-none disabled:opacity-50 relative',
                              isActive ? 'text-tertiary-d1' : 'text-tertiary-d1 '
                            )}
                            aria-current={isActive ? 'page' : undefined}
                            aria-haspopup="true"
                            aria-controls={`menu-panel-${item.uid}`}
                            aria-expanded={isActive}
                            aria-describedby={isActive ? `menu-panel-${item.uid}` : undefined}
                            id={`menu-trigger-${item.uid}`}
                          >
                            {title && <Text className="  mr-2" field={title as Field<string>} />}
                            <div
                              className={cn('header__link--marker subsite-marker', {
                                dashActive: isActive,
                              })}
                            ></div>
                          </NavigationMenuTrigger>
                          {isActive && (
                            <>
                              <div
                                className={cn(
                                  'hidden md:block fixed left-0 right-0 z-40  overflow-hidden bg-transparent'
                                )}
                                style={{
                                  top: '120px',
                                  height: activeSubMenu ? 'calc(100vh - 120px)' : '0',
                                  maxHeight: activeSubMenu ? 'calc(100vh - 120px)' : '0',
                                }}
                              >
                                <div
                                  className={cn(
                                    'hidden md:block fixed left-0 right-0 z-40  overflow-hidden bg-transparent'
                                  )}
                                  style={{
                                    top: '120px',
                                    height: activeSubMenu ? 'calc(100vh - 120px)' : '0',
                                    maxHeight: activeSubMenu ? 'calc(100vh - 120px)' : '0',
                                  }}
                                >
                                  {/* Background Overlay */}
                                  {activeSubMenu && (
                                    <div
                                      className="absolute inset-0 bg-black/50 z-10"
                                      onClick={() => setActiveSubMenu('')}
                                      aria-hidden="true"
                                    />
                                  )}
                                </div>
                              </div>

                              <div
                                ref={dropdownRef}
                                id={`menu-panel-${item.uid}`}
                                className={cn(
                                  'meganav-subsite-wrapper overflow-y-auto',
                                  'absolute top-[100%] bg-tertiary-b1 z-100 min-w-[350px] max-w-[600px]',
                                  'animate-slideDown opacity-0 animation-fill-forwards',
                                  useRightPosition[item.uid] ? 'right-0' : 'left-0'
                                )}
                                style={{
                                  animation: 'slideDown 0.3s ease-out forwards',
                                  maxHeight: activeSubMenu ? 'calc(100vh - 140px)' : '0',
                                }}
                                role="menu"
                                aria-labelledby={`menu-trigger-${item.uid}`}
                              >
                                <div className="meganav-conent meganavMenuSubsite px-6">
                                  <Placeholder
                                    key={activeSubMenu}
                                    name={tabPhKey}
                                    rendering={props.rendering}
                                  />
                                </div>
                              </div>
                            </>
                          )}
                        </NavigationMenuItem>
                      </>
                    );
                  })}
                </NavigationMenuList>
              </NavigationMenu>
              {isEditing && <Placeholder name={tabPhKey} rendering={props.rendering} />}
            </div>
          </div>
        </div>
        {/* Subsite mega nav Mobile */}

        <div className="block md:hidden py-4 flex flex-col justify-start items-start  ">
          <Link
            href="/"
            className="flex justify-center mb-[24px] items-center h-full cursor-pointer focus:outline-none focus:ring-2 focus:ring-primary-c1 focus:ring-offset-2 rounded-sm"
            aria-label="BSW Health Home Page"
          >
            <SitecoreImage field={props?.fields?.DesktopImage} className="h-full w-[170px] py-2" />
          </Link>
          <MenuItems meganav={meganav} handleItemChange={handleItemChange} theme={'subsiteMain'} />
        </div>
      </div>
      <SubPanel
        isVisible={!!activeSubMenu}
        onClose={() => setActiveSubMenu('')}
        activeItem={activeSubMenu}
        meganav={meganav}
        tabPhKey={tabPhKey}
        rendering={props.rendering}
        isEditing={isEditing}
        className="block md:hidden subsite-sub-menu-panel"
        zIndex="z-[51]"
        headerClassName="subsite-sub-menu-header"
        contentClassName="subsite-sub-menu-content"
      />
    </>
  );
};
