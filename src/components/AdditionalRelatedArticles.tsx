import { useAdditonalArticleListing } from 'src/core/molecules/AdditionalArticle/useAdditonalArticleListing';
import CardItem from 'src/core/molecules/ContentCard/CardItem';
import { mapGraphQLToCardItem } from 'src/utils/blog/mapGraphQLToArticleItem';
import { useI18n } from 'next-localization';
interface AdditonalRelatedArticleProps {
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
export const Default = (props: AdditonalRelatedArticleProps) => {
  const contextPath = props?.page?.layout?.sitecore?.route?.itemId || '';
  const { t } = useI18n();

  const { data: graphqlData } = useAdditonalArticleListing(contextPath);
  const additionalRelatedArticles = graphqlData?.search?.results
    ?.slice(3) // Skip first 3 results
    ?.sort(() => Math.random() - 0.5) // Randomize array
    ?.map((article) => mapGraphQLToCardItem(article, false))
    .slice(4, 7);

  return (
    <div className="hidden md:flex flex-col gap-6 ">
      <div className="text-3xl font-sharp-sans-semibold text-secondary-a1">
        {t('Youmayalsolike')}
      </div>

      <div className="flex flex-col gap-6">
        {additionalRelatedArticles &&
          additionalRelatedArticles?.length > 0 &&
          additionalRelatedArticles?.map((item, index) => (
            <CardItem
              key={index}
              fields={item.fields}
              CardOrientation="vertical"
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
    </div>
  );
};
export default Default;
