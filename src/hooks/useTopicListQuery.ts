import { useState, useEffect, useCallback, useMemo } from 'react';
import { useSitecore } from '@sitecore-content-sdk/nextjs';
import { createGraphQLClientFactory } from '@sitecore-content-sdk/nextjs/client';
import scConfig from 'sitecore.config';
import { PAGINATION_CONFIG } from 'src/constants/pagination';

const TOPIC_LIST_QUERY = `query TopicList($contextItem: String!, $pageSize: Int = 50, $cursor: String) {

  Breadcrumb: item(path: $contextItem, language: "en") {

    topic: id

    name

    topicTitle: field(name: "Title") {

      jsonValue

    }

    Category: parent {

      categoryTitle: field(name: "Title") {
        jsonValue
      }

    }

  }

  search(

    where: {

      AND: [

        { name: "_path", value: $contextItem, operator: EQ }

        {

          name: "_templates"

          value: "6ebc61c6-0ce0-49e7-9016-d1ba27723834"

          operator: EQ

        }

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

      id

      pageURL:url {

        url

      }

      updated: field(name: "__updated") {

        jsonValue

      }

      revisedDate: field(name: "RevisedDate") {

        jsonValue

      }

      title: field(name: "Title") {

        jsonValue

      }

      content: field(name: "Content") {

        jsonValue

      }

      publishDate: field(name: "publishDate") {

        jsonValue

      }

      headerImage: field(name: "headerImage") {

        jsonValue

      }

      TagBlog: field(name: "tagBlog") {

        ... on MultilistField {

          targetItems {

            url {

              url

            }

            Title: field(name: "Title") {

              jsonValue

            }

          }

        }

      }

    }

  }

}
`;

type SitecoreField<T = string> = T | { jsonValue: T };

interface TopicItem {
  id: string;
  topic?: {
    topicTitle?: { jsonValue: string };
  };
  category?: {
    parent?: {
      categoryTitle?: { jsonValue: { value: string } };
    };
  };
  updated?: { jsonValue: string };
  revisedDate?: { jsonValue: string };
  title?: SitecoreField<string>;
  content?: SitecoreField<string>;
  publishDate?: { jsonValue: string };
  headerImage?: { jsonValue: string | object | null };
  TagBlog?: {
    targetItems: Array<{
      id: string;
      name: string;
      url: { url: string };
      Title: { jsonValue: string };
    }>;
  };
  pageURL: { url: string };
}

interface PageInfo {
  endCursor: string | null;
  hasNext: boolean;
}

interface TopicListResponse {
  Breadcrumb: {
    Category: {
      categoryTitle: { jsonValue: { value: string } };
    };
  };
  search: {
    pageInfo: PageInfo;
    results: TopicItem[];
  };
}

interface UseTopicListQueryResult {
  categoryName: string;
  data: TopicItem[];
  loading: boolean;
  error: string | null;
  pageInfo: PageInfo | null;
  loadMore: () => void;
  loadPrevious: () => void;
  refetch: () => void;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
  shouldShowPagination: boolean;
  shouldShowLoadMore: boolean;
  getDynamicTitle: () => string;
}

// Helper function to safely extract values from Sitecore fields
export const extractFieldValue = (field: unknown): string => {
  if (!field) return '';
  if (typeof field === 'string') return field;

  // Handle nested structure: field.jsonValue.value
  if (typeof field === 'object' && field !== null) {
    const fieldObj = field as Record<string, unknown>;
    if (fieldObj.jsonValue) {
      if (typeof fieldObj.jsonValue === 'string') {
        return fieldObj.jsonValue;
      }
      if (typeof fieldObj.jsonValue === 'object' && fieldObj.jsonValue !== null) {
        const jsonValueObj = fieldObj.jsonValue as Record<string, unknown>;
        if (jsonValueObj.value && typeof jsonValueObj.value === 'string') {
          return jsonValueObj.value;
        }
      }
    }
    // Direct value property
    if (fieldObj.value && typeof fieldObj.value === 'string') {
      return fieldObj.value;
    }
  }

  return '';
};

