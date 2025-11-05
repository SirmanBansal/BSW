import { TextField, ImageField } from '@sitecore-content-sdk/nextjs';
import type { ProviderContextData } from './ProviderBanner.types';

// Sitecore Field Types for Provider Banner
export interface ProviderBannerSitecoreFields {
  ProviderId: TextField;
  BackgroundColor: TextField;
  EnableScrollBehavior: TextField; // "1" or "0"
  ShowSupportingInfo: TextField; // "1" or "0"
  MobileCtaPosition: TextField;
  CustomTitle?: TextField; // Optional override for provider name
  CustomDescription?: TextField; // Optional override for description
  CustomImage?: ImageField; // Optional override for provider image
  CustomLanguages?: TextField; // Optional override for languages (comma-separated)
}

export interface ProviderBannerSitecoreParams {
  BackgroundColor?: 'bsw-green' | 'bsw-blue' | 'bsw-red' | 'bsw-purple' | 'random';
  GradientColor?: string; // Sitecore format like "BSW Purple"
  EnableScrollBehavior?: string; // "1" or "0"
  ShowSupportingInfo?: string; // "1" or "0"
  MobileCtaPosition?: 'bottom' | 'inline';
  DynamicPlaceholderId?: string;
  RenderingIdentifier?: string;
  FieldNames?: string;
}

export interface ProviderBannerSitecoreProps {
  rendering: { componentName: string };
  fields: ProviderBannerSitecoreFields;
  params: ProviderBannerSitecoreParams;
}

// Combined props that can handle both API data and Sitecore fields
export interface ProviderBannerCombinedProps {
  rendering: { componentName: string };
  fields: ProviderBannerSitecoreFields & {
    data?: {
      contextItem: ProviderContextData; // Provider API data
    };
  };
  params: ProviderBannerSitecoreParams;
}
