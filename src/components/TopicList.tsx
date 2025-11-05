import { JSX } from 'react';
import { TextField, LinkField, ImageField, RichTextField } from '@sitecore-content-sdk/nextjs';
import CardItem from 'src/core/molecules/ContentCard/CardItem';
import { useTopicListQuery, extractFieldValue } from 'src/hooks/useTopicListQuery';
import { Pagination } from 'src/components/ui/pagination';
import { formatDate, truncateWords } from 'src/utils/blog/mapGraphQLToArticleItem';
import { PAGINATION_CONFIG } from 'src/constants/pagination';

// Interface for Sitecore image data structure
interface SitecoreImageData {
  src?: string;
  alt?: string;
  [key: string]: unknown;
}

interface SitecoreImageValue {
  value?: SitecoreImageData;
  [key: string]: unknown;
}

export const Default = (): JSX.Element => {
  const pageSize = PAGINATION_CONFIG.DEFAULT_PAGE_SIZE;

  const {
    data,
    loading,
    hasNextPage,
    categoryName,
    hasPreviousPage,
    loadMore,
    loadPrevious,
    shouldShowPagination,
    shouldShowLoadMore,
    getDynamicTitle,
  } = useTopicListQuery(pageSize);

  const transformedCards = data.map((item) => {
    const tagText = categoryName || '';

    const publishDate =
      extractFieldValue(item.publishDate) || extractFieldValue(item.updated) || '';
    const formattedDate = formatDate(publishDate);

    const contentText = extractFieldValue(item.content);
    const truncatedContent = truncateWords(contentText, 40);
    const titleValue = extractFieldValue(item.title);

    const titleHref = item.pageURL?.url || '#';

    let imageValue = {
      src: '',
      alt: titleValue || 'Topic image',
    };

    if (
      item.headerImage?.jsonValue &&
      typeof item.headerImage.jsonValue === 'object' &&
      item.headerImage.jsonValue !== null
    ) {
      const jsonValue = item.headerImage.jsonValue as SitecoreImageValue;
      if (jsonValue.value) {
        const imageData = jsonValue.value;
        imageValue = {
          src: imageData.src || '',
          alt: imageData.alt || titleValue || 'Topic image',
        };
      }
    } else if (item.headerImage?.jsonValue && typeof item.headerImage.jsonValue === 'string') {
      imageValue.src = item.headerImage.jsonValue;
    }

    return {
      Title: { value: titleValue } as TextField,
      CalltoActionLinkMain: {
        value: {
          href: titleHref, // Use URL from TagBlog object
          text: 'Read More',
          target: '_self',
        },
      } as LinkField,
      IntroText: {
        value: truncatedContent,
      } as RichTextField,
      Image: {
        value: imageValue,
      } as ImageField,
      blogTag: {
        value: tagText ? `${tagText}` : '',
      } as RichTextField,
      blogDate: {
        value: formattedDate ? `${formattedDate}` : '',
      } as RichTextField,
      Category: { value: '' } as TextField,
    };
  });

  const handlePreviousPage = () => {
    loadPrevious();
  };

  const handleNextPage = () => {
    loadMore();
  };

  return (
    <div className="bsw-blog-container px-4 py-8">
      <h2 className="font-sharp-sans-bold font-bold mb-6 pb-6 text-primary-a3 border-b border-secondary-a4">
        {getDynamicTitle()}
      </h2>

      <>
        {/* Cards Grid */}
        <div className="grid gap-10">
          {transformedCards.map((card, i) => (
            <CardItem
              key={`${data[i]?.id || i}`}
              fields={card}
              CardOrientation="horizontalequal"
              GridParameters=""
              LinkType="Card"
              HideImage="0"
              HideBorder="1"
              UseTitleAsLinkText="0"
              SwapImage="1"
              ShowHeadingArrow={true}
            />
          ))}
        </div>

        {/* Load More button - only show on first page when we suspect there are more items */}
        {shouldShowLoadMore && (
          <div className="flex justify-center mt-8">
            <button
              onClick={handleNextPage}
              disabled={loading}
              className="px-6 py-3 bg-primary-a3 text-white rounded-md hover:bg-primary-a2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              {loading ? 'Loading...' : 'Load More'}
            </button>
          </div>
        )}

        {/* Pagination - only show if there are actually more pages available or we're not on first page */}
        {shouldShowPagination && (
          <div className="flex justify-center mt-8">
            <Pagination
              hasNextPage={hasNextPage}
              hasPreviousPage={hasPreviousPage}
              onNextPage={handleNextPage}
              onPreviousPage={handlePreviousPage}
              loading={loading}
            />
          </div>
        )}
      </>
    </div>
  );
};
