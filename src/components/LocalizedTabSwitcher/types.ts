import { TextField, RichTextField } from '@sitecore-content-sdk/nextjs';

export interface TabItem {
  TabHeading: {
    jsonValue: TextField;
  };
  TabLabel: {
    jsonValue: TextField;
  };
  TabDescription: {
    jsonValue: RichTextField;
  };
  TabCTA: {
    jsonValue: {
      value: {
        href: string;
      };
    };
  };
  TabCTAAriaLabel: TextField;
}

export interface LocalizedTabSwitcherProps {
  rendering: {
    componentName: string;
  };
  params: {
    styles?: string;
    RenderingIdentifier?: string;
    GridParameters?: string;
    DynamicPlaceholderId?: string;
    FieldNames?: string;
  };
  fields: {
    data: {
      item: {
        id: string;
        name: string;
        children: {
          results: TabItem[];
        };
      };
    };
  };
}
