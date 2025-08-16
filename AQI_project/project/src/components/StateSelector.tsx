import React, { useState } from 'react';
import { MapPin, TrendingUp } from 'lucide-react';
import { StateAQIData } from '../types/AQI';

const stateData: Record<string, StateAQIData> = {
  'Delhi': {
    currentAQI: 189,
    forecast: [189, 195, 201, 178, 162, 145, 156, 171, 183, 167, 152],
    coordinates: '28.7041, 77.1025',
    stations: 37
  },
  'Maharashtra': {
    currentAQI: 127,
    forecast: [127, 134, 142, 125, 119, 108, 115, 129, 135, 128, 121],
    coordinates: '19.7515, 75.7139',
    stations: 28
  },
  'Karnataka': {
    currentAQI: 98,
    forecast: [98, 105, 112, 89, 94, 87, 91, 103, 108, 95, 88],
    coordinates: '15.3173, 75.7139',
    stations: 22
  },
  'Tamil Nadu': {
    currentAQI: 76,
    forecast: [76, 82, 89, 71, 68, 63, 69, 78, 84, 77, 72],
    coordinates: '11.1271, 78.6569',
    stations: 19
  },
  'Gujarat': {
    currentAQI: 145,
    forecast: [145, 152, 158, 139, 132, 125, 131, 146, 151, 144, 137],
    coordinates: '23.0225, 72.5714',
    stations: 24
  },
  'Uttar Pradesh': {
    currentAQI: 201,
    forecast: [201, 208, 215, 192, 185, 178, 187, 199, 206, 194, 181],
    coordinates: '26.8467, 80.9462',
    stations: 31
  },
  'West Bengal': {
    currentAQI: 148,
    forecast: [148, 154, 161, 141, 134, 127, 135, 147, 153, 142, 136],
    coordinates: '22.9868, 87.8550',
    stations: 27
  },
  'Rajasthan': {
    currentAQI: 158,
    forecast: [158, 164, 171, 150, 143, 136, 144, 156, 162, 151, 145],
    coordinates: '27.0238, 74.2179',
    stations: 25
  }
};

export const StateSelector: React.FC = () => {
  const [selectedState, setSelectedState] = useState('Delhi');

  const getAQIStatus = (aqi: number) => {
    if (aqi <= 50) return { label: 'Good', color: 'text-green-600', bg: 'bg-green-100', border: 'border-green-300' };
    if (aqi <= 100) return { label: 'Moderate', color: 'text-yellow-600', bg: 'bg-yellow-100', border: 'border-yellow-300' };
    if (aqi <= 150) return { label: 'Unhealthy for Sensitive Groups', color: 'text-orange-600', bg: 'bg-orange-100', border: 'border-orange-300' };
    if (aqi <= 200) return { label: 'Unhealthy', color: 'text-red-600', bg: 'bg-red-100', border: 'border-red-300' };
    if (aqi <= 300) return { label: 'Very Unhealthy', color: 'text-purple-600', bg: 'bg-purple-100', border: 'border-purple-300' };
    return { label: 'Hazardous', color: 'text-red-800', bg: 'bg-red-200', border: 'border-red-400' };
  };

  const getAQIProgressColor = (aqi: number): string => {
    if (aqi <= 50) return 'bg-green-500';
    if (aqi <= 100) return 'bg-yellow-500';
    if (aqi <= 150) return 'bg-orange-500';
    if (aqi <= 200) return 'bg-red-500';
    if (aqi <= 300) return 'bg-purple-500';
    return 'bg-red-700';
  };

  const data = stateData[selectedState];
  const status = getAQIStatus(data.currentAQI);

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
        <MapPin className="w-5 h-5 text-blue-600" />
        Current AQI Across India (Static Data)
      </h2>
      
      <div className="mb-6">
        <label htmlFor="state-selector" className="block text-sm font-medium text-gray-700 mb-2">
          Select a State:
        </label>
        <select
          id="state-selector"
          value={selectedState}
          onChange={(e) => setSelectedState(e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
        >
          {Object.keys(stateData).sort().map(state => (
            <option key={state} value={state}>{state}</option>
          ))}
        </select>
      </div>

      <div className={`p-6 rounded-lg border-l-4 ${status.border} ${status.bg}`}>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-bold text-gray-800">{selectedState}</h3>
          <p className="text-sm font-medium text-gray-600">
            {data.stations} stations
          </p>
        </div>
        
        <div className="flex justify-between items-end mb-4">
          <div>
            <div className={`text-3xl font-bold ${status.color}`}>
              {data.currentAQI}
            </div>
            <div className={`text-lg font-medium ${status.color}`}>
              {status.label}
            </div>
          </div>
          
          <div className="flex items-center gap-1">
            <TrendingUp className="w-4 h-4 text-gray-500" />
            <span className="text-sm text-gray-600">7-day trend</span>
          </div>
        </div>

        <div className="w-full bg-gray-200 rounded-full h-3 mb-4">
          <div 
            className={`h-3 rounded-full ${getAQIProgressColor(data.currentAQI)}`}
            style={{ width: `${Math.min(data.currentAQI / 3, 100)}%` }}
          ></div>
        </div>

        <div className="text-sm text-gray-600">
          <p className="mb-2">Coordinates: {data.coordinates}</p>
          <p>
            <strong>7-day forecast:</strong> {data.forecast.slice(1, 8).join(', ')}
          </p>
        </div>
      </div>
    </div>
  );
};