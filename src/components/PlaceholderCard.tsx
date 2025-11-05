import { Placeholder as SitecorePlaceholder, Text, RichText } from '@sitecore-content-sdk/nextjs';
import { JSX } from 'react';
import { ContentCardFields } from 'src/core/molecules/ContentCard/ContentCard.type';
import { Card } from 'src/core/ui/card';
import { cn } from 'src/core/lib/utils';

export const Placeholder = (props: ContentCardFields): JSX.Element => {
  const {
    params: { DynamicPlaceholderId },
    rendering,
    fields,
  } = props;

  return (
    <section className="mx-auto">
      <Card className="bsw-flex flex-col h-full rounded-lg border border-border">
        <div className="flex flex-col h-full p-6">
          <div
            className={cn(
              'flex flex-col',
              // Auto-adjust spacing if no description
              fields?.IntroText?.value ? 'gap-2' : 'gap-6'
            )}
          >
            {fields?.Title?.value && (
              <Text
                tag="h3"
                field={fields.Title}
                className="font-sharp-sans-semibold text-2xl leading-8 text-card-foreground text-primary-a2"
              />
            )}
            {fields?.IntroText?.value && (
              <div className="[&_p]:font-sharp-sans-semibold [&_p]:text-base [&_p]:leading-6 [&_p]:text-ex-text-secondary [&_p]:text-secondary-a2">
                <RichText field={fields.IntroText} />
              </div>
            )}
          </div>

          {/* Placeholder slot that maintains consistent left alignment */}
          {rendering && (
            <div className="mt-6 flex-grow">
              <SitecorePlaceholder
                name={`PlaceholderContentCard-${DynamicPlaceholderId || '*'}`}
                rendering={rendering}
              />
            </div>
          )}
        </div>
      </Card>
    </section>
  );
};
