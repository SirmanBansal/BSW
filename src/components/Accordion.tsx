import { JSX } from 'react';
import { useState } from 'react';
import { Text, RichText, withDatasourceCheck } from '@sitecore-content-sdk/nextjs';
import {
  Accordion as UIAccordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from 'src/core/ui/accordion';
import { AccordionProps, AccordionItemProps } from 'src/types/MyAccordion';

const Accordion = (props: AccordionProps): JSX.Element => {
  const [openItems, setOpenItems] = useState<string[]>([]);
  const id = props.params.RenderingIdentifier;
  const items = props.fields.items;

  const handleValueChange = (value: string) => {
    setOpenItems(value ? [value] : []);
  };

  return (
    <div className={props.params.styles} id={id}>
      <UIAccordion
        type="single"
        collapsible
        className="w-full font-satoshi"
        onValueChange={handleValueChange}
      >
        {items.map((item: AccordionItemProps, accordionIndex: number) => {
          const isFirst = accordionIndex === 0;
          const isLast = accordionIndex === items.length - 1;
          const isOnlyItem = items.length === 1;

          return (
            <AccordionItem
              key={accordionIndex}
              value={`item-${accordionIndex}`}
              className={`border border-secondary-a4 p-4 hover:border-primary-b2 hover:bg-secondary-b2 hover:cursor-pointer focus:rounded-md focus:bg-transparent focus:shadow-[0_0_3px_3px_var(--color-interaction-focus)] transition-all duration-200 group ${
                isOnlyItem ? 'rounded-lg' : ''
              } ${!isOnlyItem && isFirst ? 'rounded-t-lg' : ''} ${
                !isOnlyItem && isLast ? 'rounded-b-lg border-t-0' : ''
              } ${!isOnlyItem && !isFirst && !isLast ? 'border-t-0' : ''}`}
            >
              <AccordionTrigger className="text-sm font-bold group-hover:underline group-hover:text-primary-a2 !font-satoshi text-primary-a3">
                <Text field={item.fields.Header} />
              </AccordionTrigger>
              <AccordionContent forceMount>
                <div
                  className={`transition-all duration-200 ease-in-out ${
                    openItems.includes(`item-${accordionIndex}`)
                      ? 'opacity-100 max-h-screen'
                      : 'opacity-0 max-h-0 overflow-hidden'
                  }`}
                >
                  <div className="[&_p]:text-sm [&_p]:font-semibold [&_p]:!font-sharp-sans [&_p]:text-primary-a2 [&_p]:leading-5 [&_p]:mt-4 [&_div]:text-sm [&_div]:font-semibold [&_div]:!font-sharp-sans [&_div]:text-primary-a2 [&_div]:leading-5 [&_div]:mt-4">
                    <RichText field={item.fields.Content} />
                  </div>
                </div>
              </AccordionContent>
            </AccordionItem>
          );
        })}
      </UIAccordion>
    </div>
  );
};

export default withDatasourceCheck()<AccordionProps>(Accordion);
