import React, { useMemo } from 'react';
import { BarChart3, TrendingUp, PieChart, MapPin } from 'lucide-react';
import { stateData } from './StateSelector';

// Now using the expanded stateData from StateSelector

const getAQICategory = (aqi: number): string => {
  if (aqi <= 50) return 'Good';
  if (aqi <= 100) return 'Moderate';
  if (aqi <= 150) return 'Unhealthy for Sensitive';
  if (aqi <= 200) return 'Unhealthy';
  if (aqi <= 300) return 'Very Unhealthy';
  return 'Hazardous';
};

const getAQIColor = (aqi: number): string => {
  if (aqi <= 50) return 'bg-green-500';
  if (aqi <= 100) return 'bg-yellow-500';
  if (aqi <= 150) return 'bg-orange-500';
  if (aqi <= 200) return 'bg-red-500';
  if (aqi <= 300) return 'bg-purple-500';
  return 'bg-red-800';
};

const SimpleBarChart: React.FC<{ data: Array<{name: string, value: number}>, title: string }> = ({ data, title }) => {
  const maxValue = Math.max(...data.map(d => d.value));
  
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
        <BarChart3 className="w-5 h-5 text-blue-600" />
        {title}
      </h3>
      <div className="space-y-3">
        {data.map((item, index) => (
          <div key={index} className="flex items-center gap-3">
            <div className="w-24 text-sm font-medium text-gray-700 truncate">
              {item.name}
            </div>
            <div className="flex-1 bg-gray-200 rounded-full h-6 relative">
              <div 
                className={`h-6 rounded-full ${getAQIColor(item.value)} flex items-center justify-end pr-2`}
                style={{ width: `${(item.value / maxValue) * 100}%` }}
              >
                <span className="text-white text-xs font-bold">{item.value}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const ForecastChart: React.FC<{ data: Array<{name: string, forecast: number[]}>, title: string }> = ({ data, title }) => {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
        <TrendingUp className="w-5 h-5 text-blue-600" />
        {title}
      </h3>
      <div className="space-y-4">
        {data.slice(0, 6).map((item, index) => {
          const maxVal = Math.max(...item.forecast);
          const minVal = Math.min(...item.forecast);
          const range = maxVal - minVal || 1;
          
          return (
            <div key={index} className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium text-gray-700">{item.name}</span>
                <span className="text-xs text-gray-500">7-day trend</span>
              </div>
              <div className="flex items-end space-x-1 h-12">
                {item.forecast.slice(0, 7).map((value, i) => {
                  const height = ((value - minVal) / range) * 40 + 8;
                  return (
                    <div
                      key={i}
                      className={`${getAQIColor(value)} rounded-t flex-1`}
                      style={{ height: `${height}px` }}
                      title={`Day ${i + 1}: ${value}`}
                    />
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

const CategoryDistribution: React.FC = () => {
  const categoryData = useMemo(() => {
    const categories: Record<string, number> = {};
    Object.values(stateData).forEach(state => {
      const category = getAQICategory(state.currentAQI);
      categories[category] = (categories[category] || 0) + 1;
    });
    return Object.entries(categories).map(([name, count]) => ({ name, count }));
  }, []);

  const total = categoryData.reduce((sum, item) => sum + item.count, 0);

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
        <PieChart className="w-5 h-5 text-blue-600" />
        AQI Category Distribution
      </h3>
      <div className="space-y-3">
        {categoryData.map((item, index) => {
          const percentage = (item.count / total) * 100;
          return (
            <div key={index} className="space-y-1">
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium text-gray-700">{item.name}</span>
                <span className="text-sm text-gray-600">{item.count} states ({percentage.toFixed(1)}%)</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-blue-500 h-2 rounded-full"
                  style={{ width: `${percentage}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

const RegionalComparison: React.FC = () => {
  const regions = useMemo(() => {
    const north = ['Delhi', 'Punjab', 'Haryana', 'Uttar Pradesh', 'Himachal Pradesh', 'Uttarakhand', 'Chandigarh', 'Jammu and Kashmir'];
    const south = ['Karnataka', 'Tamil Nadu', 'Andhra Pradesh', 'Telangana', 'Kerala'];
    const west = ['Maharashtra', 'Gujarat', 'Rajasthan', 'Goa'];
    const east = ['West Bengal', 'Bihar', 'Jharkhand', 'Odisha'];
    const central = ['Madhya Pradesh', 'Chhattisgarh'];
    const northeast = ['Assam', 'Arunachal Pradesh', 'Manipur', 'Meghalaya', 'Mizoram', 'Nagaland', 'Sikkim', 'Tripura'];

    const getRegionAvg = (states: string[]) => {
      const validStates = states.filter(state => stateData[state]);
      const sum = validStates.reduce((acc, state) => acc + stateData[state].currentAQI, 0);
      return validStates.length > 0 ? Math.round(sum / validStates.length) : 0;
    };

    return [
      { name: 'North India', value: getRegionAvg(north), states: north.length },
      { name: 'South India', value: getRegionAvg(south), states: south.length },
      { name: 'West India', value: getRegionAvg(west), states: west.length },
      { name: 'East India', value: getRegionAvg(east), states: east.length },
      { name: 'Central India', value: getRegionAvg(central), states: central.length }
      { name: 'Northeast India', value: getRegionAvg(northeast), states: northeast.length }
    ].filter(region => region.value > 0);
  }, []);

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
        <MapPin className="w-5 h-5 text-blue-600" />
        Regional AQI Comparison
      </h3>
      <div className="space-y-4">
        {regions.map((region, index) => (
          <div key={index} className="p-4 bg-gray-50 rounded-lg">
            <div className="flex justify-between items-center mb-2">
              <h4 className="font-semibold text-gray-800">{region.name}</h4>
              <span className="text-sm text-gray-600">{region.states} states</span>
            </div>
            <div className="flex items-center gap-3">
              <div className={`px-3 py-1 rounded-full text-white font-bold ${getAQIColor(region.value)}`}>
                {region.value}
              </div>
              <div className="text-sm text-gray-600">
                {getAQICategory(region.value)}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const TopWorstStates: React.FC = () => {
  const sortedStates = useMemo(() => {
    return Object.entries(stateData)
      .sort(([,a], [,b]) => b.currentAQI - a.currentAQI);
  }, []);

  const worstStates = sortedStates.slice(0, 5);
  const bestStates = sortedStates.slice(-5).reverse();

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-red-800 mb-4">Top 5 Most Polluted States</h3>
        <div className="space-y-3">
          {worstStates.map(([name, data], index) => (
            <div key={index} className="flex items-center justify-between p-3 bg-red-50 rounded-lg border border-red-200">
              <div>
                <div className="font-semibold text-gray-800">{name}</div>
                <div className="text-sm text-gray-600">{data.stations} monitoring stations</div>
              </div>
              <div className={`px-3 py-1 rounded-full text-white font-bold ${getAQIColor(data.currentAQI)}`}>
                {data.currentAQI}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-green-800 mb-4">Top 5 Cleanest States</h3>
        <div className="space-y-3">
          {bestStates.map(([name, data], index) => (
            <div key={index} className="flex items-center justify-between p-3 bg-green-50 rounded-lg border border-green-200">
              <div>
                <div className="font-semibold text-gray-800">{name}</div>
                <div className="text-sm text-gray-600">{data.stations} monitoring stations</div>
              </div>
              <div className={`px-3 py-1 rounded-full text-white font-bold ${getAQIColor(data.currentAQI)}`}>
                {data.currentAQI}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export const StateGraphs: React.FC = () => {
  const currentAQIData = Object.entries(stateData).map(([name, data]) => ({
    name: name.length > 12 ? name.substring(0, 12) + '...' : name,
    value: data.currentAQI
  })).sort((a, b) => b.value - a.value).slice(0, 15); // Show top 15 states

  const forecastData = Object.entries(stateData).map(([name, data]) => ({
    name: name.length > 15 ? name.substring(0, 15) + '...' : name,
    forecast: data.forecast
  }));

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-gray-800 mb-2">State-wise AQI Analysis</h2>
        <p className="text-gray-600">Comprehensive air quality data across all Indian states and union territories</p>
      </div>

      {/* Top and Worst States */}
      <TopWorstStates />

      {/* Main Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <SimpleBarChart 
          data={currentAQIData.slice(0, 12)} 
          title="Current AQI by State (Top 12)" 
        />
        <CategoryDistribution />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ForecastChart 
          data={forecastData} 
          title="7-Day AQI Forecast Trends" 
        />
        <RegionalComparison />
      </div>

      {/* Summary Statistics */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">National AQI Summary</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center p-4 bg-blue-50 rounded-lg">
            <div className="text-2xl font-bold text-blue-600">
              {Math.round(Object.values(stateData).reduce((sum, state) => sum + state.currentAQI, 0) / Object.values(stateData).length)}
            </div>
            <div className="text-sm text-gray-600">National Average</div>
          </div>
          <div className="text-center p-4 bg-red-50 rounded-lg">
            <div className="text-2xl font-bold text-red-600">
              {Math.max(...Object.values(stateData).map(state => state.currentAQI))}
            </div>
            <div className="text-sm text-gray-600">Highest AQI</div>
          </div>
          <div className="text-center p-4 bg-green-50 rounded-lg">
            <div className="text-2xl font-bold text-green-600">
              {Math.min(...Object.values(stateData).map(state => state.currentAQI))}
            </div>
            <div className="text-sm text-gray-600">Lowest AQI</div>
          </div>
          <div className="text-center p-4 bg-purple-50 rounded-lg">
            <div className="text-2xl font-bold text-purple-600">
              {Object.values(stateData).reduce((sum, state) => sum + state.stations, 0)}
            </div>
            <div className="text-sm text-gray-600">Total Stations</div>
          </div>
        </div>
        
        <div className="mt-6 p-4 bg-gray-50 rounded-lg">
          <p className="text-sm text-gray-700 text-center">
            <strong>Coverage:</strong> {Object.keys(stateData).length} states and union territories monitored across India
          </p>
        </div>
      </div>
    </div>
  );
};