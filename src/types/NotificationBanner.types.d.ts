import { ImageField, LinkField, TextField, RichTextField } from '@sitecore-content-sdk/nextjs';
import { ComponentProps } from 'lib/component-props';
import { LinkTarget } from 'src/core/atom';

export type NotificationBannerFields = {
  BackgroundColor: TextField;
  BannerLink?: LinkField;
  CloseIcon?: ImageField;
  BannerTitle?: TextField;
  BannerText?: RichTextField;
  BannerIcon?: ImageField;
};

export type NotificationBannerProps = ComponentProps & {
  fields: NotificationBannerFields;
};

export type BannerVariant =
  | 'yellow'
  | 'dark-yellow'
  | 'pink'
  | 'dark-pink'
  | 'green'
  | 'dark-green';

export type InternalBannerProps = {
  bannerId: string;
  icon?: React.ReactNode;
  closeIcon?: React.ReactNode;
  title?: string;
  description?: RichTextField;
  variant?: BannerVariant;
  className?: string;
  cta?: {
    field: LinkField;
    label?: string;
    target?: LinkTarget;
  };
  defaultDismissed?: boolean;
  onDismiss?: (id: string) => void;
};
