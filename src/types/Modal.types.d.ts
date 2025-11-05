import { ComponentProps } from '@sitecore-content-sdk/nextjs';

export type ModalProps = ComponentProps & {
  fields: {
    Title: {
      value: string;
    };
    CTAMainLink?: {
      value: {
        href: string;
        text: string;
        linktype: string;
        url: string;
        anchor: string;
        title: string;
        target: string;
      };
    };
  };
  params: {
    DynamicPlaceholderId: string;
  };
};
