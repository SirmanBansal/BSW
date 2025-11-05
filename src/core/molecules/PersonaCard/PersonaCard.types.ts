import { ImageField, LinkField, RichTextField, TextField } from '@sitecore-content-sdk/nextjs';
import { ComponentProps } from 'lib/component-props';

export type PersonaCardFields = ComponentProps & {
  fields: {
    ProviderImage?: ImageField; // Provider photo
    ProviderName?: TextField; // Provider Name
    ProviderLink?: LinkField; // Provider profile link
    Title?: RichTextField; // Title/Designation
    Role?: RichTextField; // Role/Position (e.g., "CEO", "Chief Surgeon")
    Specialties?: RichTextField;
    ProviderCityState?: RichTextField; // Combined City, State
    PhoneNumber?: TextField; // Phone number as plain text/number
    Email?: TextField; // Email as plain text
    ProviderDegreeGraduationYear?: RichTextField; // Combined Degree, Graduation Year
    Schooling?: RichTextField;
    ProviderPostGradActivityCityState?: RichTextField; // Combined Post Grad Activity, City and State
    Description?: RichTextField;
  };
  params?: {
    HeaderTag?: string;
    HideImage?: string;
    FieldNames?: string;
    DynamicPlaceholderId?: string;
  };
};
