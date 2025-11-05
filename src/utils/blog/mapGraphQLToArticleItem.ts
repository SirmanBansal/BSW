import { ImageField, RichTextField, TextField } from '@sitecore-content-sdk/nextjs';
import { FeaturedArticleGraphQLResult } from 'src/core/molecules/FeaturedArticle/FeaturedArticle.types';
import { TrendingArticlesGraphQLResult } from 'src/core/molecules/TrendingArticles/TrendingArticles.types';

// Function to format date to "MMM dd, yyyy" format
export const formatDate = (dateString: string): string => {
  if (!dateString) return '';

  try {
    const date = new Date(dateString);

    // Check if date is valid
    if (isNaN(date.getTime())) return dateString;

    // Format to "MMM dd, yyyy"
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: '2-digit',
    });
  } catch (error) {
    console.error('Error formatting date:', error);
    return dateString;
  }
};

// Function to truncate text to specified number of words
export const truncateWords = (text: string, wordLimit: number = 40): string => {
  if (!text) return '';

  // Remove HTML tags if present and get plain text
  const plainText = text.replace(/<[^>]*>/g, '').trim();

  const words = plainText.split(/\s+/);

  if (words.length <= wordLimit) {
    return plainText;
  }

  return words.slice(0, wordLimit).join(' ') + '...';
};

// Function to get the effective date for sorting (revisedDate or publishDate)
export const getEffectiveDate = (article: FeaturedArticleGraphQLResult): number => {
  const revisedDate = article.revisedDate?.jsonValue?.value;
  const publishDate = article.publishDate?.jsonValue?.value;

  // Use revisedDate if it exists and is not the default date
  const effectiveDate =
    revisedDate && revisedDate !== '0001-01-01T00:00:00Z'
      ? revisedDate
      : publishDate || '1900-01-01';

  return new Date(effectiveDate).getTime();
};

// Function to sort articles by date (newest first)
export const sortArticlesByDate = (
  articles: FeaturedArticleGraphQLResult[]
): FeaturedArticleGraphQLResult[] => {
  return articles.sort((a, b) => {
    const aDate = getEffectiveDate(a);
    const bDate = getEffectiveDate(b);
    return bDate - aDate; // newest first
  });
};

export const sortTrendingArticlesByDate = (
  articles: TrendingArticlesGraphQLResult[]
): TrendingArticlesGraphQLResult[] => {
  return articles.sort((a, b) => {
    const aDate = new Date(a?.publishDate?.jsonValue?.value || '1900-01-01').getTime();
    const bDate = new Date(b?.publishDate?.jsonValue?.value || '1900-01-01').getTime();
    return bDate - aDate; // newest first
  });
};

export const mapGraphQLToCardItem = (
  article: FeaturedArticleGraphQLResult,
  showDescription?: boolean
) => {
  const rawDate = article?.publishDate?.jsonValue?.value ?? '';
  const formattedDate = formatDate(rawDate);

  return {
    fields: {
      Title: { value: article?.Title?.jsonValue?.value ?? '' } as TextField,
      Image: { value: article?.Image?.jsonValue?.value ?? '' } as ImageField,
      blogTag: {
        value: article?.Topic?.articleTag?.value ?? '',
      } as RichTextField,
      blogDate: { value: formattedDate } as RichTextField,
      IntroText: {
        value: showDescription ? truncateWords(article?.IntroText?.jsonValue?.value ?? '', 40) : '',
      } as RichTextField,

      CalltoActionLinkMain: { value: { href: article?.CalltoActionLinkMain?.url || '#' } },
    },
    params: {
      CardOrientation: 'horizontalequal',
      LinkType: 'Button',
      GridParameters: 'col-12',
      HideBorder: '1',
    },
  };
};

export const mapTrendingGraphQLToCardItem = (
  article: TrendingArticlesGraphQLResult,
  showDescription?: boolean
) => {
  const rawDate = article?.publishDate?.jsonValue?.value ?? '';
  const formattedDate = formatDate(rawDate);

  return {
    fields: {
      Title: { value: article?.Title?.jsonValue?.value ?? '' } as TextField,
      Image: { value: article?.Image?.jsonValue?.value ?? '' } as ImageField,
      blogTag: {
        value: article?.Topic?.articleTag?.value ?? '',
      } as RichTextField,
      blogDate: { value: formattedDate } as RichTextField,
      IntroText: {
        value: showDescription ? truncateWords(article?.IntroText?.jsonValue?.value ?? '', 40) : '',
      } as RichTextField,

      CalltoActionLinkMain: { value: { href: article?.CalltoActionLinkMain?.url || '#' } },
    },
    params: {
      CardOrientation: 'verticalwide',
      LinkType: 'Card',
      GridParameters: '',
      HideBorder: '1',
    },
  };
};
