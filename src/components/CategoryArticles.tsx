import { CategoryArticleProps } from 'src/core/molecules/CategoryArticles/CategoryArticles.types';
import { useCategoryArticles } from 'src/core/molecules/CategoryArticles/useCategoryArticleListing';
import CardItem from 'src/core/molecules/ContentCard/CardItem';
import { mapGraphQLToCardItem } from 'src/utils/blog/mapGraphQLToArticleItem';
import { cn } from 'src/core/lib/utils';
import { useMemo } from 'react';
export const Default = ({ params, page }: CategoryArticleProps) => {
  const contextPath = params?.Category || '';
  const { data: graphqlData, categoryItem } = useCategoryArticles(contextPath, page?.locale || '');
  const categoryArticlesData = graphqlData?.search?.results
    ?.map((article) => mapGraphQLToCardItem(article, false))
    ?.slice(0, 4);

  // Calculate dynamic height based on text width
  const calculateWatermarkHeight = useMemo(() => {
    if (!categoryItem) return 300;

    // Create a temporary canvas to measure text width
    const canvas = document.createElement('canvas');
    const context = canvas.getContext('2d');

    if (!context) return 300;

    // Set font properties to match the watermark text
    context.font = 'bold 3.75rem Sharp Sans, sans-serif'; // text-6xl equivalent
    const textWidth = context.measureText(categoryItem.toLowerCase()).width;

    // Add some padding and ensure minimum height
    const calculatedHeight = Math.max(300, textWidth + 100);

    return calculatedHeight;
  }, [categoryItem]);

  return (
    <div
      className={cn({
        'bg-section-light shadow-section-inset': Number(params?.DynamicPlaceholderId) % 2 === 0,
      })}
    >
      <section
        id={params?.DynamicPlaceholderId || ''}
        className={cn(
          'w-full bsw-blog-container blog-tag relative',
          'flex gap-9 sm:flex-row flex-col',
          'py-10 sm:py-14 lg:py-16 '
        )}
      >
        {/* waterMark for mobile */}
        <div className=" flex items-center justify-start w-full sm:hidden">
          <span className="font-sharp-sans-bold text-primary-a3 text-4xl opacity-60">
            {categoryItem?.toLowerCase()}
          </span>
        </div>
        {/* waterMark for desktop */}
        <div className="water flex-shrink-0 relative hidden sm:block">
          <div
            className="flex items-center justify-center sm:w-[100px]"
            style={{
              height: `${calculateWatermarkHeight}px`,
            }}
          >
            <div className="absolute whitespace-nowrap origin-center transform -rotate-90">
              <span className="font-sharp-sans-bold text-primary-a3 text-6xl leading-11 opacity-60">
                {categoryItem?.toLowerCase()}
              </span>
            </div>
          </div>
        </div>

        {/* category articles */}
        <div className="flex-1 flex flex-col gap-10">
          {categoryArticlesData &&
            categoryArticlesData?.length > 0 &&
            categoryArticlesData?.map((item, index: number) => (
              <CardItem
                key={index}
                fields={item.fields}
                CardOrientation="horizontalequal"
                GridParameters=""
                LinkType="Card"
                HideImage={'0'}
                HideBorder="1"
                UseTitleAsLinkText="0"
                SwapImage="1"
                ShowHeadingArrow={true}
              />
            ))}
        </div>
      </section>
    </div>
  );
};
export default Default;
