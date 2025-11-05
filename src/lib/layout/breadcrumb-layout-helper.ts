import { LayoutServiceData } from '@sitecore-content-sdk/nextjs';
import { Breadcrumb as BreadcrumbType } from 'src/types/Breadcrumb.types';

export interface NavigationFilterItem {
  id: string;
  url: string;
  name: string;
  displayName: string;
  fields: {
    Key: {
      value: string;
    };
  };
}

export interface NavigationFilter {
  jsonValue: NavigationFilterItem[];
}

export interface BreadcrumbAncestor {
  url?: { path?: string };
  pageTitle?: { value?: string };
  navigationTitle?: { value?: string };
  template?: { id?: string } | null;
  navigationFilter?: NavigationFilter;
}

export const breadcrumbQuery = `
          breadCrumbsCurrentUrl:url {
            path
          }
          breadCrumbsCurrentPageTitle: field(name: "Title") {
            value
          }
          breadCrumbsCurrentNavigationTitle: field(name: "NavigationTitle") {
            value
          }
          navigationFilter:field(name:"NavigationFilter") {
            jsonValue
          }
          hideBreadcrumb:field(name:"HideBreadcrumb") {
            value
          }
          breadCrumbsCurrentTemplateID: template {
              id
            }
          breadCrumbsAncestors: ancestors {
            url {
              path
            }
            pageTitle:field(name:"Title") {
              value
            }
            navigationTitle:field(name:"NavigationTitle") {
              value
            }
           navigationFilter:field(name:"NavigationFilter") {
            jsonValue
          }
            template {
                id
              }
          }
`;

export type BreadcrumData = {
  breadCrumbsCurrentUrl: {
    path: string;
  };
  breadCrumbsCurrentPageTitle: {
    value: string;
  };
  breadCrumbsCurrentNavigationTitle: {
    value: string;
  };
  breadCrumbsCurrentTemplateID: {
    value: string;
  };
  navigationFilter?: NavigationFilter;
  hideBreadcrumb?: {
    value: string;
  };
  breadCrumbsAncestors: BreadcrumbAncestor[];
};

export type BreadcrumbLayoutData = BreadcrumData & {
  rendered: LayoutServiceData;
};

export class BreadcrumbLayoutHelper {
  /**
   * Check if a breadcrumb should be hidden based on navigationFilter
   * Logic:
   * - If NavigationFilter is checked (has "breadcrumb" key): Hide the breadcrumb item
   *   (This hides the value from NavigationCaption if present, otherwise hides PageTitle)
   * - If NavigationFilter is NOT checked: Show breadcrumb normally (default behavior)
   */
  private static shouldHideBreadcrumb(navigationFilter?: NavigationFilter): boolean {
    if (!navigationFilter?.jsonValue || navigationFilter.jsonValue.length === 0) {
      // NavigationFilter is empty/not checked - show breadcrumb (default behavior)
      return false;
    }

    // Check if NavigationFilter contains "breadcrumb" key - if yes, hide the item
    return navigationFilter.jsonValue.some((filter) => filter.fields?.Key?.value === 'breadcrumb');
  }

  static getBreadcrumbs(breadcrumbAncestors: BreadcrumbAncestor[]): BreadcrumbType[] {
    return breadcrumbAncestors
      .filter((breadcrumb) => !this.shouldHideBreadcrumb(breadcrumb.navigationFilter))
      .map((breadcrumb) => {
        // Priority: NavigationCaption (NavigationTitle) first, then Title
        // If both empty, PageTitle will be empty string
        const title = breadcrumb?.navigationTitle?.value || breadcrumb?.pageTitle?.value || '';

        return {
          PageTitle: title,
          templateId: { id: breadcrumb?.template?.id || '' },
          Url: breadcrumb?.url?.path || '',
          HideInBreadcrumb: false,
        };
      });
  }

  static getBreadcrumbsFromLayout(itemContext: BreadcrumbLayoutData): BreadcrumbType[] {
    let breadCrumbsContext: BreadcrumbType[] = [];

    if (
      itemContext.breadCrumbsCurrentUrl &&
      itemContext.breadCrumbsAncestors &&
      itemContext.breadCrumbsCurrentUrl?.path &&
      !(itemContext.breadCrumbsCurrentUrl?.path === '/')
    ) {
      const tempBreadCrumbs = itemContext.breadCrumbsAncestors.reverse();
      const parseBreadCrumbs = (breadCrumbContext: BreadcrumbAncestor[]): BreadcrumbType[] => {
        return breadCrumbContext
          .filter((breadcrumb) => !this.shouldHideBreadcrumb(breadcrumb.navigationFilter))
          .map((breadcrumb: BreadcrumbAncestor) => {
            // Priority: NavigationCaption (NavigationTitle) first, then Title
            // If both empty, PageTitle will be empty string
            const title = breadcrumb?.navigationTitle?.value || breadcrumb?.pageTitle?.value || '';

            return {
              PageTitle: title,
              templateId: { id: breadcrumb?.template?.id || '' },
              Url: breadcrumb?.url?.path || '',
              HideInBreadcrumb: false,
            };
          });
      };

      // Add current page to breadcrumbs if it shouldn't be hidden
      const currentPageBreadcrumb: BreadcrumbAncestor = {
        url: itemContext.breadCrumbsCurrentUrl,
        pageTitle: itemContext.breadCrumbsCurrentPageTitle,
        navigationTitle: itemContext.breadCrumbsCurrentNavigationTitle,
        template: { id: itemContext.breadCrumbsCurrentTemplateID?.value || '' },
        navigationFilter: itemContext.navigationFilter,
      };

      if (!this.shouldHideBreadcrumb(currentPageBreadcrumb.navigationFilter)) {
        tempBreadCrumbs.push(currentPageBreadcrumb);
      }

      breadCrumbsContext = parseBreadCrumbs(tempBreadCrumbs)?.filter((x) => !x.HideInBreadcrumb);
    }

    return breadCrumbsContext;
  }
}
