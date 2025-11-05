import { JSX } from 'react';
import { cn } from 'src/core/lib/utils';
import CardItem from 'src/core/molecules/ContentCard/CardItem';
import { useFeaturedArticles } from 'src/core/molecules/FeaturedArticle/useFeatureArticleListing';
import { FeaturedArticleProps } from 'src/core/molecules/FeaturedArticle/FeaturedArticle.types';
import { mapGraphQLToCardItem } from 'src/utils/blog/mapGraphQLToArticleItem';
import { useI18n } from 'next-localization';

export const Default = (props: FeaturedArticleProps): JSX.Element => {
  const contextPath = props?.page?.layout?.sitecore?.route?.itemId || '';
  const { t } = useI18n();
  const { data: graphqlData } = useFeaturedArticles(contextPath);

  const featuredArticleMainDataMain = graphqlData?.search?.results?.map((article) =>
    mapGraphQLToCardItem(article, false)
  );
  const secondaryArticlesMain = featuredArticleMainDataMain?.slice(1, 4);
  const featuredArticleMainData = featuredArticleMainDataMain?.[0];

  // Determine the title based on whether it's a blog page or not
  const displayName = props?.page?.layout?.sitecore?.route?.displayName || '';
  const isBlogPage = displayName.toLowerCase() === 'blog';

  // Process the display name to handle special cases like "health-topics"
  const processDisplayName = (name: string) => {
    return name
      .replace(/-/g, ' ') // Remove dashes and replace with spaces
      .replace(/\b\w/g, (char) => char.toUpperCase()); // Capitalize first letter of each word
  };

  const titleText = isBlogPage ? 'Scrubbing In' : processDisplayName(displayName);
  return (
    <section
      id={props?.params?.dynamicPlaceholderId || ''}
      className={cn(
        'flex flex-col gap-6',
        'w-full bsw-container relative',
        'sm:gap-6',
        'md:flex-row md:gap-6',
        'py-10 sm:py-14 lg:py-16'
      )}
    >
      <div className={cn('mb-size-medium', 'block md:hidden', 'text-left')}>
        <div
          className={cn(
            'text-lg font-sharp-sans-semibold text-secondary-a1',
            'md:text-xl',
            'flex flex-row gap-3 items-center flex-wrap',
            'sm:flex-row sm:gap-1',
            'md:flex-row md:gap-1'
          )}
        >
          <span className="text-2xl font-sharp-sans-semibold text-secondary-a1 whitespace-nowrap">
            {t('RecentlyFeaturedOn')}
          </span>
          <h1
            className={cn(
              'text-primary-a3 text-2xl font-sharp-sans-bold whitespace-nowrap',
              'md:text-2xl'
            )}
          >
            {titleText}
          </h1>
        </div>
      </div>

      <div
        className={cn(
          // Mobile: full width
          'w-full',
          // Tablet: full width
          'sm:w-full',
          // Desktop: 70% width
          'md:flex-1 md:basis-[70%]'
        )}
      >
        {featuredArticleMainData && (
          <CardItem
            fields={featuredArticleMainData.fields}
            CardOrientation="vertical"
            GridParameters=""
            LinkType="Card"
            HideImage="0"
            HideBorder="1"
            UseTitleAsLinkText="0"
            SwapImage="1"
            ShowHeadingArrow={true}
          />
        )}
      </div>

      {/* Secondary Articles Sidebar */}
      <div
        className={cn(
          // Mobile: full width, stacked below main article
          'w-full',
          // Tablet: full width
          'sm:w-full',
          // Desktop: 30% width sidebar
          'md:flex-1 md:basis-[30%]'
        )}
      >
        {/* Header Section */}
        <div className={cn('mb-size-medium', 'hidden', 'md:block md:text-left')}>
          <div
            className={cn(
              'text-lg font-sharp-sans-semibold text-secondary-a1',
              'md:text-xl',
              'flex flex-col gap-1 items-center',
              'sm:flex-row sm:items-baseline sm:gap-1',
              'md:flex-col md:items-start md:gap-1'
            )}
          >
            <span className="text-2xl font-sharp-sans-semibold text-secondary-a1">
              {t('RecentlyFeaturedOn')}
            </span>
            <h1 className={cn('text-primary-a3 text-2xl font-sharp-sans-bold', 'md:text-2xl')}>
              {titleText}
            </h1>
          </div>
        </div>

        {/* Secondary Articles */}
        <div className={cn('flex flex-col gap-size-medium')}>
          {secondaryArticlesMain &&
            secondaryArticlesMain?.length > 0 &&
            secondaryArticlesMain?.map((article, index) => (
              <div
                key={index}
                className={cn(
                  // Mobile: full width cards
                  'w-full',
                  // Tablet: equal width in grid
                  'sm:w-full',
                  // Desktop: full width in stack
                  'md:w-full'
                )}
              >
                <CardItem
                  fields={article.fields}
                  CardOrientation="vertical"
                  GridParameters=""
                  LinkType="Card"
                  HideImage={index === 0 ? '0' : '1'}
                  HideBorder="1"
                  UseTitleAsLinkText="0"
                  SwapImage="1"
                  ShowHeadingArrow={true}
                />
              </div>
            ))}
        </div>
      </div>
    </section>
  );
};
