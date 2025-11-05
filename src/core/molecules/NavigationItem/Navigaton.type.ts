import type { TextField } from '@sitecore-content-sdk/nextjs';

export interface Fields {
  Id: string;
  DisplayName: string;
  Title: TextField;
  NavigationTitle: TextField;
  Href: string;
  Querystring: string;
  Children: Array<Fields>;
  Styles: string[];
}

export type NavigationProps = {
  params?: { [key: string]: string };
  fields: Fields;
  handleClick?: (event?: React.MouseEvent<HTMLElement>) => void;
  relativeLevel?: number;
};
