import { JSX, useEffect, useRef } from 'react';
import { LocationData } from './ProviderLocation.types';
import { DEFAULT_MAP_OPTIONS, DEFAULT_MARKER_ICON } from './utils/locationUtils';

interface MapOptions {
  center: { lat: number; lng: number };
  zoom: number;
  styles?: ReadonlyArray<{
    elementType?: string;
    featureType?: string;
    stylers: ReadonlyArray<{ [key: string]: string }>;
  }>;
}

interface MarkerOptions {
  position: { lat: number; lng: number };
  map: unknown;
  icon?: string;
}

declare global {
  interface Window {
    google: {
      maps: {
        Map: new (element: HTMLElement, options: MapOptions) => unknown;
        Marker: new (options: MarkerOptions) => unknown;
      };
    };
    initializeMap: () => void;
  }
}

interface LocationMapProps {
  locations: LocationData[];
  mapCenter: { lat: number; lng: number } | null;
}

export const LocationMap = ({ locations, mapCenter }: LocationMapProps): JSX.Element => {
  const mapRef = useRef<unknown>(null);
  const markersRef = useRef<unknown[]>([]);

  useEffect(() => {
    // Function to initialize map
    const initializeMap = () => {
      if (!mapCenter || !document.getElementById('map')) return;

      // Clear existing markers
      markersRef.current.forEach((marker) => {
        (marker as { setMap: (map: null) => void }).setMap(null);
      });
      markersRef.current = [];

      // Create new map instance if it doesn't exist
      if (!mapRef.current) {
        mapRef.current = new window.google.maps.Map(document.getElementById('map')!, {
          center: mapCenter,
          ...DEFAULT_MAP_OPTIONS,
        });
      } else {
        // Update existing map
        (mapRef.current as { setCenter: (center: { lat: number; lng: number }) => void }).setCenter(
          mapCenter
        );
      }

      // Add markers
      locations.forEach((location) => {
        const marker = new window.google.maps.Marker({
          position: {
            lat: Number(location.coordinates.lat),
            lng: Number(location.coordinates.lon),
          },
          map: mapRef.current,
          icon: DEFAULT_MARKER_ICON,
        });
        markersRef.current.push(marker);
      });
    };

    // Check if Google Maps is already loaded
    if (window.google && window.google.maps) {
      initializeMap();
      return undefined;
    }

    // Wait for Google Maps to load
    const checkGoogleMaps = setInterval(() => {
      if (window.google && window.google.maps) {
        clearInterval(checkGoogleMaps);
        initializeMap();
      }
    }, 100);

    return () => clearInterval(checkGoogleMaps);
  }, [mapCenter, locations]);

  return (
    <div className="w-full mb-10 md:mb-0 md:w-1/2 h-[352px] md:h-[424px] relative">
      {mapCenter && (
        <div
          id="map"
          style={{
            width: '100%',
            height: '100%',
            minHeight: '352px',
            backgroundColor: 'var(--color-bsw-purple-10)',
            border: '1px solid var(--color-bsw-purple-50)',
            borderStyle: 'dashed',
          }}
        />
      )}
    </div>
  );
};
