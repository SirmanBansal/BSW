export interface Coordinates {
  lat: number;
  lon: number;
}

export interface DailyHour {
  weekDayName: string;
  openingTime: string;
  closingTime: string;
  type: 'Hours' | 'Walk-in Hours';
  closed: boolean;
}

export interface OfficeHours {
  days: string;
  hours: string;
}

// Raw location data structure from API/JSON
export interface RawLocationData {
  locationID: string;
  locationName: string;
  locationPhone: string;
  locationStreet1: string;
  locationStreet2?: string;
  locationCity: string;
  locationState: string;
  locationZip: string;
  coordinates: {
    lat: string;
    lon: string;
  };
  distance: number;
  photoUrl: string | null;
  officeHours?: OfficeHours;
  openNow: boolean;
  openNowMessage: string;
  locationUrl: string;
  openSchedules: boolean;
  cta?: {
    link: string;
    text: string;
  };
}

export interface LocationData {
  locationID: string;
  locationName: string;
  locationPhone: string;
  locationStreet1: string;
  locationStreet2?: string;
  locationCity: string;
  locationState: string;
  locationZip: string;
  coordinates: Coordinates;
  distance: number;
  photoUrl: string | null;
  dailyHours: DailyHour[];
  officeHours: OfficeHours;
  openNow: boolean;
  openNowMessage: string;
  locationUrl: string;
  isOnlineScheduleAvailable: boolean;
  cta?: {
    link: string;
    text: string;
  };
}

export interface ProviderLocationFields {
  data: {
    contextItem: {
      providerlocations: {
        jsonValue: {
          value: string;
        };
      };
      providerName: {
        jsonValue: {
          value: string;
        };
      };
    };
  };
}

export interface ProviderLocationParams {
  DynamicPlaceholderId?: string;
  styles?: string;
  [key: string]: string | undefined;
}

export interface ProviderLocationProps {
  fields: ProviderLocationFields;
  params: ProviderLocationParams;
  rendering: {
    componentName: string;
    dataSource: string;
    uid: string;
  };
}
