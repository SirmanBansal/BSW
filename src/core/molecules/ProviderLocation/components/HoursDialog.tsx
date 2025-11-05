import { JSX } from 'react';
import { LocationData } from '../ProviderLocation.types';
import { getDaysOfWeek, formatTimeRange } from '../utils/locationUtils';

interface HoursDialogProps {
  location: LocationData;
  onClose: () => void;
}

export const HoursDialog = ({ location, onClose }: HoursDialogProps): JSX.Element => {
  const days = getDaysOfWeek();

  const renderHoursList = () => {
    if (!location?.officeHours) return null;

    const hoursList = days.map((day) => {
      const hoursData = location.officeHours.hours.split('|');
      const dayIndex = days.indexOf(day);
      const dayHours = hoursData[dayIndex];
      const timeRange = formatTimeRange(dayHours);

      return (
        <div key={day} className="flex items-center justify-between">
          <div className="w-24 sm:w-[120px] flex-shrink-0">
            <h4 className="font-sharp-sans-bold text-lg leading-7 text-primary-a2">{day}:</h4>
          </div>
          <div>
            <p className="font-sharp-sans-semibold text-lg leading-7 text-primary-a2 text-right">
              {timeRange}
            </p>
          </div>
        </div>
      );
    });

    return <div className="flex flex-col">{hoursList}</div>;
  };

  return (
    <div
      className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
      onClick={onClose}
    >
      <div
        className="bg-secondary-b2 border border-secondary-a4 rounded-md p-4 sm:p-6 w-[95%] sm:w-[90%] max-w-[400px] mx-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-sharp-sans-bold text-lg leading-7 text-primary-a2">
            Hours of Operation
          </h3>
          <button onClick={onClose} className="text-2xl text-primary-a2 hover:text-primary-a2/80">
            ×
          </button>
        </div>
        <div className="flex flex-col">{renderHoursList()}</div>
      </div>
    </div>
  );
};
