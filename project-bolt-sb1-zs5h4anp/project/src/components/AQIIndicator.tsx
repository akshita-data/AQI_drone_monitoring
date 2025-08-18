import React from 'react';
import { Activity } from 'lucide-react';
import { AQIObservation } from '../types/AQI';

interface AQIIndicatorProps {
  reading: AQIObservation | null;
}

export const AQIIndicator: React.FC<AQIIndicatorProps> = ({ reading }) => {
  const getAQIClass = (aqi: number): string => {
    if (aqi <= 50) return 'bg-green-500';
    if (aqi <= 100) return 'bg-yellow-500';
    if (aqi <= 200) return 'bg-orange-500';
    if (aqi <= 300) return 'bg-red-500';
    if (aqi <= 400) return 'bg-purple-500';
    return 'bg-red-800';
  };

  if (!reading) {
    return (
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
          <Activity className="w-5 h-5 text-blue-600" />
          Live Drone AQI
        </h3>
        <div className="flex flex-col items-center justify-center p-8 bg-gray-100 rounded-lg">
          <div className="text-4xl font-bold text-gray-400 mb-2">--</div>
          <div className="text-lg text-gray-500">Waiting for data...</div>
        </div>
        <p className="mt-4 text-sm text-gray-600">
          Start the simulation to see live drone readings.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
        <Activity className="w-5 h-5 text-blue-600" />
        Live Drone AQI
      </h3>
      <div className={`flex flex-col items-center justify-center p-8 rounded-lg text-white ${getAQIClass(reading.Overall_AQI)}`}>
        <div className="text-4xl font-bold mb-2">{reading.Overall_AQI}</div>
        <div className="text-lg">{reading.AQI_Category}</div>
      </div>
      <p className="mt-4 text-sm text-gray-600">
        Current location: {reading.location}
      </p>
    </div>
  );
};