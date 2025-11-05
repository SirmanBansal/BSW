import { Field, ImageField } from '@sitecore-content-sdk/nextjs';
import { ComponentRendering } from '@sitecore-content-sdk/nextjs';
import { ComponentParams } from '@sitecore-content-sdk/nextjs';

export interface MegaNavButtontype {
  id: string;
  url: string;
  name: string;
  displayName: string;
  fields: {
    ButtonImage: {
      value: {
        src: string;
        alt: string;
        width: string;
        height: string;
      };
    };
    ButtonLink: {
      value: {
        href: string;
        text?: string;
        linktype?: string;
        url?: string;
        anchor?: string;
        target?: string;
      };
    };
  };
}
interface Fields {
  id: string;
  MegaNavTitle?: Field<string>;
  MobileImage?: ImageField;
  DesktopImage?: ImageField;
  CTA?: MegaNavButtontype[];
  TransparentImage?: ImageField;
}

export type MegaNavProps = {
  params: { [key: string]: string };
  fields: Fields;
  rendering: ComponentRendering & { params: ComponentParams };
  isSubsite?: boolean;
};
export type SubSiteMegaNavProps = {
  params: { [key: string]: string };
  fields: Fields;
  rendering: ComponentRendering & { params: ComponentParams };
  isSubsite?: boolean;
};

export type MeganavItem = ComponentRendering & {
  uid: string;
  fields: { MegaNavTitle: Field<string> };
};
export type MobileNavProps = {
  activeItem: string;
  setActiveItem: (item: string) => void;
  isMobileMenuOpen: boolean;
  setIsMobileMenuOpen: (open: boolean) => void;
  props: MegaNavProps;
  meganav: MeganavItem[];
  handleItemChange: (item: string) => void;
  isEditing: boolean;
  tabPhKey: string;
};