export const useTopicListQuery = (
  pageSize: number = PAGINATION_CONFIG.DEFAULT_PAGE_SIZE
): UseTopicListQueryResult => {
  const { page } = useSitecore();
  const [data, setData] = useState<TopicItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [categoryName, setCategoryName] = useState<string>('');
  const [pageInfo, setPageInfo] = useState<PageInfo | null>(null);
  const [cursors, setCursors] = useState<string[]>([]);
  const [currentPageIndex, setCurrentPageIndex] = useState(0);

  const contextItem = page.layout.sitecore?.route?.itemId;
  const graphQLClient = useMemo(
    () =>
      createGraphQLClientFactory({
        api: scConfig.api,
        retries: scConfig.retries.count,
        retryStrategy: scConfig.retries.retryStrategy,
      })(),
    []
  );

  const fetchData = useCallback(
    async (cursor?: string) => {
      if (!contextItem) {
        setError('Context item not available');
        return;
      }

      setLoading(true);
      setError(null);

      try {
        const response = await graphQLClient.request<TopicListResponse>(TOPIC_LIST_QUERY, {
          contextItem,
          pageSize,
          cursor,
        });

        const sortedResults = response.search.results.sort((a, b) => {
          const dateA = new Date(a.publishDate?.jsonValue || a.updated?.jsonValue || '');
          const dateB = new Date(b.publishDate?.jsonValue || b.updated?.jsonValue || '');
          return dateB.getTime() - dateA.getTime(); // Sort by publishDate descending
        });

        setCategoryName(response.Breadcrumb.Category.categoryTitle.jsonValue.value);
        setData(sortedResults);
        setPageInfo(response.search.pageInfo);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An error occurred');
      } finally {
        setLoading(false);
      }
    },
    [contextItem, pageSize, graphQLClient]
  );

  const loadMore = () => {
    if (pageInfo?.hasNext && pageInfo.endCursor) {
      const newCursors = [...cursors];
      if (currentPageIndex === cursors.length) {
        newCursors.push(pageInfo.endCursor);
        setCursors(newCursors);
      }
      setCurrentPageIndex(currentPageIndex + 1);
      fetchData(pageInfo.endCursor);
    }
  };

  const loadPrevious = () => {
    if (currentPageIndex > 0) {
      const previousPageIndex = currentPageIndex - 1;
      setCurrentPageIndex(previousPageIndex);
      const cursor = previousPageIndex === 0 ? undefined : cursors[previousPageIndex - 1];
      fetchData(cursor);
    }
  };

  const refetch = useCallback(() => {
    setCurrentPageIndex(0);
    setCursors([]);
    fetchData();
  }, [fetchData]);

  useEffect(() => {
    if (contextItem) {
      refetch();
    }
  }, [contextItem, pageSize, refetch]);

  // Get dynamic title from topic or category
  const getDynamicTitle = (): string => {
    if (data.length === 0) return 'Health Insights / Holistic Wellness Topics';

    const firstItem = data[0];
    const topicTitle = extractFieldValue(firstItem.topic?.topicTitle);
    const categoryTitle = extractFieldValue(firstItem.category?.parent?.categoryTitle);

    if (topicTitle && categoryTitle) {
      return `${categoryTitle} / ${topicTitle}`;
    } else if (topicTitle) {
      return topicTitle;
    } else if (categoryTitle) {
      return categoryTitle;
    }

    return 'Health Insights / Holistic Wellness Topics';
  };

  // Always show pagination if there are more pages available OR if user has navigated away from first page
  // This ensures both buttons are always visible when pagination is needed
  const shouldShowPagination = pageInfo?.hasNext || currentPageIndex > 0;

  // Don't show Load More button - we're using pagination instead
  const shouldShowLoadMore = false;

  return {
    data,
    loading,
    categoryName,
    error,
    pageInfo,
    loadMore,
    loadPrevious,
    refetch,
    hasNextPage: pageInfo?.hasNext || false,
    hasPreviousPage: currentPageIndex > 0,
    shouldShowPagination: shouldShowPagination || false,
    shouldShowLoadMore: shouldShowLoadMore || false,
    getDynamicTitle,
  };
};
