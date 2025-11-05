import { useRelatedArticleListing } from 'src/core/molecules/RelatedArticle/useRelatedArticleListing';
import {
  RelatedArticle,
  RelatedArticleCard,
} from 'src/core/molecules/RelatedArticle/RelatedArticleCard';
import { useI18n } from 'next-localization';

interface RelatedArticleProps {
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

export const Default = (props: RelatedArticleProps) => {
  const contextPath = props?.page?.layout?.sitecore?.route?.itemId || '';
  const { data: graphqlData } = useRelatedArticleListing(contextPath);
  const relatedArticleData: RelatedArticle[] = graphqlData?.search?.results || [];
  const { t } = useI18n();

  return (
    <div className="col-12 sxa-bordered bg-section-light md:py-16 py-10">
      <div className="flex flex-col gap-6 px-4 bsw-container mx-auto">
        <h2 className="font-sharp-sans-semibold text-3xl leading-9 text-primary-a2 ">
          {t('Related Articles')}
        </h2>
        <div className="flex flex-wrap md:flex-nowrap w-full max-w-full gap-6">
          {relatedArticleData.slice(0, 3).map((article) => (
            <div key={article.id} className="w-full md:w-1/3">
              <RelatedArticleCard data={article} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
export default Default;
