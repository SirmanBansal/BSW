import { ImageField, LinkField, RichTextField, TextField } from '@sitecore-content-sdk/nextjs';

// Types for FeaturedArticle component
export interface TrendingArticlesFields {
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

export interface TrendingArticlesProps {
  page?: {
    layout?: {
      sitecore?: {
        route?: {
          itemId?: string;
        };
      };
    };
  };
  params?: { DynamicPlaceholderId: string };
}
export interface TrendingArticlesDataProps extends TrendingArticlesProps {
  fields: { data: { search: { results: TrendingArticlesFields[] } } };
}
export interface TrendingArticlesGraphQLResult {
  Topic: {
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
  IntroText: {
    jsonValue: {
      value: string;
    };
  };
}

export interface TrendingArticlesResponse {
  search: {
    pageInfo: {
      endCursor: string;
      hasNext: boolean;
    };
    results: TrendingArticlesGraphQLResult[];
  };
}
