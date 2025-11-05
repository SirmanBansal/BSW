import { ImageField, LinkField, RichTextField, TextField } from '@sitecore-content-sdk/nextjs';
import { ComponentProps } from 'lib/component-props';

export interface BooleanField {
  value: boolean;
}

export interface IconField {
  value: string;
}

export interface CardItemProps {
  type?: string;
  fields: ContentCardFields['fields'];
  CardOrientation?: 'vertical' | 'verticalwide' | 'horizontalequal' | 'horizontalflex';
  GridParameters?: string;
  ImageOrder?: string;
  headingTag?: string;
  LinkType?: string;
  HideImage?: string;
  HideBorder?: string;
  UseTitleAsLinkText?: string;
  SwapImage?: string;
  ShowHeadingArrow?: boolean;
}

export type ContentCardFields = ComponentProps & {
  fields: {
    type?: string;
    Title?: TextField | undefined;
    CalltoActionLinkMain?: LinkField;
    CalltoActionLinkSecondary?: LinkField;
    IntroText?: RichTextField;
    Image?: ImageField | undefined;
    blogTag?: RichTextField;
    blogDate?: RichTextField;
    Category?: TextField;
    Icon?: IconField;
    FlagIcon?: ImageField;
    ShowFlagIcon?: BooleanField;
    IconType?: TextField;
    IconSize?: TextField;
    InverseBrandIcon?: BooleanField;
  };
  params?: {
    FieldNames?: string;
    CardOrientation?: string;
    ImageOrder?: string;
    headingTag?: string;
    LinkType?: string;
    HideImage?: string;
    HideBorder?: string;
    UseTitleAsLinkText?: string;
    SwapImage?: string;
    ShowHeadingArrow?: boolean;

    // Legacy params (kept for backward compatibility)
    FlagIconStyle?: string; // '1' => above content, otherwise inline
    PrimaryCTAStyle?: string; // '1'|'2'|'3'|'4' mapped to variants
    SecondaryCTAStyle?: string; // '1'|'3'|'4' mapped to variants
    PrimaryCTAIconPosition?: string; // '1'|'2'|'3'
    SecondaryCTAIconPosition?: string; // '1'|'2'|'3'

    // New BE params
    FlagIconPosition?: string; // '1' => inline right of title, 'above' => above content, otherwise below image aligned right
    DefaultIconPosition?: string; // '1' => above title, otherwise inline left of title
    PrimaryButtonVariantType?: 'primary' | 'secondary' | 'link' | 'outline' | 'ghost' | string;
    SecondaryButtonVariantType?: 'primary' | 'secondary' | 'link' | 'outline' | 'ghost' | string;
    PrimaryButtonIconPosition?: 'none' | 'leading' | 'trailing' | 'icon-only' | string;
    SecondaryButtonIconPosition?: 'none' | 'leading' | 'trailing' | 'icon-only' | string;
    PrimaryButtonSize?: 'small' | 'default' | 'large' | string;
    SecondaryButtonSize?: 'small' | 'default' | 'large' | string;
    SecondaryButtonIconName?: string; // e.g., 'bsw-icon-alert'
    PrimaryButtonIconName?: string;

    // InteractiveCard params
    IconPosition?: string; // Accepts: "Center Aligned Icon", "Left Aligned Icon", "Top Left Aligned Icon"
    BackgroundColor?: string; // Accepts: "BSW Yellow", "BSW Red", "BSW Purple", "BSW Green", "BSW White" (case-insensitive)
    HoverColor?: string; // Accepts: "Yellow", "Green", "Purple", "Red", "White" (case-insensitive) - overrides hover color
    EnableZoomEffect?: string; // '1' => enabled, otherwise disabled
  };
};
export type BannerVariant = 'yellow' | 'red' | 'purple' | 'green' | 'white';
