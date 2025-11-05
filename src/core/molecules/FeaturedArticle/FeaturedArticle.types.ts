import { ImageField, LinkField, RichTextField, TextField } from '@sitecore-content-sdk/nextjs';

// Types for FeaturedArticle component
export interface FeaturedArticleFields {
  fields: {
    Title: TextField;
    CalltoActionLinkMain: LinkField;
    Image: ImageField;
    blogTag?: RichTextField;
    blogDate?: RichTextField;
    Category: TextField;
    IntroText?: RichTextField;
  };
}

export interface FeaturedArticleProps {
  page?: {
    layout?: {
      sitecore?: {
        route?: {
          itemId?: string;
          displayName?: string;
        };
      };
    };
  };
  params?: { dynamicPlaceholderId: string };
}
export interface FeaturedArticleDataProps {
  fields: { data: { search: { results: FeaturedArticleFields[] } } };
}
export interface FeaturedArticleGraphQLResult {
  id?: string;
  Topic: {
    name: string;
    articleTag: {
      value: string;
    };
  };
  Title: {
    jsonValue: {
      value: string;
    };
  };
  CalltoActionLinkMain: {
    url: string;
  };
  IntroText?: {
    jsonValue: {
      value: string;
    };
  };
  publishDate: {
    jsonValue: {
      value: string;
    };
  };
  revisedDate: {
    jsonValue: {
      value: string;
    };
  };
  startDate: {
    jsonValue: {
      value: string;
    };
  };
  endDate: {
    jsonValue: {
      value: string;
    };
  };
  Image: {
    jsonValue: {
      value: {
        height: string;
        'stylelabs-content-type': string;
        alt: string;
        'stylelabs-content-id': string;
        width: string;
        thumbnailsrc: string;
        src: string;
      };
    };
  };
  TagBlog: {
    targetItems: Array<{
      name: string;
      url: {
        url: string;
      };
      blogTag: {
        jsonValue: {
          value: string;
        };
      };
    }>;
  };
}

export interface FeaturedArticlesResponse {
  item?: {
    id: string;
    CategoryTitle: {
      jsonValue: {
        value: string;
      };
    };
  };
  search: {
    pageInfo: {
      endCursor: string;
      hasNext: boolean;
    };
    results: FeaturedArticleGraphQLResult[];
  };
}
