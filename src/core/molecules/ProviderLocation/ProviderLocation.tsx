import { JSX, useEffect, useState } from 'react';
import { LocationData, ProviderLocationProps, RawLocationData } from './ProviderLocation.types';
import { LocationMap } from './LocationMap';
import { LocationList } from './LocationList';
import { getUserLocation, calculateDistance } from './utils/locationUtils';

export const ProviderLocation = (props: ProviderLocationProps): JSX.Element => {
  const [locations, setLocations] = useState<LocationData[]>([]);
  const [mapCenter, setMapCenter] = useState<{ lat: number; lng: number } | null>(null);
  const [userLocation, setUserLocation] = useState<{ lat: number; lng: number } | null>(null);

  useEffect(() => {
    getUserLocation()
      .then((location) => {
        setUserLocation(location);
      })
      .catch(() => {
        // User denied location or geolocation unavailable
      });
  }, []);

  useEffect(() => {
    if (!props?.fields?.data?.contextItem?.providerlocations?.jsonValue?.value) {
      return;
    }

    try {
      const parsedLocations = JSON.parse(
        props.fields.data.contextItem.providerlocations.jsonValue.value
      );

      if (!Array.isArray(parsedLocations)) {
        return;
      }

      const transformedLocations = parsedLocations.map((loc: RawLocationData) => {
        const locLat = Number(loc.coordinates.lat);
        const locLon = Number(loc.coordinates.lon);

        let calculatedDistance = loc.distance || 0;

        if (userLocation && locLat && locLon) {
          calculatedDistance = calculateDistance(
            userLocation.lat,
            userLocation.lng,
            locLat,
            locLon
          );
        }

        return {
          locationID: loc.locationID,
          locationName: loc.locationName,
          locationPhone: loc.locationPhone,
          locationStreet1: loc.locationStreet1,
          locationStreet2: loc.locationStreet2 || '',
          locationCity: loc.locationCity,
          locationState: loc.locationState,
          locationZip: loc.locationZip,
          coordinates: {
            lat: locLat,
            lon: locLon,
          },
          distance: calculatedDistance,
          photoUrl: loc.photoUrl,
          dailyHours: [],
          officeHours: {
            days: loc.officeHours?.days || '',
            hours: loc.officeHours?.hours || '',
          },
          openNow: loc.openNow,
          openNowMessage: loc.openNowMessage,
          locationUrl: loc.locationUrl,
          isOnlineScheduleAvailable: loc.openSchedules,
        };
      });

      setLocations(transformedLocations);

      // Set map center to first location if available
      if (transformedLocations.length > 0) {
        const firstLocation = transformedLocations[0];
        setMapCenter({
          lat: firstLocation.coordinates.lat,
          lng: firstLocation.coordinates.lon,
        });
      }
    } catch (error) {
      return;
    }
  }, [props, userLocation]);

  return (
    <div
      className="bg-white box-border content-stretch md:flex gap-10 items-start justify-between relative w-full"
      id={props.params.DynamicPlaceholderId}
    >
      <LocationMap locations={locations} mapCenter={mapCenter} />
      <LocationList
        locations={locations}
        providerName={props.fields?.data?.contextItem?.providerName?.jsonValue?.value || ''}
      />
    </div>
  );
};
