export interface CategoryArticleParams {
  DynamicPlaceholderId: string;
  Category: string;
}
export interface CategoryArticleProps {
  params: CategoryArticleParams;
  page?: {
    locale: string;
  };
}
