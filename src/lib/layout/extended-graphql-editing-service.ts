import { EditingService } from '@sitecore-content-sdk/nextjs/editing';
import {
  BreadcrumbLayoutData,
  BreadcrumbLayoutHelper,
  breadcrumbQuery,
} from './breadcrumb-layout-helper';
import { debug } from '@sitecore-content-sdk/nextjs';
import {
  EditingOptions,
  GraphQLEditingQueryResponse,
  EditingServiceConfig,
} from '@sitecore-content-sdk/core/types/editing/editing-service';
import { LayoutKind } from '@sitecore-content-sdk/core/editing';
import { FetchOptions } from '@sitecore-content-sdk/core/client';
import { LayoutRouteService } from './layout-route-service';

/**
 * The dictionary query default page size.
 */
const PAGE_SIZE = 1000;

/**
 * GraphQL query for fetching editing data (without breadcrumbs to reduce nesting).
 */
export const query = /* GraphQL */ `
 query EditingQuery(
    $siteName: String!
    $itemId: String!
    $language: String!
    $version: String
    $after: String
    $pageSize: Int = ${PAGE_SIZE}
) {
    item(path: $itemId, language: $language, version: $version) {
      rendered
    }
    site {
      siteInfo(site: $siteName) {
        dictionary(language: $language, first: $pageSize, after: $after) {
          results {
            key
            value
          }
          pageInfo {
            endCursor
            hasNext
          }
        }
      }
    }
  }
`;

/**
 * Separate GraphQL query for fetching breadcrumb data to avoid nesting issues.
 */
export const breadcrumbDataQuery = /* GraphQL */ `
 query BreadcrumbQuery(
    $itemId: String!
    $language: String!
    $version: String
) {
    item(path: $itemId, language: $language, version: $version) {
      ${breadcrumbQuery}
    }
  }
`;

/**
 * GraphQL query for fetching dictionary data.
 * This query is used when the dictionary data is paginated.
 */
export const dictionaryQuery = /* GraphQL */ `
  query EditingDictionaryQuery(
    $siteName: String!
    $language: String!
    $after: String
    $pageSize: Int = ${PAGE_SIZE}
  ) {
    site {
      siteInfo(site: $siteName) {
        dictionary(language: $language, first: $pageSize, after: $after) {
          results {
            key
            value
          }
          pageInfo {
            endCursor
            hasNext
          }
        }
      }
    }
  }
`;

/**
 * Service for fetching editing data from Sitecore using the Sitecore's GraphQL API.
 * Expected to be used in XMCloud Pages preview (editing) Metadata Edit Mode.
 */
export class ExtendedGraphQLEditingService extends EditingService {
  private layoutRouteService: LayoutRouteService;

  /**
   * Fetch layout data using the Sitecore GraphQL endpoint.
   * @param {EditingServiceConfig} serviceConfig configuration
   */
  constructor(serviceConfig: EditingServiceConfig) {
    super(serviceConfig);
    this.layoutRouteService = new LayoutRouteService(this.getGraphQLClient());
  }

  /**
   * Fetches editing data. Provides the layout data and dictionary phrases
   * @param {object} variables - The parameters for fetching editing data.
   * @param {string} variables.siteName - The site name.
   * @param {string} variables.itemId - The item id (path) to fetch layout data for.
   * @param {string} variables.language - The language to fetch layout data for.
   * @param {string} variables.mode - The editing mode to fetch layout data for.
   * @param {string} [variables.version] - The version of the item (optional).
   * @param {LayoutKind} [variables.layoutKind] - The final or shared layout variant.
   * @param {FetchOptions} [fetchOptions] Options to override graphQL client details like retries and fetch implementation
   * @returns {Promise} The layout data and dictionary phrases.
   */
  async fetchEditingData(
    { siteName, itemId, language, version, layoutKind = LayoutKind.Final, mode }: EditingOptions,
    fetchOptions?: FetchOptions
  ) {
    debug.editing(
      'fetching editing data for %s %s %s %s',
      siteName,
      itemId,
      language,
      version,
      layoutKind
    );

    if (!siteName) {
      throw new RangeError('The site name must be a non-empty string');
    }

    if (!language) {
      throw new RangeError('The language must be a non-empty string');
    }

    let initDictionary: { key: string; value: string }[] = [];
    let hasNext = true;
    let after = '';

    const editModeHeader = mode === 'edit' ? 'true' : 'false';

    const requestFetchOptions = this.createFetchOptions(layoutKind, editModeHeader, fetchOptions);

    // Fetch main editing data
    const editingData = await this.getGraphQLClient().request<GraphQLEditingQueryResponse>(
      query,
      {
        siteName,
        itemId,
        version,
        language,
      },
      requestFetchOptions
    );

    // Fetch breadcrumb data separately to avoid nesting depth issues
    const breadcrumbData = await this.getGraphQLClient().request<{
      item: BreadcrumbLayoutData;
    }>(
      breadcrumbDataQuery,
      {
        itemId,
        version,
        language,
      },
      requestFetchOptions
    );

    // Process layout routing using the extracted service method
    await this.layoutRouteService.processLayoutRouting(
      editingData?.item,
      language,
      requestFetchOptions
    );

    const cleanBreadCrumbs = breadcrumbData?.item
      ? BreadcrumbLayoutHelper.getBreadcrumbsFromLayout(breadcrumbData.item)
      : [];

    if (editingData?.site?.siteInfo?.dictionary) {
      initDictionary = editingData.site.siteInfo.dictionary.results;
      hasNext = editingData.site.siteInfo.dictionary.pageInfo.hasNext;
      after = editingData.site.siteInfo.dictionary.pageInfo.endCursor;
    } else {
      hasNext = false;
    }

    const dictionary = await this.fetchDictionaryData(
      {
        siteName,
        language,
        initDictionary,
        hasNext,
        after,
      },
      fetchOptions
    );

    if (editingData?.item?.rendered) {
      return {
        layoutData: {
          sitecore: {
            ...editingData.item.rendered.sitecore,
            context: {
              ...editingData.item.rendered.sitecore.context,
              breadCrumbsContext: cleanBreadCrumbs,
            },
          },
        },
        dictionary,
      };
    }

    // If `rendered` is empty -> not found
    return {
      layoutData: {
        sitecore: {
          context: { pageEditing: true, language },
          route: null,
        },
      },
      dictionary,
    };
  }

  /**
   * Helper method to create FetchOptions with editing headers
   * This can be called by other services that need the same headers
   */
  public createFetchOptions(
    layoutKind: LayoutKind = LayoutKind.Final,
    editModeHeader: string = 'false',
    baseFetchOptions?: FetchOptions
  ): FetchOptions {
    const editingHeaders = {
      sc_layoutKind: layoutKind,
      sc_editMode: editModeHeader,
    };

    return {
      ...baseFetchOptions,
      headers: {
        ...baseFetchOptions?.headers,
        ...editingHeaders,
      },
    };
  }
}
