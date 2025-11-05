import { JSX, useEffect, useState, useMemo } from 'react';

import {
  ComponentParams,
  ComponentRendering,
  ComponentFields,
  Field,
  Placeholder,
  Text,
  withDatasourceCheck,
} from '@sitecore-content-sdk/nextjs';
import { Tabs, TabsList, TabsTrigger } from 'src/core/ui/tabs';

interface Fields {
  id: string;
}

type NavTabsProps = {
  params: { [key: string]: string };
  fields: Fields;
  rendering: ComponentRendering & { params: ComponentParams };
};

export const NavTabs = (props: NavTabsProps): JSX.Element => {
  const tabPhKey = `navtab-${props.params.DynamicPlaceholderId}`;
  const tabItems = useMemo(
    () => props?.rendering?.placeholders?.['navtab-{*}'] || [],
    [props?.rendering?.placeholders]
  );

  const getInitialTab = () => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('active-tab') || `0`;
    }
    return `0`;
  };

  const [selectedTab, setSelectedTab] = useState(getInitialTab);

  useEffect(() => {
    if (
      typeof window !== 'undefined' &&
      !localStorage.getItem('active-tab') &&
      tabItems.length > 0
    ) {
      localStorage.setItem('active-tab', `0`);
    }
  }, [tabItems]);

  const handleTabChange = (value: string) => {
    setSelectedTab(value);

    if (typeof window !== 'undefined') {
      localStorage.setItem('active-tab', value);
    }
  };

  return (
    <div className={`border-2 bg-background border-muted rounded-sm ${props.params?.styles || ''}`}>
      <Tabs
        value={selectedTab}
        defaultValue={selectedTab}
        className="w-full"
        onValueChange={handleTabChange}
      >
        <TabsList className="flex w-full bg-muted py-2">
          {tabItems.map((tab: ComponentRendering<ComponentFields>, index) => {
            if (!tab) return null;
            return (
              <TabsTrigger
                key={index}
                value={tab.uid || ''}
                className="flex-1 data-[state=active]:bg-background data-[state=active]:rounded-sm data-[state=active]:text-foreground data-[state=inactive]:bg-muted data-[state=inactive]:text-muted-foreground rounded-sm border-none"
              >
                <Text className="font-bold" field={tab?.fields?.NavTabTitle as Field<string>} />
              </TabsTrigger>
            );
          })}
        </TabsList>
        <div className="rounded-b-md border-muted p-2">
          <Placeholder name={tabPhKey} rendering={props.rendering} />
        </div>
      </Tabs>
    </div>
  );
};

export default withDatasourceCheck()<NavTabsProps>(NavTabs);
