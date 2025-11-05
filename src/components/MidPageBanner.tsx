import { JSX } from 'react';
import {
  MidPageBannerProps,
  SitecoreFieldValue,
  SitecareLinkFieldValue,
} from 'src/core/molecules/MidPageBanner/MidPageBanner.type';
import MidPageBannerContent from 'src/core/molecules/MidPageBanner/MidPageBannerContent';
import { ComponentProps } from 'lib/component-props';
import { ComponentParams } from '@sitecore-content-sdk/nextjs';
import { BSWPrimaryBrandColor } from 'src/types/brand-colors.types';

// Define the actual Sitecore data structure
interface SitecoreMidPageBannerProps {
  fields?: {
    data?: {
      contextItem?: {
        midPageBannerContent?: SitecoreFieldValue;
        midPageBannerLink?: SitecareLinkFieldValue;
      };
    };
  };
  params?: ComponentParams & {
    RenderingIdentifier?: string;
    BackgroundColor?: BSWPrimaryBrandColor;
    styles?: string;
    EnabledPlaceholders?: string;
  };
  rendering?: ComponentProps['rendering'];
}

const MidPageBanner = (props: SitecoreMidPageBannerProps): JSX.Element => {
  const id = props.params?.RenderingIdentifier;

  // Handle the nested data structure from Sitecore
  const contextItem = props.fields?.data?.contextItem;

  // Map the actual field names from Sitecore to our expected structure
  const mappedFields = {
    Title: contextItem?.midPageBannerContent,
    CalltoActionLinkMain: contextItem?.midPageBannerLink,
  };

  const mappedProps: MidPageBannerProps = {
    fields: mappedFields,
    params: props.params || {},
    rendering: props.rendering || {
      componentName: 'MidPageBanner',
      dataSource: '',
      uid: '',
    },
  };

  return (
    <div className={props.params?.styles} id={id}>
      <MidPageBannerContent {...mappedProps} />
    </div>
  );
};

export const Default = MidPageBanner;
