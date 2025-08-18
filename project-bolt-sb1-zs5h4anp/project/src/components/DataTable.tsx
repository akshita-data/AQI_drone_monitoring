import React from 'react';
import { Database } from 'lucide-react';
import { AQIObservation } from '../types/AQI';

interface DataTableProps {
  observations: AQIObservation[];
}

export const DataTable: React.FC<DataTableProps> = ({ observations }) => {
  const latestObservations = observations.slice(-10).reverse();

  if (observations.length === 0) {
    return (
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
          <Database className="w-5 h-5 text-blue-600" />
          Raw Data Sample
        </h2>
        <p className="text-gray-500">No data available. Start the simulation to see readings.</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
        <Database className="w-5 h-5 text-blue-600" />
        Latest Drone Readings Sample
      </h2>
      
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Time</th>
              <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Location</th>
              <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">AQI</th>
              <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Category</th>
              <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">PM2.5</th>
              <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">PM10</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {latestObservations.map((obs, index) => (
              <tr key={index} className="hover:bg-gray-50">
                <td className="px-3 py-2 whitespace-nowrap text-sm text-gray-900">
                  {new Date(obs.timestamp * 1000).toLocaleTimeString()}
                </td>
                <td className="px-3 py-2 text-sm text-gray-900 max-w-xs truncate">
                  {obs.location}
                </td>
                <td className="px-3 py-2 whitespace-nowrap text-sm font-medium">
                  <span className={`px-2 py-1 rounded text-xs ${
                    obs.Overall_AQI <= 50 ? 'bg-green-100 text-green-800' :
                    obs.Overall_AQI <= 100 ? 'bg-yellow-100 text-yellow-800' :
                    obs.Overall_AQI <= 200 ? 'bg-orange-100 text-orange-800' :
                    'bg-red-100 text-red-800'
                  }`}>
                    {obs.Overall_AQI}
                  </span>
                </td>
                <td className="px-3 py-2 whitespace-nowrap text-sm text-gray-900">
                  {obs.AQI_Category}
                </td>
                <td className="px-3 py-2 whitespace-nowrap text-sm text-gray-900">
                  {obs['PM2.5'].toFixed(1)}
                </td>
                <td className="px-3 py-2 whitespace-nowrap text-sm text-gray-900">
                  {obs.PM10.toFixed(1)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      
      <p className="mt-4 text-sm text-gray-600">
        Showing the latest {Math.min(10, observations.length)} readings from {observations.length} total observations.
      </p>
    </div>
  );
};