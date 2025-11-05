import { ArrowRight } from 'lucide-react';
import React from 'react';
import { SitecoreLink } from 'src/core/atom/Link';
import { Button } from 'src/core/ui/button';
import { CardFooter } from 'src/core/ui/card';
import { LinkField } from '@sitecore-content-sdk/nextjs';

type ContentCardBtnProps = {
  CalltoActionLinkMain: LinkField;
  LinkType?: string;
  UseTitleAsLinkText?: boolean;
  titleText?: string;
};

const ContentCardBtn = ({
  CalltoActionLinkMain,
  LinkType,
  UseTitleAsLinkText,
  titleText,
}: ContentCardBtnProps) => {
  const href = CalltoActionLinkMain?.value?.href;
  if (!href || href === '/' || !LinkType) return null;
  const linkText = UseTitleAsLinkText ? titleText : CalltoActionLinkMain?.value?.text;
  const defaultLink = (
    <SitecoreLink field={CalltoActionLinkMain} className="underline text-foreground">
      {linkText}
    </SitecoreLink>
  );

  return (
    <CardFooter className="w-full">
      {LinkType === 'Button' ? (
        <Button variant="outline" className="w-full gap-6 px-3">
          <div className="flex items-center gap-2">
            <SitecoreLink field={CalltoActionLinkMain} className="text-foreground">
              {linkText}
            </SitecoreLink>
            <ArrowRight className="w-4 h-4" />
          </div>
        </Button>
      ) : (
        defaultLink
      )}
    </CardFooter>
  );
};

export default ContentCardBtn;
