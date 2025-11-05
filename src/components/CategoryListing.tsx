import { JSX } from 'react';
import { useCategoryListing } from 'src/core/molecules/CategoryLisitng/useCategoryListing';
import { mapGraphQLToCardItem } from 'src/utils/blog/mapGraphQLToArticleItem';
import CardItem from 'src/core/molecules/ContentCard/CardItem';
import { cn } from 'src/core/lib/utils';

interface CategoryListingProps {
  page?: {
    layout?: {
      sitecore?: {
        route?: {
          itemId?: string;
        };
      };
    };
  };
  params?: { dynamicPlaceholderId: string };
}
export const Default = (props: CategoryListingProps): JSX.Element => {
  const contextPath = props?.page?.layout?.sitecore?.route?.itemId || '';
  const { data: graphqlData } = useCategoryListing(contextPath);
  // section 1 Data
  const Category_article_data1 = graphqlData?.search?.results
    ?.map((article) => mapGraphQLToCardItem(article, false))
    ?.slice(0, 3);
  // section 2 Data
  const trending_article_primary = graphqlData?.search?.results?.map((article) =>
    mapGraphQLToCardItem(article, true)
  )[4];
  const trending_article_secondary = graphqlData?.search?.results
    ?.map((article) => mapGraphQLToCardItem(article, true))
    ?.slice(4, 7);
  // section 3 Data
  const single_card_data = graphqlData?.search?.results?.map((article) =>
    mapGraphQLToCardItem(article, true)
  )[7];
  const Category_article_data2 = graphqlData?.search?.results
    ?.map((article) => mapGraphQLToCardItem(article, true))
    ?.slice(8, 11);

  return (
    <>
      <div className="bg-section-light shadow-section-inset">
        <section
          id={'Category-list-1'}
          className={cn(
            'w-full bsw-blog-container relative',
            'flex flex-col gap-10',
            'py-10 sm:py-14 lg:py-16'
          )}
        >
          {Category_article_data1 &&
            Category_article_data1?.length > 0 &&
            Category_article_data1?.map((item, index: number) => (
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
        </section>
      </div>
      {/* Tending Articles Types */}
      <section
        id={'Category-list-2'}
        className={cn(
          'w-full bsw-blog-container relative',
          'flex flex-col-reverse gap-9',
          'md:flex-row',
          'py-10 sm:py-14 lg:py-16'
        )}
      >
        <div className="flex-1 flex-grow-0 basis-[50%] gap-9 flex flex-col">
          {trending_article_secondary &&
            trending_article_secondary?.length > 0 &&
            trending_article_secondary?.map((blog, index) => {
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
          {trending_article_primary && (
            <CardItem
              fields={trending_article_primary?.fields}
              CardOrientation="vertical"
              GridParameters=""
              LinkType="Card"
              HideImage={'0'}
              HideBorder="1"
              UseTitleAsLinkText="0"
              SwapImage="1"
            />
          )}
        </div>
      </section>
      <section
        id={'Category-list-3'}
        className={cn(
          'w-full bsw-blog-container relative',
          'py-10 sm:py-14 lg:py-16',
          'flex flex-col gap-10'
        )}
      >
        {/* Single  Card Item */}
        {single_card_data && (
          <CardItem
            //   key={"single_card_data"}
            fields={single_card_data?.fields}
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
        {/* Category Article 2  */}

        {Category_article_data2 &&
          Category_article_data2?.length > 0 &&
          Category_article_data2?.map((item, index: number) => (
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
      </section>
    </>
  );
};
