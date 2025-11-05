import { JSX } from 'react';
import { useI18n } from 'next-localization';
import { LocationData } from '../ProviderLocation.types';
import { getDirectionsUrl, formatDistance, DEFAULT_LOCATION_PHOTO } from '../utils/locationUtils';

interface LocationCardProps {
  location: LocationData;
  onHoursClick: (locationId: string) => void;
}

export const LocationCard = ({ location, onHoursClick }: LocationCardProps): JSX.Element => {
  const { t } = useI18n();
  const directionsUrl = getDirectionsUrl(location);

  // Reusable link styles with hover effect
  const linkClassName =
    'font-sharp-sans-bold text-sm leading-tight text-ex-link-light hover:underline hover:text-primary-a2 hover:decoration-primary-a2';

  const fullAddress =
    location.locationStreet1 +
    ' ' +
    location.locationStreet2 +
    ', ' +
    location.locationCity +
    ', ' +
    location.locationState +
    ', ' +
    location.locationZip;

  return (
    <div
      key={location.locationID}
      className="bg-white border border-secondary-a4 border-solid box-border content-stretch flex flex-col gap-4 items-start p-[20px] relative rounded-lg shrink-0 w-full cursor-pointer"
      onClick={() => location.locationUrl && window.location.assign(location.locationUrl)}
    >
      <div className="content-stretch flex flex-col sm:flex-row gap-4 sm:gap-2 min-h-[50px] items-start relative w-full">
        <div className="bg-white border border-secondary-a4 border-solid relative rounded-lg flex-shrink-0 w-16 h-16 sm:w-[50px] sm:h-[50px]">
          <img
            src={location.photoUrl || DEFAULT_LOCATION_PHOTO}
            alt={location.locationName}
            className="w-full h-full object-cover rounded-lg"
          />
        </div>
        <div className="flex flex-col gap-2 sm:gap-[6px] flex-1 min-w-0 text-primary-a2">
          <h3 className="font-sharp-sans-bold text-base leading-tight text-secondary-a1: w-full break-words text-left">
            {location.locationName}
          </h3>
          <div className="font-sharp-sans-semibold text-xs text-secondary-a1: leading-tight w-full break-words text-left">
            <p>{fullAddress}</p>
          </div>
        </div>
      </div>

      <div className="content-stretch flex flex-col gap-4 items-start relative w-full">
        <div className="h-[1px] bg-secondary-a4 w-full" />
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 w-full">
          <div className="flex gap-2">
            <div className="flex-shrink-0 w-5 h-5 sm:w-4 sm:h-[20px] flex items-center justify-center self-start">
              <span className="bsw-icon-location text-secondary-a1:" />
            </div>
            <div className="flex flex-row sm:flex-col items-center sm:items-start gap-2 sm:gap-1 flex-wrap">
              {location.distance > 0 && (
                <p className="font-sharp-sans-bold text-xs leading-tight">
                  {formatDistance(location.distance)} mi
                </p>
              )}
              <a
                href={directionsUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-block"
                onClick={(e) => e.stopPropagation()}
              >
                <span className={linkClassName}>{t('Directions') || 'Directions'}</span>
              </a>
            </div>
          </div>

          {location.locationPhone && (
            <div className="flex gap-2">
              <div className="flex-shrink-0 w-5 h-5 sm:w-4 sm:h-[20px] flex items-center justify-center self-start">
                <span className="bsw-icon-phone text-secondary-a1:" />
              </div>
              <div className="flex flex-row sm:flex-col items-center sm:items-start gap-2 sm:gap-1 flex-wrap">
                <p className="font-sharp-sans-bold text-xs leading-tight">{t('Call') || 'Call'}</p>
                <a
                  href={`tel:${location.locationPhone}`}
                  className="inline-block"
                  onClick={(e) => e.stopPropagation()}
                >
                  <span className={linkClassName}>{location.locationPhone}</span>
                </a>
              </div>
            </div>
          )}

          <div className="flex gap-2">
            <div className="flex-shrink-0 w-5 h-5 sm:w-4 sm:h-[20px] flex items-center justify-center self-start">
              <span className="bsw-icon-clock text-primary-a2" />
            </div>
            <div className="flex flex-row sm:flex-col items-center sm:items-start gap-2 sm:gap-1 flex-wrap">
              <p className="font-sharp-sans-bold text-xs leading-tight">
                {location.openNow ? t('Open') || 'Open' : t('Closed') || 'Closed'}
              </p>
              <button
                className="text-left"
                onClick={(e) => {
                  e.stopPropagation();
                  onHoursClick(location.locationID);
                }}
              >
                <span className={linkClassName}>{t('Seehours') || 'See hours'}</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {location?.cta?.link && location?.cta?.link.trim() !== '' && (
        <button
          className="bg-primary-b2 hover:bg-secondary-b1 flex h-11 px-4 py-2 justify-center items-center gap-2 self-stretch rounded-md w-full"
          onClick={(e) => {
            e.stopPropagation();
            if (location?.cta?.link) window.location.assign(location.cta.link);
          }}
        >
          <p className="font-sharp-sans-bold text-sm leading-5 text-secondary-a1:">
            {location.cta.text || 'Learn more'}
          </p>
        </button>
      )}
    </div>
  );
};
