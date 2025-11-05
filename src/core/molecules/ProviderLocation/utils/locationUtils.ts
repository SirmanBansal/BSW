import { LocationData } from '../ProviderLocation.types';

export const formatAddress = (location: LocationData): string => {
  return `${location.locationStreet1} ${location.locationStreet2 || ''}, ${
    location.locationCity
  }, ${location.locationState}, ${location.locationZip}`;
};

export const getDirectionsUrl = (location: LocationData): string => {
  const fullAddress = formatAddress(location);
  return `https://www.google.com/maps/place/${encodeURIComponent(fullAddress)}/${
    location.coordinates.lat
  },${location.coordinates.lon}`;
};

export const formatDistance = (distance: number): string => {
  return distance.toFixed(1);
};

// Calculate distance between two coordinates using Haversine formula
export const calculateDistance = (
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number
): number => {
  const R = 3958.8; // Radius of Earth in miles
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);

  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) * Math.sin(dLon / 2);

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  const distance = R * c;

  return distance;
};

const toRad = (degrees: number): number => {
  return (degrees * Math.PI) / 180;
};

// Get user's current location
export const getUserLocation = (): Promise<{ lat: number; lng: number }> => {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error('Geolocation is not supported'));
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        resolve({
          lat: position.coords.latitude,
          lng: position.coords.longitude,
        });
      },
      (error) => {
        reject(error);
      }
    );
  });
};

export const formatTimeRange = (hoursString: string): string => {
  if (!hoursString?.includes('Hours:')) return 'Closed';

  return hoursString
    .split(';')[0]
    .replace('Hours:', '')
    .split('-')
    .map((time) => {
      const [h, m] = time.split(':');
      const hour = parseInt(h);
      const displayHour = hour > 12 ? hour - 12 : hour === 0 ? 12 : hour;
      return `${displayHour}:${m} ${hour >= 12 ? 'PM' : 'AM'}`;
    })
    .join(' - ');
};

export const getDaysOfWeek = (): string[] => {
  return ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
};

export const calculateScrollThumbPosition = (
  scrollTop: number,
  scrollHeight: number,
  clientHeight: number,
  maxScrollThumbPosition: number
): number => {
  const scrollPercentage = scrollTop / (scrollHeight - clientHeight);
  return scrollPercentage * maxScrollThumbPosition;
};

export const calculateNewScrollPosition = (
  startY: number,
  currentY: number,
  startScrollPosition: number,
  trackHeight: number,
  movementRatio = 0.2
): number => {
  const rawDelta = currentY - startY;
  const smoothDelta = rawDelta * movementRatio;
  const easedDelta = smoothDelta * (1 - Math.abs(smoothDelta) / (trackHeight * 2));
  return Math.max(0, Math.min(trackHeight, startScrollPosition + easedDelta));
};

export const calculateTargetScrollPosition = (
  clickPosition: number,
  scrollPosition: number,
  thumbMiddle: number,
  stepSize: number,
  trackHeight: number
): number => {
  const isAboveThumb = clickPosition < scrollPosition + thumbMiddle;
  return isAboveThumb
    ? Math.max(0, scrollPosition - stepSize)
    : Math.min(trackHeight, scrollPosition + stepSize);
};

export const SCROLL_CONSTANTS = {
  TRACK_HEIGHT: 312, // 376px clientHeight - 40px thumb - 24px padding (py-4 = 16px top + 16px bottom) - 8px adjustment
  THUMB_MIDDLE: 20,
  STEP_SIZE: 40,
  MOVEMENT_RATIO: 0.2,
} as const;

export const DEFAULT_MAP_OPTIONS = {
  zoom: 11,
  styles: [
    {
      elementType: 'labels.text.fill',
      stylers: [{ color: 'var(--color-secondary-a1)' }],
    },
    {
      featureType: 'water',
      elementType: 'geometry.fill',
      stylers: [{ color: 'var(--color-bsw-blue)' }],
    },
    {
      featureType: 'poi',
      elementType: 'labels',
      stylers: [{ visibility: 'off' }],
    },
  ],
} as const;

export const DEFAULT_MARKER_ICON =
  'https://wadcdn.azureedge.net/bswhealth/com/sitecore/active-pin.png';

export const DEFAULT_LOCATION_PHOTO =
  'https://wadcdn.azureedge.net/bswhealth/com/sitecore/default-location-photo.png';
