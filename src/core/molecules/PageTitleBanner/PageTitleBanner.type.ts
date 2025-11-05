import type { ImageField, TextField, LinkField, RichTextField } from '@sitecore-content-sdk/nextjs';
import { ComponentProps } from 'lib/component-props';
import { BSWBrandColorWithRandom } from 'src/types/brand-colors.types';

export interface PageTitleBannerFields {
  Image?: ImageField;
  Category?: TextField;
  Title: TextField;
  IntroText: RichTextField;
  LocationDetails?: TextField;
  LinkText?: TextField;
  LinkUrl?: LinkField;
  CalltoActionLinkMain?: LinkField;
  CalltoActionLinkSecondary?: LinkField;
  BodyCssClass?: TextField;
}

export interface PageTitleBannerParams {
  HeaderTag?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
  BackgroundColor?: 'primary' | 'secondary' | 'tertiary' | 'quaternary';
  VerticalAlignment?: 'top' | 'center' | 'bottom';
  VerticalTextAlignment?: 'top' | 'center' | 'bottom';
  DynamicPlaceholderId?: string;
  ComponentType?: string;
  ImageOrder?: 'left' | 'right';
  CardOrientation?: 'horizontal' | 'horizontalflex' | 'vertical';
  GridParameters?: string;
  Styles?: string;
  FieldNames?: string; // Backend field to determine variant
  // Gradient banner specific params
  BannerVariant?: 'default' | 'gradient';
  GradientColor?: BSWBrandColorWithRandom;
  HasCTA?: string;
  // PathHalfWidth banner specific params
  PathSize?: 'large' | 'medium' | 'small';
  PlaceholderSize?: 'High' | 'Medium' | 'Low';
  ShowPlaceholderBorder?: string;
  // DirectoryBanner specific params
  ShowLocation?: string;
  ShowPathWithThreeStripes?: string;
}

export type PageTitleBannerProps = ComponentProps & {
  fields: PageTitleBannerFields;
  params: PageTitleBannerParams;
};

export type BackgroundColor = 'bg-primary' | 'bg-secondary' | 'bg-tertiary';
