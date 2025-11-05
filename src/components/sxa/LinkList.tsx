import React, { useId } from 'react';
import { Text, LinkField, TextField } from '@sitecore-content-sdk/nextjs';
import { SitecoreLink } from 'src/core/atom/Link';
import { ComponentProps } from 'lib/component-props';
import { useIsMobileOrTablet } from 'src/hooks/useIsMobile';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from 'src/core/ui/accordion';

interface LinkListProps extends ComponentProps {
  fields: {
    /**
     * The Integrated graphQL query result. This illustrates the way to access the datasource children.
     */
    data: {
      datasource: {
        children: {
          results: Array<{
            field: {
              link: LinkField;
            };
          }>;
        };
        field: {
          title: TextField;
        };
      };
    };
  };
  level?: 'one' | 'two';
}

const LinkListItem = ({ field }: { field: LinkField }) => {
  return (
    <li className="global-footer-list-item !my-[8px]">
      <SitecoreLink
        field={field}
        className="global-footer-list-item_a_a text-sm !leading-3 font-semibold mb-sm"
      />
    </li>
  );
};

export const Default = ({ params, fields }: LinkListProps) => {
  const datasource = fields?.data?.datasource,
    styles = `component link-list ${params.styles || ''}`.trim(),
    id = params.RenderingIdentifier,
    isMobileOrTablet = useIsMobileOrTablet(),
    accordionId = useId();

  if (!datasource) {
    return (
      <div className={styles} id={id}>
        <div className="component-content">
          <h3>Link List</h3>
        </div>
      </div>
    );
  }

  const links = datasource.children.results
    .filter((element) => element?.field?.link)
    .map((element, index) => (
      <LinkListItem key={`${index}-${element.field?.link}`} field={element.field.link} />
    ));

  // Render accordion for mobile and iPad/tablet (below 992px)
  if (isMobileOrTablet && datasource.field?.title?.value) {
    return (
      <div className="global-footer-column w-full mb-0">
        <Accordion type="single" collapsible className="w-full" aria-labelledby={accordionId}>
          <AccordionItem value={`item-${accordionId}`} className="border-b border-secondary-a7">
            <AccordionTrigger
              className="text-primary-c1 hover:no-underline py-4 text-left font-bold text-base leading-6 [&[data-state=open]>svg]:rotate-180 w-full"
              id={accordionId}
            >
              <Text tag="span" field={datasource.field?.title} className="global-footer-heading" />
            </AccordionTrigger>
            <AccordionContent className="pb-4">
              <ul className="global-footer-list p-0 flex flex-col space-y-3 mb-size-xlarge">
                {links}
              </ul>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>
    );
  }

  // Render desktop view (992px and above)
  return (
    <div
      className={`global-footer-column gap-size-xlarge ${
        id === 'footer-logo' ? 'mb-size-xlarge' : ''
      }`}
    >
      <Text
        tag="h3"
        field={datasource.field?.title}
        className="global-footer-heading leading-[1.5em] cursor-pointer mb-size-xlarge"
      />
      <ul className="global-footer-list p-0 flex flex-col mb-size-xlarge">{links}</ul>
    </div>
  );
};
