import React from 'react';
import { Wind } from 'lucide-react';
import { AQIObservation } from '../types/AQI';

interface PollutantBreakdownProps {
  reading: AQIObservation | null;
}

export const PollutantBreakdown: React.FC<PollutantBreakdownProps> = ({ reading }) => {
  if (!reading) {
    return (
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
          <Wind className="w-5 h-5 text-blue-600" />
          Pollutant Breakdown
        </h3>
        <div className="space-y-3 text-gray-500">
          <p>Loading pollutant data...</p>
        </div>
      </div>
    );
  }

  const pollutants = [
    { name: 'PM2.5', value: reading['PM2.5'], unit: 'µg/m³' },
    { name: 'PM10', value: reading.PM10, unit: 'µg/m³' },
    { name: 'CO', value: reading.CO, unit: 'ppm' },
    { name: 'NO2', value: reading.NO2, unit: 'ppb' },
    { name: 'SO2', value: reading.SO2, unit: 'ppb' },
    { name: 'O3', value: reading.O3, unit: 'ppb' }
  ];

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
        <Wind className="w-5 h-5 text-blue-600" />
        Pollutant Breakdown
      </h3>
      <div className="space-y-3">
        {pollutants.map((pollutant) => (
          <div key={pollutant.name} className="flex justify-between items-center">
            <span className="font-medium text-gray-700">{pollutant.name}:</span>
            <span className="text-gray-900">
              {pollutant.value.toFixed(2)} {pollutant.unit}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};