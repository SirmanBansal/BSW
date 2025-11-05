import React, { useState } from 'react';
import { cn } from 'src/core/lib/utils';
import { MobileNavProps } from '../MegaNav.type';

import Link from 'next/link';
import { SitecoreImage } from 'src/core/atom/Images';
import { Placeholder } from '@sitecore-content-sdk/nextjs';
import { ChevronDown } from 'lucide-react';
import { MenuItems } from '../MenuItems';
import { useAppContext } from 'src/core/context/AppContext';
import SubPanel from './SubPanel';
import MegaNavButtonSubSite from '../MegaNavButtonSubSite';
import { useI18n } from 'next-localization';
const HamburgerMenu = ({ isOpen, isSubsite }: { isOpen: boolean; isSubsite: boolean }) => {
  return (
    <div
      className="nav__hamburger relative w-[24px] h-[24px] cursor-pointer flex items-center justify-center"
      data-open={isOpen}
    >
      <span
        className={cn(
          'block relative w-[14px] h-[2px] transition-[0.3s]',
          !isOpen && isSubsite
            ? 'bg-primary-a2 before:bg-primary-a2 after:bg-primary-a2 md:bg-white md:before:bg-white md:after:bg-white'
            : !isOpen && 'bg-primary-a2 before:bg-primary-a2 after:bg-primary-a2',
          "before:content-[''] before:block before:absolute before:left-0 before:w-[14px] before:h-[2px] before:transition-[0.3s]",
          "after:content-[''] after:block after:absolute after:left-0 after:w-[14px] after:h-[2px] after:transition-[0.3s]",
          'before:-top-[5px] after:top-[5px]',
          isOpen &&
            !isSubsite &&
            'bg-transparent before:top-0 before:rotate-45 after:top-0 after:-rotate-45',
          isOpen &&
            isSubsite &&
            'bg-transparent before:bg-primary-a2 after:bg-primary-a2 before:top-0 before:rotate-45 after:top-0 after:-rotate-45 md:before:!bg-white md:after:!bg-white'
        )}
      />
    </div>
  );
};
const SubSiteMegaNavMain = ({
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
  const [isAccordionOpen, setIsAccordionOpen] = useState(false);
  const { activeSubMenu } = useAppContext();
  const { t } = useI18n();
  return (
    <>
      <div className={cn('bsw-container w-full h-full', activeItem && 'active-menu-item ')}>
        <div className="flex items-center justify-between h-full  py-2 relative">
          {/* hamburger menu */}
          <div className="absolute left-0">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-base hover:bg-transparent focus-visible:bg-transparent focus-visible:ring-0 focus-visible:ring-offset-0"
              aria-label="Toggle menu"
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-nav"
            >
              <HamburgerMenu isOpen={isMobileMenuOpen} isSubsite={true} />
            </button>
          </div>
          {/* logo */}
          <div className="flex justify-center flex-1">
            <Link href="/" className="cursor-pointer">
              <div className="flex items-center gap-2">
                <div className="flex items-center  md:hidden">
                  <SitecoreImage
                    field={props?.fields?.TransparentImage}
                    className="w-10 h-10 mr-4 "
                  />
                  <div className="h-10 w-[1px] bg-secondary-a4"></div>
                  <SitecoreImage field={props?.fields?.MobileImage} className="w-10 h-10 ml-4" />
                </div>

                <SitecoreImage
                  field={props?.fields?.DesktopImage}
                  className="hidden md:block h-7 w-full"
                />
              </div>
            </Link>
          </div>
          <div className=" absolute right-0 flex items-center md:gap-[22px] subsite-meganav-buttons">
            <MegaNavButtonSubSite
              cta={props?.fields?.CTA?.[0]}
              isSubsite={true}
              ariaLabel="search page"
              iconClassName="bsw-icon-search"
            />
            <div className="hidden sm:block">
              <MegaNavButtonSubSite
                cta={props?.fields?.CTA?.[1]}
                displayName={props?.fields?.CTA?.[1]?.fields?.ButtonLink?.value?.text}
                isSubsite={true}
                iconClassName="bsw-icon-account"
              />
            </div>
          </div>
        </div>
      </div>
      {/* mega menu panel */}

      <div
        id="mobile-nav"
        className={cn(
          'fixed left-0 w-full z-50 bg-white md:bg-primary-a2 transform transition-transform duration-300 ease-in-out overflow-y-auto',
          isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full',
          activeSubMenu
            ? 'top-0 h-[100vh]'
            : 'top-[var(--subsite-header-height)] h-[calc(100vh-var(--subsite-header-height))]'
        )}
        role="navigation"
        aria-label="Mobile navigation"
      >
        <div className="bg-primary-a2">
          <div className={cn('flex flex-col bsw-container ')}>
            <div className=" hidden md:block pt-8 ">
              <MenuItems meganav={meganav} handleItemChange={handleItemChange} theme={'subsite'} />
            </div>
            <div className=" block md:hidden">
              <div className="pt-4">
                <button
                  onClick={() => setIsAccordionOpen(!isAccordionOpen)}
                  className="flex items-center justify-between w-full h-[65px] py-0 cursor-pointer"
                  aria-expanded={isAccordionOpen}
                  aria-controls="accordion-content"
                >
                  <span className="font-sharp-sans-semibold text-primary-a2 text-left text-sm hover:text-primary-a3 transition-colors duration-500">
                    <SitecoreImage
                      field={props?.fields?.DesktopImage}
                      className="w-full h-[30px]"
                    />
                  </span>
                  <ChevronDown
                    className={cn(
                      'w-6 h-6 flex items-center text-[#fff] transition-transform duration-300',
                      isAccordionOpen && 'rotate-180'
                    )}
                  />
                </button>
                <div
                  id="accordion-content"
                  className={cn(
                    'transition-all duration-300 ease-in-out',
                    isAccordionOpen ? 'max-h-screen opacity-100 py-6' : ' pt-4 max-h-0 opacity-0 '
                  )}
                >
                  {isAccordionOpen && (
                    <MenuItems
                      meganav={meganav}
                      handleItemChange={handleItemChange}
                      theme={'subsite'}
                    />
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="block md:hidden">
          <Placeholder name={'subsitenavigation-{*}'} rendering={props.rendering} />
        </div>
        <div className=" bsw-container md:hidden flex flex-col gap-6  subsite-login-section-mobile">
          {/* Login Section */}
          <div className="flex items-center gap-2">
            <div
              className="w-6 h-6 
                 flex items-center justify-center"
            >
              <i className={cn('bsw-icon', 'bsw-icon-account')} aria-hidden="true"></i>
            </div>
            <span className="text-tertiary-d1 text-lg font-sharp-sans-bold leading-7">
              {t('LoginToMyBSW')}
            </span>
          </div>

          {/* Need Help Section */}
          <div className="flex  items-center gap-1 ">
            <span className="text-primary-a2 text-sm font-sharp-sans-semibold">Need help?</span>
            <Link
              href="/chat"
              className="text-tertiary-d1 text-sm font-sharp-sans-bold hover:text-primary-a3-hover transition-colors duration-200 underline"
            >
              {t('chatWithUs')}
            </Link>
          </div>
        </div>
      </div>
      {/* sub menu panel */}
      <SubPanel
        isVisible={!!activeItem}
        onClose={() => setActiveItem('')}
        activeItem={activeItem}
        meganav={meganav}
        tabPhKey={tabPhKey}
        rendering={props.rendering}
        isEditing={isEditing}
        className="bg-primary-a2"
      />
      {/* subsite sub menu panel */}
    </>
  );
};

export default SubSiteMegaNavMain;
