import { RichText, RichTextField, TextField } from '@sitecore-content-sdk/nextjs';
import { useI18n } from 'next-localization';

import { JSX } from 'react';

interface AuthorItem {
  name: string;
  url: { url: string };
  Title: TextField;
  Description: {
    jsonValue: {
      value: string;
    };
  };
}
interface AuthorInformationFields {
  fields: {
    data: {
      contextItem: {
        Authors: {
          targetItems: AuthorItem[];
        };
      };
    };
  };
  params: {
    DynamicPlaceholderId: string;
  };
}

export const Default = (props: AuthorInformationFields): JSX.Element => {
  const { fields, params: { DynamicPlaceholderId } = {} } = props;

  const authorDescription = fields?.data?.contextItem?.Authors?.targetItems?.[0];
  const { t } = useI18n();

  const Description: RichTextField = {
    value: authorDescription?.Description?.jsonValue?.value || '',
  };
  return (
    <>
      {authorDescription?.Description?.jsonValue?.value && (
        <section
          id={DynamicPlaceholderId}
          aria-labelledby={`author-heading-${DynamicPlaceholderId}`}
          role="complementary"
          className="blog-details-page"
        >
          <div className="blog-details-content">
            <h3
              id={`author-heading-${DynamicPlaceholderId}`}
              className="font-sharp-sans-semibold text-2xl leading-8 text-secondary-a1 pt-8"
            >
              {t('Abouttheauthor')}
            </h3>

            <RichText
              className="author-description font-sharp-sans-semibold text-lg leading-7 text-secondary-a2 pt-4"
              field={Description}
            />
          </div>
        </section>
      )}
    </>
  );
};
