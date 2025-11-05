import { ImageField, RichTextField, TextField } from '@sitecore-content-sdk/nextjs';

export interface LocationCardProps {
  Location?: { jsonValue?: TextField };
  PhoneNumber?: { jsonValue?: TextField };
  Image?: { jsonValue?: ImageField };
  Alias?: { jsonValue?: TextField };
}

export interface NavigatorModalProps {
  fields?: {
    data?: {
      datasource?: {
        Heading?: { jsonValue?: TextField };
        Description?: { jsonValue?: RichTextField };
        NavigationButtonText?: { jsonValue?: TextField };
        NavigationButtonIcon?: { jsonValue?: ImageField };
        children?: {
          results?: LocationCardProps[];
        };
      };
    };
  };
}
