import React, { useState } from 'react';
import { MapPin, TrendingUp } from 'lucide-react';
import { StateAQIData } from '../types/AQI';

export const stateData: Record<string, StateAQIData> = {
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
  },
  // Additional states
  'Andhra Pradesh': {
    currentAQI: 112,
    forecast: [112, 118, 125, 108, 102, 95, 101, 114, 119, 106, 99],
    coordinates: '15.9129, 79.7400',
    stations: 18
  },
  'Arunachal Pradesh': {
    currentAQI: 45,
    forecast: [45, 48, 52, 41, 38, 35, 39, 46, 49, 43, 40],
    coordinates: '28.2180, 94.7278',
    stations: 8
  },
  'Assam': {
    currentAQI: 78,
    forecast: [78, 82, 87, 74, 71, 66, 72, 80, 85, 77, 73],
    coordinates: '26.2006, 92.9376',
    stations: 15
  },
  'Chhattisgarh': {
    currentAQI: 134,
    forecast: [134, 140, 147, 128, 122, 115, 123, 136, 142, 131, 125],
    coordinates: '21.2787, 81.8661',
    stations: 16
  },
  'Goa': {
    currentAQI: 58,
    forecast: [58, 62, 67, 54, 51, 47, 53, 60, 64, 57, 52],
    coordinates: '15.2993, 74.1240',
    stations: 6
  },
  'Haryana': {
    currentAQI: 178,
    forecast: [178, 184, 191, 169, 162, 155, 163, 176, 182, 170, 164],
    coordinates: '29.0588, 76.0856',
    stations: 19
  },
  'Himachal Pradesh': {
    currentAQI: 52,
    forecast: [52, 56, 61, 48, 45, 41, 47, 54, 58, 51, 46],
    coordinates: '31.1048, 77.1734',
    stations: 12
  },
  'Jharkhand': {
    currentAQI: 156,
    forecast: [156, 162, 169, 148, 141, 134, 142, 154, 160, 149, 143],
    coordinates: '23.6102, 85.2799',
    stations: 17
  },
  'Kerala': {
    currentAQI: 64,
    forecast: [64, 68, 73, 59, 56, 52, 58, 66, 70, 63, 57],
    coordinates: '10.8505, 76.2711',
    stations: 14
  },
  'Manipur': {
    currentAQI: 67,
    forecast: [67, 71, 76, 62, 59, 55, 61, 69, 73, 66, 60],
    coordinates: '24.6637, 93.9063',
    stations: 7
  },
  'Meghalaya': {
    currentAQI: 49,
    forecast: [49, 53, 58, 45, 42, 38, 44, 51, 55, 48, 43],
    coordinates: '25.4670, 91.3662',
    stations: 9
  },
  'Mizoram': {
    currentAQI: 41,
    forecast: [41, 45, 50, 37, 34, 31, 37, 43, 47, 40, 36],
    coordinates: '23.1645, 92.9376',
    stations: 5
  },
  'Nagaland': {
    currentAQI: 56,
    forecast: [56, 60, 65, 51, 48, 44, 50, 58, 62, 55, 49],
    coordinates: '26.1584, 94.5624',
    stations: 8
  },
  'Odisha': {
    currentAQI: 119,
    forecast: [119, 125, 132, 113, 107, 100, 108, 121, 127, 116, 110],
    coordinates: '20.9517, 85.0985',
    stations: 20
  },
  'Punjab': {
    currentAQI: 172,
    forecast: [172, 178, 185, 164, 157, 150, 158, 170, 176, 165, 159],
    coordinates: '31.1471, 75.3412',
    stations: 23
  },
  'Sikkim': {
    currentAQI: 38,
    forecast: [38, 42, 47, 34, 31, 28, 34, 40, 44, 37, 33],
    coordinates: '27.5330, 88.5122',
    stations: 4
  },
  'Telangana': {
    currentAQI: 124,
    forecast: [124, 130, 137, 118, 112, 105, 113, 126, 132, 121, 115],
    coordinates: '18.1124, 79.0193',
    stations: 16
  },
  'Tripura': {
    currentAQI: 73,
    forecast: [73, 77, 82, 68, 65, 61, 67, 75, 79, 72, 66],
    coordinates: '23.9408, 91.9882',
    stations: 6
  },
  'Uttarakhand': {
    currentAQI: 89,
    forecast: [89, 93, 98, 84, 81, 76, 82, 91, 95, 88, 83],
    coordinates: '30.0668, 79.0193',
    stations: 13
  },
  // Union Territories
  'Chandigarh': {
    currentAQI: 165,
    forecast: [165, 171, 178, 157, 150, 143, 151, 163, 169, 158, 152],
    coordinates: '30.7333, 76.7794',
    stations: 8
  },
  'Jammu and Kashmir': {
    currentAQI: 71,
    forecast: [71, 75, 80, 66, 63, 58, 64, 73, 77, 70, 65],
    coordinates: '34.0837, 74.7973',
    stations: 11
  }
};

interface StateSelectorProps {
  onStateChange?: (stateName: string) => void;
}

export const StateSelector: React.FC<StateSelectorProps> = ({ onStateChange }) => {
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

  const handleStateChange = (newState: string) => {
    setSelectedState(newState);
    onStateChange?.(newState);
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
          onChange={(e) => handleStateChange(e.target.value)}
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
          <p className="text-sm font-medium text-gray-600 flex items-center gap-1">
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
          <p className="text-xs">
            <strong>7-day forecast:</strong> {data.forecast.slice(1, 8).join(', ')}
          </p>
        </div>
      </div>
    </div>
  );
};