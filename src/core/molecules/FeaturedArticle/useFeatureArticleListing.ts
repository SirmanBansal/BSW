import { useState, useEffect } from 'react';
import { createGraphQLClientFactory } from '@sitecore-content-sdk/nextjs/client';
import scConfig from 'sitecore.config';
import { FeaturedArticleGraphQLResult, FeaturedArticlesResponse } from './FeaturedArticle.types';
import { sortArticlesByDate } from 'src/utils/blog/mapGraphQLToArticleItem';

// GraphQL Query for Featured Articles
const FEATURED_ARTICLES_QUERY = `
query FeaturedArticles($contextPath: String, $pageSize: Int = 50, $cursor: String,$now: String) {
  search(
    where: {
      AND: [
        { name: "_path", value: $contextPath, operator: EQ }
        { name: "_templates", value: "6ebc61c6-0ce0-49e7-9016-d1ba27723834", operator: EQ }
        { name: "Trending", value: "1", operator: NEQ }
        { name: "Featured", value: "1", operator: EQ }
        { name: "startDate", value: $now, operator: LTE }
        { name: "endDate", value: $now, operator: GTE }
      ]
    }
    first: $pageSize
    after: $cursor
  ) {
    pageInfo {
      endCursor
      hasNext
    }
    results { 
      Topic: parent {
        name
        articleTag: field(name: "Title") {
          value
        }
      }
      CalltoActionLinkMain: url {
        url
      }
      Title: field(name: "Title") {
        jsonValue
      }
   
      publishDate: field(name: "publishDate") {
        jsonValue
      }
      revisedDate: field(name: "RevisedDate") {
        jsonValue
      }
      startDate: field(name: "startDate") {
        jsonValue
      }
      endDate: field(name: "endDate") {
        jsonValue
      }
      Image: field(name: "headerImage") {
        jsonValue
      }
      TagBlog: field(name: "tagBlog") {
        ... on MultilistField {
          targetItems {
            name
            url {
              url
            }
            blogTag: field(name: "Title") {
              jsonValue
            }
          }
        }
      }
    }
  }
}
`;

export const useFeaturedArticles = (contextPath: string, pageSize: number = 50) => {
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

        let allResults: FeaturedArticleGraphQLResult[] = [];
        let cursor: string | null = null;
        let hasNext = true;

        while (hasNext) {
          const result: FeaturedArticlesResponse =
            await graphQLClient.request<FeaturedArticlesResponse>(FEATURED_ARTICLES_QUERY, {
              contextPath,
              pageSize,
              cursor,
              now: new Date().toISOString(),
            });

          if (result?.search?.results) {
            allResults = [...allResults, ...result?.search?.results];
          }

          cursor = result?.search?.pageInfo?.endCursor || null;
          hasNext = result?.search?.pageInfo?.hasNext ?? false;
        }

        const sortedResults = sortArticlesByDate(allResults);
        setData({
          search: {
            results: sortedResults,
            pageInfo: { endCursor: cursor || '', hasNext: hasNext },
          },
        });
      } catch (err) {
        setError(err instanceof Error ? err : new Error('Unknown error'));
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [contextPath, pageSize]);

  return { data, loading, error };
};
