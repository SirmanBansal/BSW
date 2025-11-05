/**
 * Type definitions for ProviderInsurance component
 */

/**
 * Insurance item data structure from JSON
 */
export interface InsuranceItem {
  insurancePlanCarrier: string;
  insuranceProduct: string;
}

/**
 * Processed accordion item structure
 */
export interface AccordionItem {
  id: string;
  url: string;
  name: string;
  displayName: string;
  fields: {
    Header: { value: string };
    Content: { value: string };
  };
}

/**
 * Sitecore rendering parameters
 */
export interface ProviderInsuranceParams {
  styles?: string;
  RenderingIdentifier?: string;
}

/**
 * Insurance modal data structure
 */
export interface InsuranceModalData {
  insuranceModalText?: {
    jsonValue?: {
      value?: string;
    };
  };
}

/**
 * Provider insurance details data structure
 */
export interface ProviderInsuranceDetailsData {
  insurance?: {
    jsonValue?: {
      value?: string;
    };
  };
}

/**
 * Sitecore fields data structure
 */
export interface ProviderInsuranceFieldsData {
  ProviderInsuranceDetails?: ProviderInsuranceDetailsData;
  InsuranceModal?: InsuranceModalData;
}

/**
 * Sitecore rendering fields structure
 */
export interface ProviderInsuranceFields {
  data?: ProviderInsuranceFieldsData;
}

/**
 * Sitecore rendering structure
 */
export interface ProviderInsuranceRendering {
  fields?: ProviderInsuranceFields;
}

/**
 * Main component props interface
 */
export interface ProviderInsuranceProps {
  params?: ProviderInsuranceParams;
  rendering?: ProviderInsuranceRendering;
}

/**
 * Component state interfaces
 */
export interface ProviderInsuranceState {
  searchValue: string;
  isFocused: boolean;
  isModalOpen: boolean;
}

/**
 * Hook return types
 */
export interface UseInsuranceDataReturn {
  insuranceData: AccordionItem[];
  filteredInsuranceData: AccordionItem[];
  isLoading: boolean;
  error: string | null;
}
