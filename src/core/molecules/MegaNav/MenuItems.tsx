import React from 'react';
import { Text, Field } from '@sitecore-content-sdk/nextjs';
import { ChevronRight } from 'lucide-react';
import { cn } from 'src/core/lib/utils';
import { MeganavItem } from './MegaNav.type';

export const MenuItems = ({
  meganav,
  handleItemChange,
  theme = 'main',
}: {
  meganav: MeganavItem[];
  handleItemChange: (uid: string) => void;
  theme?: 'main' | 'subsite' | 'subsiteMain';
}) => (
  <>
    {meganav.map((item) => {
      const title = item.fields?.MegaNavTitle;
      return (
        <button
          key={item.uid}
          onClick={() => handleItemChange(item.uid)}
          className="flex items-center justify-between w-full h-[49px] border-b border-secondary-a4"
        >
          <span
            className={cn(
              'text-sm transition-colors',
              theme === 'subsiteMain'
                ? 'font-gt-maru-bold text-tertiary-d1 hover:text-[#81599a]'
                : theme === 'subsite'
                ? 'font-sharp-sans-semibold text-primary-c1 hover:text-primary-c1  hover:text-[#fecd4c]'
                : 'font-sharp-sans-semibold text-primary-a2 hover:text-primary-a3'
            )}
          >
            {title && <Text field={title as Field<string>} />}
          </span>
          <ChevronRight
            className={cn(
              'w-6 h-6',
              theme === 'subsiteMain'
                ? 'text-secondary-a1'
                : theme === 'subsite'
                ? 'text-primary-c1'
                : 'text-secondary-a1'
            )}
          />
        </button>
      );
    })}
  </>
);
