import React from 'react';
import { cn } from 'src/core/lib/utils';
import { ChevronLeft } from 'lucide-react';
import { ComponentParams, ComponentRendering, Placeholder } from '@sitecore-content-sdk/nextjs';
import { MeganavItem } from '../MegaNav.type';
import { useAppContext } from 'src/core/context/AppContext';

interface SubPanelProps {
  isVisible: boolean;
  onClose: () => void;
  activeItem: string;
  meganav: MeganavItem[];
  tabPhKey: string;
  rendering: ComponentRendering & { params: ComponentParams };
  isEditing: boolean;
  className?: string;
  zIndex?: string;
  headerClassName?: string;
  contentClassName?: string;
  isSubsite?: boolean;
}

const SubPanel: React.FC<SubPanelProps> = ({
  isVisible,
  onClose,
  activeItem,
  meganav,
  tabPhKey,
  rendering,
  isEditing,
  className = '',
  zIndex = 'z-[51]',
  headerClassName = '',
  contentClassName = '',
  isSubsite = false,
}) => {
  const activeItemData = meganav.find((item) => item.uid === activeItem);
  const { panelTitle } = useAppContext();
  const title = panelTitle ? panelTitle : activeItemData?.fields?.MegaNavTitle?.value || 'Back';

  return (
    <div
      className={cn(
        'fixed left-0 top-0 w-full h-[calc(100vh)]',
        zIndex,
        'transform transition-transform duration-300 ease-in-out',
        isVisible ? 'translate-x-0' : 'translate-x-full',
        'flex flex-col',
        className
      )}
      role="dialog"
      aria-modal="true"
      aria-labelledby="subpanel-title"
      aria-hidden={!isVisible}
      tabIndex={-1}
    >
      <div
        className={cn(
          'sticky top-0 z-10 border-b border-secondary-a4 bsw-container',
          headerClassName
        )}
      >
        <div className="relative flex justify-center items-center gap-size-small h-[var(--subsite-header-height)]">
          <button
            onClick={onClose}
            className="absolute left-0 flex items-center mb text-primary-c1"
            aria-label="Close navigation menu"
            type="button"
          >
            <ChevronLeft aria-hidden="true" />
            <span className="sr-only">Close</span>
          </button>
          <p
            className={cn(
              'text-primary-c1 text-xl',
              isSubsite ? 'font-gt-maru-bold' : 'font-sharp-sans-semibold'
            )}
          >
            {title}
          </p>
        </div>
      </div>

      {/* Sticky Header */}

      {/* Content */}
      <div className={cn('flex-1 overflow-y-auto sub-site-menu-panel', contentClassName)}>
        <div className="flex flex-col">
          <div className="">
            <div className={cn(isEditing ? 'block' : 'block')}>
              <Placeholder key={activeItem} name={tabPhKey} rendering={rendering} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SubPanel;
