import { ImageField, LinkField } from '@sitecore-content-sdk/nextjs';
import { truncateWords } from 'src/utils/blog/mapGraphQLToArticleItem';
import CardItem from '../ContentCard/CardItem';
import { CardItemProps } from '../ContentCard/ContentCard.type';
import { cn } from 'src/core/lib/utils';

interface SitecoreTextField {
  value?: string;
}

interface SitecoreRichTextField {
  value?: string;
}

interface SitecoreImageField {
  src?: string;
  alt?: string;
  width?: number;
  height?: number;
  // Sitecore SDK usually provides a `jsonValue` object
  jsonValue?: {
    src?: string;
    alt?: string;
    width?: number;
    height?: number;
  };
}

interface SitecoreLinkField {
  url?: string;
}

// Article type
export interface RelatedArticle {
  id?: string;
  title?: { jsonValue?: SitecoreTextField };
  content?: { jsonValue?: SitecoreRichTextField };
  headerImage?: { jsonValue?: SitecoreImageField };
  CalltoActionLinkMain?: SitecoreLinkField;
  Topic?: {
    articleTag?: SitecoreTextField;
  };
}

// Props for card
export interface RelatedArticleCardProps {
  data: RelatedArticle;
}

// Adapter function to transform RelatedArticle data to CardItem format
const transformRelatedArticleToCardItem = (data: RelatedArticle): CardItemProps['fields'] => {
  const truncatedContent = truncateWords(data.content?.jsonValue?.value || '', 20);

  return {
    Title: data.title?.jsonValue || { value: '' },
    IntroText: { value: truncatedContent },
    Image: data.headerImage?.jsonValue as ImageField,
    CalltoActionLinkMain: {
      value: {
        href: data.CalltoActionLinkMain?.url || '#',
        text: data.title?.jsonValue?.value || '',
        linktype: 'external',
        url: data.CalltoActionLinkMain?.url || '#',
        anchor: '',
        target: '',
      },
    } as LinkField,
    blogTag: data.Topic?.articleTag || { value: '' },
    blogDate: { value: '' }, // RelatedArticle doesn't have date, so empty
  };
};

export const RelatedArticleCard = ({ data }: RelatedArticleCardProps) => {
  if (!data) return null;

  const transformedFields = transformRelatedArticleToCardItem(data);

  return (
    <div
      className={cn(
        'content-stretch flex flex-col items-start justify-start relative h-full overflow-hidden',
        'rounded-md border-border bg-card shadow-sm h-full'
      )}
    >
      <CardItem
        type="relatedArticle"
        fields={transformedFields}
        CardOrientation="vertical"
        LinkType="Card"
        headingTag="h2"
        HideImage="0"
        HideBorder="1"
        UseTitleAsLinkText="1"
        SwapImage="1"
        ShowHeadingArrow={true}
      />
    </div>
  );
};
