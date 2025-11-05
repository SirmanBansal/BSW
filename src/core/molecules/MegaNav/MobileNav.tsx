import React from 'react';
import { cn } from 'src/core/lib/utils';
import { SitecoreImage } from 'src/core/atom/Images';
import { Placeholder } from '@sitecore-content-sdk/nextjs';
import { MobileNavProps } from './MegaNav.type';
import Link from 'next/link';
import { ChevronLeft } from 'lucide-react';
import { MenuItems } from './MenuItems';
import { useI18n } from 'next-localization';
import MegaNavButtonSubSite from './MegaNavButtonSubSite';

const HamburgerMenu = ({ isOpen }: { isOpen: boolean }) => {
  return (
    <div
      className="nav__hamburger relative w-[24px] h-[24px] cursor-pointer flex items-center justify-center"
      data-open={isOpen}
    >
      <span
        className={cn(
          'block relative w-[14px] h-[2px] bg-primary-a2 transition-[0.3s]',
          "before:content-[''] before:block before:absolute before:left-0 before:w-[14px] before:h-[2px] before:bg-primary-a2 before:transition-[0.3s]",
          "after:content-[''] after:block after:absolute after:left-0 after:w-[14px] after:h-[2px] after:bg-primary-a2 after:transition-[0.3s]",
          'before:-top-[5px] after:top-[5px]',
          isOpen && 'bg-transparent before:top-0 before:rotate-45 after:top-0 after:-rotate-45'
        )}
      />
    </div>
  );
};

const MobileNav = ({
  activeItem,
  setActiveItem,
  isMobileMenuOpen,
  setIsMobileMenuOpen,
  props,
  meganav,
  handleItemChange,
  isEditing,
  tabPhKey,
}: MobileNavProps) => {
  const { t } = useI18n();
  return (
    <>
      <div className={cn('md:hidden w-full h-full', activeItem && 'active-menu-item')}>
        <div className="flex items-center justify-between h-full px-6 md:border-b">
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="text-base hover:bg-transparent focus-visible:bg-transparent focus-visible:ring-0 focus-visible:ring-offset-0"
            aria-label="Toggle menu"
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-nav"
          >
            <HamburgerMenu isOpen={isMobileMenuOpen} />
          </button>
          <div className="flex justify-center flex-1">
            <SitecoreImage field={props?.fields?.MobileImage} className="w-10 h-10" />
          </div>
          <div className="flex items-center gap-4 main-meganav-buttons">
            <MegaNavButtonSubSite
              cta={props?.fields?.CTA?.[0]}
              isSubsite={false}
              ariaLabel="search page button text"
              iconClassName="bsw-icon-search"
            />

            <div className="hidden sm:block">
              <MegaNavButtonSubSite
                cta={props?.fields?.CTA?.[1]}
                displayName={props?.fields?.CTA?.[1]?.fields?.ButtonLink?.value?.text}
                isSubsite={false}
                ariaLabel="login page button text"
                iconClassName="bsw-icon-account"
              />
              {/* <MegaNavButton cta={props?.fields?.CTA?.[1]} displayName={'Login'} /> */}
            </div>
          </div>
        </div>
      </div>

      <div
        id="mobile-nav"
        className={cn(
          ' md:hidden fixed left-0 top-[var(--header-height)] w-full h-[calc(100vh-var(--header-height))] bg-white z-50',
          'transform transition-transform duration-300 ease-in-out',
          isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full',
          'overflow-y-auto'
        )}
        role="navigation"
        aria-label="Mobile navigation"
      >
        <div className="flex flex-col px-6 pt-6">
          <div className="flex flex-col">
            <MenuItems meganav={meganav} handleItemChange={handleItemChange} theme={'main'} />
            <div className="flex flex-col gap-6 pt-6">
              {/* Login Section */}
              <div className="sm:hidden flex items-center gap-2">
                <div
                  className="w-6 h-6 
                 flex items-center justify-center"
                >
                  <SitecoreImage
                    field={props?.fields?.CTA?.[1]?.fields?.ButtonImage}
                    className=""
                  />
                </div>
                <span className="text-primary-a3 text-lg font-sharp-sans-bold leading-7">
                  {t('LoginToMyBSW')}
                </span>
              </div>

              {/* Need Help Section */}
              <div className="flex  items-center gap-1 ">
                <span className="text-primary-a2 text-sm font-sharp-sans-semibold">Need help?</span>
                <Link
                  href="/chat"
                  className="text-primary-a3 text-sm font-sharp-sans-bold hover:text-primary-a3-hover transition-colors duration-200 underline"
                >
                  {t('chatWithUs')}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div
        className={cn(
          ' md:hidden fixed left-0 top-0 w-full h-[calc(100vh)] bg-white z-[51]',
          'transform transition-transform duration-300 ease-in-out',
          activeItem ? 'translate-x-0' : 'translate-x-full',
          'flex flex-col'
        )}
        role="dialog"
        aria-label="Navigation sub menu"
      >
        {/* Sticky Header */}
        <div className="sticky top-0 z-10 bg-white border-b border-secondary-a4">
          <div className="flex justify-center items-center gap-size-small h-[var(--header-height)] px-6">
            <button
              onClick={() => setActiveItem('')}
              className="absolute left-6 flex items-center mb text-primary-a2 hover:text-primary-a3"
            >
              <ChevronLeft />
            </button>
            <p className="text-secondary-a2 text-xl font-sharp-sans-semibold ">
              {meganav.find((item) => item.uid === activeItem)?.fields?.MegaNavTitle?.value ||
                'Back'}
            </p>
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto sub-menu-panel main-menu-panel">
          <div className="flex flex-col">
            <div className="">
              <div className={cn(isEditing ? 'block' : 'block')}>
                <Placeholder key={activeItem} name={tabPhKey} rendering={props.rendering} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default MobileNav;
