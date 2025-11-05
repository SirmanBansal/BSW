import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import { cn } from 'src/core/lib/utils';
import { SitecoreImage } from 'src/core/atom/Images';
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuList,
  NavigationMenuTrigger,
} from 'src/core/ui/navigation-menu';
import { Text } from '@sitecore-content-sdk/nextjs';
import { Field } from '@sitecore-content-sdk/nextjs';
import { Placeholder } from '@sitecore-content-sdk/nextjs';
import { MegaNavProps, MeganavItem } from './MegaNav.type';
import { X } from 'lucide-react';
import MegaNavButtonSubSite from './MegaNavButtonSubSite';

type Props = {
  props: MegaNavProps;
  meganav: MeganavItem[];
  activeItem: string;
  setActiveItem: (item: string) => void;
  isEditing: boolean;
  handleItemChange: (item: string) => void;
  tabPhKey: string;
};

const DesktopNav = ({
  props,
  meganav,
  activeItem,
  setActiveItem,
  handleItemChange,
  isEditing,
  tabPhKey,
}: Props) => {
  const navRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  // ✅ Close only when clicking completely outside nav + panel
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node;

      if (
        navRef.current &&
        panelRef.current &&
        !navRef.current.contains(target) &&
        !panelRef.current.contains(target)
      ) {
        setActiveItem('');
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [setActiveItem]);
  return (
    <>
      <div className="hidden h-full md:block">
        <div className="flex items-center justify-between h-full px-10 gap-8">
          <div className="flex items-center justify-start h-full">
            <Link href="/" className="flex justify-center items-center pr-6 h-full cursor-pointer">
              <SitecoreImage
                field={props?.fields?.DesktopImage}
                className="hidden lg:block h-[30px] w-[170px]"
              />
              <SitecoreImage field={props?.fields?.MobileImage} className="lg:hidden w-10 h-10" />
            </Link>

            <NavigationMenu
              className="flex-1 w-full h-full"
              role="navigation"
              aria-label="Main menu"
              ref={navRef}
            >
              <NavigationMenuList className=" inline-flex h-[var(--header-height)] w-full items-center gap-1 justify-center [&_button]:!bg-transparent">
                {meganav.map((item) => {
                  const isActive = activeItem === item.uid;
                  const title = item.fields?.MegaNavTitle;
                  return (
                    <NavigationMenuItem className="w-full h-full" key={item.uid}>
                      <NavigationMenuTrigger
                        onClick={() => handleItemChange(item?.uid || '')}
                        className={cn(
                          ' NavigationMenuTrigger inline-flex h-full w-full items-center px-4 py-3 justify-center whitespace-nowrap text-sm font-sharp-sans-semibold tracking-[0] transition-all disabled:pointer-events-none disabled:opacity-50 hover:text-primary-a3 relative',
                          isActive ? 'text-primary-a3' : 'text-primary-a2'
                        )}
                        aria-current={isActive ? 'page' : undefined}
                        aria-haspopup="true"
                        aria-controls={`menu-panel-${item.uid}`}
                        aria-expanded={isActive}
                      >
                        {title && <Text className="  mr-2" field={title as Field<string>} />}
                        <div
                          className={cn('header__link--marker', {
                            dashActive: isActive,
                          })}
                        ></div>
                      </NavigationMenuTrigger>
                    </NavigationMenuItem>
                  );
                })}
              </NavigationMenuList>
            </NavigationMenu>
          </div>
          <div className="flex items-center gap-[22px] main-meganav-buttons">
            {!activeItem ? (
              <>
                <MegaNavButtonSubSite
                  cta={props?.fields?.CTA?.[0]}
                  isSubsite={false}
                  ariaLabel="search page button text"
                  iconClassName="bsw-icon-search"
                />
                <MegaNavButtonSubSite
                  cta={props?.fields?.CTA?.[1]}
                  displayName={props?.fields?.CTA?.[1]?.fields?.ButtonLink?.value?.text}
                  isSubsite={false}
                  ariaLabel="login page button text"
                  iconClassName="bsw-icon-account"
                />
              </>
            ) : (
              <button
                className={cn(
                  'w-8 h-8 rounded-full border transition-all duration-200 ease-in-out flex items-center justify-center cursor-pointer',
                  'bg-white border-secondary-a4', // secondary-a4 = #dddddd by default
                  'hover:bg-secondary-b2 hover:!border-[var(--color-interaction-hover-border)]'
                )}
                onClick={() => setActiveItem('')}
                aria-label="Close menu"
              >
                <X className="h-4 w-4 text-gray-600" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Desktop Mega Menu Panel */}
      <div
        className={cn('hidden md:block fixed left-0 right-0 z-40  overflow-hidden bg-transparent')}
        style={{
          top: 'var(--header-height)',
          height: activeItem ? 'calc(100vh - var(--header-height))' : '0',
          maxHeight: activeItem ? 'calc(100vh - var(--header-height))' : '0',
        }}
        ref={panelRef}
      >
        {/* Background Overlay */}
        {activeItem && (
          <div
            className="absolute inset-0 bg-black/50 z-10"
            onClick={() => setActiveItem('')}
            aria-hidden="true"
          />
        )}

        {/* Inner Content — Apply Transition Here */}
        <div
          className={cn(
            'relative z-20 overflow-y-auto bg-white transform transition-all duration-500 ease-in-out',
            activeItem
              ? 'opacity-100 translate-y-0'
              : 'opacity-0 -translate-y-3 pointer-events-none'
          )}
          style={{
            // top: 'var(--header-height)',
            // height: activeItem ? 'calc(100vh - var(--header-height))' : '0',
            maxHeight: activeItem ? 'calc(100vh - var(--header-height))' : '0',
          }}
        >
          <div className="">
            <div className={cn(isEditing ? 'block' : 'block')}>
              <Placeholder key={activeItem} name={tabPhKey} rendering={props.rendering} />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default DesktopNav;
