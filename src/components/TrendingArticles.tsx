import { JSX } from 'react';
import { TrendingArticlesDataProps } from 'src/core/molecules/TrendingArticles/TrendingArticles.types';
import CardItem from 'src/core/molecules/ContentCard/CardItem';
import { useI18n } from 'next-localization';
import { useTrendingArticles } from 'src/core/molecules/TrendingArticles/useTrendingArticlesListing';
import { mapTrendingGraphQLToCardItem } from 'src/utils/blog/mapGraphQLToArticleItem';
import { cn } from 'src/core/lib/utils';

export const Default = (props: TrendingArticlesDataProps): JSX.Element | null => {
  const contextPath = props?.page?.layout?.sitecore?.route?.itemId || '';
  const { t } = useI18n();
  const { data: graphqlData } = useTrendingArticles(contextPath);
  const trendingArticleMainData = graphqlData?.search?.results?.map((article) =>
    mapTrendingGraphQLToCardItem(article, true)
  );

  const trendingArticlePrimary = trendingArticleMainData?.[0];
  const trendinArticleSecondary = trendingArticleMainData?.slice(1, 4);

  if (!trendingArticleMainData?.length) {
    return null;
  }

  return (
    <div
      className={cn({
        'bg-section-light shadow-section-inset':
          Number(props?.params?.DynamicPlaceholderId) % 2 === 0,
      })}
    >
      <section
        id={props?.params?.DynamicPlaceholderId || ''}
        className={cn(
          'w-full bsw-blog-container blog-tag relative',
          'flex gap-9 sm:flex-row flex-col',
          'py-10 sm:py-14 lg:py-16'
        )}
      >
        {/* waterMark for mobile */}
        <div className="flex items-center justify-start w-full sm:hidden">
          <span className="font-sharp-sans-bold text-primary-a3 text-4xl opacity-60">
            {t('Trending').toLowerCase()}
          </span>
        </div>

        {/* waterMark for desktop */}
        <div className="water flex-shrink-0 relative hidden sm:block">
          <div className="h-[300px]  flex items-center justify-center sm:w-[100px]">
            <div className="absolute whitespace-nowrap origin-center transform -rotate-90 ">
              <span className="font-sharp-sans-bold text-primary-a3 text-6xl leading-11 opacity-60">
                {t('Trending').toLowerCase()}
              </span>
            </div>
          </div>
        </div>

        {/* trending articles content */}
        <div className="flex flex-col-reverse gap-9 md:flex-row">
          <div className="flex-1 flex-grow-0 basis-[50%] gap-9 flex flex-col">
            {trendinArticleSecondary &&
              trendinArticleSecondary?.length > 0 &&
              trendinArticleSecondary?.map((blog, index) => {
                return (
                  <CardItem
                    key={index}
                    fields={blog.fields}
                    CardOrientation="vertical"
                    GridParameters=""
                    LinkType="Card"
                    HideImage={'1'}
                    HideBorder="1"
                    UseTitleAsLinkText="0"
                    SwapImage="1"
                    ShowHeadingArrow={true}
                  />
                );
              })}
          </div>
          <div className="flex-1 flex-grow-0 basis-[50%]">
            {trendingArticlePrimary && (
              <CardItem
                fields={trendingArticlePrimary?.fields}
                CardOrientation="vertical"
                GridParameters=""
                LinkType="Card"
                HideImage={'0'}
                HideBorder="1"
                UseTitleAsLinkText="0"
                SwapImage="1"
                ShowHeadingArrow={true}
              />
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Default;
