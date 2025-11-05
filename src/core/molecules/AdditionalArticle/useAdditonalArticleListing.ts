import { useState, useEffect } from 'react';
import { createGraphQLClientFactory } from '@sitecore-content-sdk/nextjs/client';
import scConfig from 'sitecore.config';
import {
  FeaturedArticleGraphQLResult,
  FeaturedArticlesResponse,
} from '../FeaturedArticle/FeaturedArticle.types';
import { sortArticlesByDate } from 'src/utils/blog/mapGraphQLToArticleItem';

// Related Articles specific response type
interface RelatedArticlesQueryResponse {
  contextItem: {
    id: string;
    Topic: {
      name: string;
      pageTitle: {
        value: string;
      };
      children: {
        results: FeaturedArticleGraphQLResult[];
      };
    };
  };
}

// GraphQL Query for Related Articles
const ADDITIONAL_ARTICLES_QUERY = `
query RelatedArticles(
  $contextItem: String!
  $language: String!
  $pageSize: Int = 50
  $cursor: String
) {
  contextItem: item(path: $contextItem, language: $language) {
    Topic: parent {
      name

      pageTitle: field(name: "Title") {
        value
      }

      children(first: $pageSize, after: $cursor) {
        results {
          id
          Topic: parent {
        name
        articleTag: field(name: "Title") {
          value
        }
        }
          Image: field(name: "headerImage") {
            jsonValue
          }

          Title: field(name: "Title") {
            jsonValue
          }
           CalltoActionLinkMain: url {
            url
          }

          content: field(name: "Content") {
            jsonValue
          }

          revisedDate: field(name: "revisedDate") {
            jsonValue
          }

          publishDate: field(name: "publishDate") {
            jsonValue
          }
        }
      }
    }
  }
}

`;

export const useAdditonalArticleListing = (contextPath: string, language: string = 'en') => {
  const [data, setData] = useState<FeaturedArticlesResponse | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      if (!contextPath) {
        return;
      }

      setLoading(true);
      setError(null);

      try {
        const graphQLClient = createGraphQLClientFactory({
          api: scConfig.api,
          retries: scConfig.retries.count,
          retryStrategy: scConfig.retries.retryStrategy,
        })();

        const result = await graphQLClient.request<RelatedArticlesQueryResponse>(
          ADDITIONAL_ARTICLES_QUERY,
          {
            contextItem: contextPath,
            language,
          }
        );

        let allResults: FeaturedArticleGraphQLResult[] = [];

        if (result?.contextItem?.Topic?.children?.results) {
          allResults = result.contextItem.Topic.children.results;
        }
        const sortedResults = sortArticlesByDate(allResults).filter(
          (article) =>
            article.id?.toString().toLowerCase() !== contextPath.split('-').join('').toLowerCase()
        );
        setData({
          search: {
            results: sortedResults,
            pageInfo: { endCursor: '', hasNext: false },
          },
        });
      } catch (err) {
        setError(err instanceof Error ? err : new Error('Unknown error'));
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [contextPath, language]);

  return { data, loading, error };
};
