import type { LinkField, RichTextField } from '@sitecore-content-sdk/nextjs';
import { ComponentProps } from 'lib/component-props';
import { BSWPrimaryBrandColor } from 'src/types/brand-colors.types';

// Define the actual structure coming from Sitecore
export interface SitecoreFieldValue {
  jsonValue?: RichTextField;
}

export interface SitecareLinkFieldValue {
  jsonValue?: LinkField;
}

export interface MidPageBannerFields {
  Title?: SitecoreFieldValue;
  CalltoActionLinkMain?: SitecareLinkFieldValue;
}

export interface MidPageBannerParams {
  BackgroundColor?: BSWPrimaryBrandColor;
  Styles?: string;
}

export type MidPageBannerProps = ComponentProps & {
  fields: MidPageBannerFields;
  params: MidPageBannerParams;
};

export type BSWColor = 'primary' | 'secondary' | 'tertiary' | 'quaternary';

export interface MidPageBannerMoleculeProps extends MidPageBannerProps {
  pageTitleBannerColor?: BSWColor;
}
