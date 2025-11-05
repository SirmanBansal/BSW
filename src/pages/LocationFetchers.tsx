'use client';

import { useState, useEffect, useRef } from 'react';
import { useMarketplaceClient } from 'src/hooks/useMarketplaceClient';

interface Coordinates {
  lat: number;
  lon: number;
}
interface PageContextResponse {
  data?: {
    pageInfo?: {
      id?: string;
    };
  };
}

interface ApiError {
  message?: string;
}

interface LocationResult {
  locationType: string;
  photoUrl: string;
  contacts: string | null;
  coordinates: Coordinates;
  distance: number;
  waitingRoomCount: number | null;
  locationID: string;
  locationName: string;
  locationPhone?: string;
  locationFax?: string;
  locationState?: string;
  locationStreet1?: string;
  locationStreet2?: string;
  locationSuite?: string;
  locationCity?: string;
  locationZip?: string;
  locationUrl?: string;
  usesMyBSWHealth?: boolean | null;
  allowWalkIns?: boolean;
  openNowMessage?: string;
  officeHourDescription?: string;
  openNow?: boolean;
  openBefore8?: boolean | null;
  openAfter5?: boolean | null;
  openWeekends?: boolean | null;
  isOpen24Hours?: boolean;
  hasExtendedHours?: boolean;
  perks?: string;
  specialties?: string;
  insuranceAccepted?: string;
  dailyHours?: string;
  providers?: string | null;
  highlights?: string;
  isACOAffiliated?: boolean;
  featureType?: string;
  links?: string;
  images?: string;
  openSchedules?: string | null;
  epicDepartmentId?: string;
  epicLocationId?: string;
  providerEpicId?: string | null;
  revenueLocationId?: string | null;
  locationGroups?: string;
  servicesAndEquipments?: string;
  svcAndEquipmentNames?: string;
  tierCoverage?: string;
  isPrimaryCare?: boolean;
  isSpecialtyCare?: boolean;
  isOnlineScheduleAvailable?: boolean | null;
  acceptingNewPatients?: boolean;
  isExternalScheduleAvailable?: boolean;
  isServiceScheduleAvailable?: boolean;
  isLocationScheduleAvailable?: boolean;
}

interface LocationResponse {
  locationCount: number;
  locationResults: LocationResult[];
}

export default function Home() {
  const { client } = useMarketplaceClient();
  const [searchQuery, setSearchQuery] = useState('');
  const [locations, setLocations] = useState<LocationResult[]>([]);
  const [selectedLocation, setSelectedLocation] = useState<LocationResult | null>(null);
  const [filteredLocations, setFilteredLocations] = useState<LocationResult[]>([]);
  const [showDropdown, setShowDropdown] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setShowDropdown(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  // Filter locations based on search query
  useEffect(() => {
    if (searchQuery.trim() === '') {
      setFilteredLocations([]);
      setShowDropdown(false);
      return;
    }

    const filtered = locations.filter(
      (location) =>
        location.locationName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        location.locationType.toLowerCase().includes(searchQuery.toLowerCase()) ||
        location.locationID.includes(searchQuery)
    );

    setFilteredLocations(filtered);
    setShowDropdown(filtered.length > 0);
  }, [searchQuery, locations]);

  // Fetch locations from API
  const fetchLocations = async (query: string) => {
    if (query.trim().length < 2) return;

    setIsLoading(true);
    try {
      const response = await fetch(
        `https://phyndapi.bswapi.com/V4/Places/GetLocations?keyword=${encodeURIComponent(query)}`,
        {
          headers: {
            'x-bsw-clientid': 'BSWHealth.com',
          },
        }
      );

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data: LocationResponse = await response.json();
      setLocations(data.locationResults || []);
    } catch (err) {
      console.error('Error fetching locations:', err);
      setLocations([]);
    } finally {
      setIsLoading(false);
    }
  };
  const updateFields = (locationData: LocationResult) => {
    if (client) {
      client
        .query('pages.context')
        .then(async (res: PageContextResponse) => {
          const pageId = res.data?.pageInfo?.id;

          // Update the Sitecore item with location data
          if (pageId && locationData) {
            await fetch('/api/update-sitecore-field', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                itemId: pageId,
                fieldName: 'title',
                fieldValue: locationData.locationName,
                locationData: locationData,
              }),
            });
            client.closeApp();
          }
        })
        .catch((error: ApiError) => {
          console.error('Error retrieving pages.context:', error);
        });
    }
  };

  // Handle search input change with debouncing
  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchQuery(value);

    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    timeoutRef.current = setTimeout(() => {
      fetchLocations(value);
    }, 300);
  };

  const handleLocationSelect = async (location: LocationResult) => {
    setSearchQuery(location.locationName);
    setSelectedLocation(location);
    setShowDropdown(false);

    // Save the location ID to the client
    if (client) {
      try {
        await client.setValue(location.locationID, true);
        client.closeApp();
      } catch (error) {
        console.error('Error saving location ID:', error);
      }
    }
  };

  useEffect(() => {
    if (selectedLocation && selectedLocation.locationName) {
      updateFields(selectedLocation);
    }
  }, [selectedLocation]); // runs every time a new location is selected

  return (
    <div className="max-w-2xl mx-auto my-5">
      <div className="relative" ref={dropdownRef}>
        <label htmlFor="location-search" className="block mb-2 font-sharp-sans-bold ">
          Search Location
        </label>
        <input
          id="location-search"
          type="text"
          value={searchQuery}
          onChange={handleSearchChange}
          placeholder="Search by location name, type, or ID..."
          className="w-full px-3 py-3 text-base border-2 border-secondary-a4 rounded-lg outline-none transition-colors duration-300 focus:border-primary-a3 focus:ring-2 focus:ring-primary-a3/20"
          onFocus={() => {
            if (filteredLocations.length > 0) {
              setShowDropdown(true);
            }
          }}
        />

        {isLoading && (
          <div className="absolute right-3 top-11 text-sm text-secondary-a7">Loading...</div>
        )}

        {showDropdown && filteredLocations.length > 0 && (
          <div className="absolute top-full left-0 right-0 bg-white border border-secondary-a4 rounded-lg mt-1 max-h-72 overflow-y-auto shadow-md z-50">
            {filteredLocations.map((location) => (
              <div
                key={location.locationID}
                onClick={() => handleLocationSelect(location)}
                className="px-3 py-3 cursor-pointer border-b border-secondary-a5 transition-colors duration-200 hover:bg-secondary-a6"
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = '#f8f9fa';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = 'white';
                }}
              >
                <div className="font-sharp-sans-bold mb-1 ">{location.locationName}</div>
                <div className="text-sm text-secondary-a7 mb-0.5">{location.locationType}</div>
              </div>
            ))}
          </div>
        )}

        {searchQuery.length > 0 && !isLoading && filteredLocations.length === 0 && (
          <div className="mt-2 px-3 py-3 bg-secondary-a6 rounded-lg text-secondary-a7 text-sm">
            No locations found. Try a different search term.
          </div>
        )}
      </div>
    </div>
  );
}
