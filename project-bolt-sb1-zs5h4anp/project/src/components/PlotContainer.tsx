import React, { useMemo } from 'react';
import { BarChart3, TrendingUp, PieChart, Activity } from 'lucide-react';
import { AQIObservation } from '../types/AQI';

interface PlotContainerProps {
  observations: AQIObservation[];
}

export const PlotContainer: React.FC<PlotContainerProps> = ({ observations }) => {
  const analyticsData = useMemo(() => {
    if (observations.length === 0) return null;

    const avgAQI = observations.reduce((sum, obs) => sum + obs.Overall_AQI, 0) / observations.length;
    const avgPM25 = observations.reduce((sum, obs) => sum + obs['PM2.5'], 0) / observations.length;
    
    const worstReading = observations.reduce((worst, current) => 
      current.Overall_AQI > worst.Overall_AQI ? current : worst
    );
    
    const bestReading = observations.reduce((best, current) => 
      current.Overall_AQI < best.Overall_AQI ? current : best
    );

    const categoryCount = observations.reduce((acc, obs) => {
      acc[obs.AQI_Category] = (acc[obs.AQI_Category] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    const topCategory = Object.entries(categoryCount).reduce((top, [category, count]) => 
      count > top.count ? { category, count } : top
    , { category: '', count: 0 });

    return {
      avgAQI: avgAQI.toFixed(1),
      avgPM25: avgPM25.toFixed(1),
      worstReading,
      bestReading,
      topCategory: topCategory.category,
      totalReadings: observations.length
    };
  }, [observations]);

  const SimpleChart: React.FC<{ data: number[]; color: string; title: string }> = ({ data, color, title }) => {
    const max = Math.max(...data);
    const min = Math.min(...data);
    const range = max - min || 1;

    return (
      <div className="bg-gray-50 p-4 rounded-lg">
        <h4 className="text-sm font-medium text-gray-700 mb-3">{title}</h4>
        <div className="flex items-end space-x-1 h-20">
          {data.slice(-20).map((value, index) => {
            const height = ((value - min) / range) * 60 + 10;
            return (
              <div
                key={index}
                className={`${color} rounded-t`}
                style={{ 
                  height: `${height}px`, 
                  width: `${100 / Math.min(data.length, 20)}%`,
                  minWidth: '2px'
                }}
                title={`${value.toFixed(1)}`}
              />
            );
          })}
        </div>
      </div>
    );
  };

  if (!analyticsData) {
    return (
      <div className="space-y-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-blue-600" />
            AQI Trends and Analysis
          </h2>
          <p className="text-gray-500">Start the simulation to see analysis and trends.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Executive Summary */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
          <Activity className="w-5 h-5 text-blue-600" />
          Executive Summary
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-3">
            <div>
              <span className="text-sm font-medium text-gray-600">Average AQI:</span>
              <span className="ml-2 text-lg font-bold text-blue-600">{analyticsData.avgAQI}</span>
            </div>
            <div>
              <span className="text-sm font-medium text-gray-600">Average PM2.5:</span>
              <span className="ml-2 text-lg font-bold text-orange-600">{analyticsData.avgPM25} µg/m³</span>
            </div>
            <div>
              <span className="text-sm font-medium text-gray-600">Total Readings:</span>
              <span className="ml-2 text-lg font-bold text-green-600">{analyticsData.totalReadings}</span>
            </div>
          </div>
          <div className="space-y-3">
            <div>
              <span className="text-sm font-medium text-gray-600">Most Common Category:</span>
              <span className="ml-2 text-lg font-bold text-purple-600">{analyticsData.topCategory}</span>
            </div>
            <div>
              <span className="text-sm font-medium text-gray-600">Worst AQI:</span>
              <span className="ml-2 text-lg font-bold text-red-600">{analyticsData.worstReading.Overall_AQI}</span>
            </div>
            <div>
              <span className="text-sm font-medium text-gray-600">Best AQI:</span>
              <span className="ml-2 text-lg font-bold text-green-600">{analyticsData.bestReading.Overall_AQI}</span>
            </div>
          </div>
        </div>
      </div>

      {/* AQI Trend Chart */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
          <TrendingUp className="w-5 h-5 text-blue-600" />
          Overall AQI Trend Over Time
        </h3>
        <SimpleChart 
          data={observations.map(obs => obs.Overall_AQI)}
          color="bg-blue-500"
          title={`AQI readings over ${observations.length} data points`}
        />
      </div>

      {/* PM2.5 Distribution */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
          <PieChart className="w-5 h-5 text-orange-600" />
          PM2.5 Distribution
        </h3>
        <SimpleChart 
          data={observations.map(obs => obs['PM2.5'])}
          color="bg-red-500"
          title={`PM2.5 concentration over ${observations.length} readings`}
        />
      </div>

      {/* Best and Worst Locations */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Location Analysis</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 bg-green-50 rounded-lg border border-green-200">
            <h4 className="font-semibold text-green-800 mb-2">Best Air Quality</h4>
            <p className="text-sm text-green-700">
              <strong>Location:</strong> {analyticsData.bestReading.location}
            </p>
            <p className="text-sm text-green-700">
              <strong>AQI:</strong> {analyticsData.bestReading.Overall_AQI} ({analyticsData.bestReading.AQI_Category})
            </p>
          </div>
          <div className="p-4 bg-red-50 rounded-lg border border-red-200">
            <h4 className="font-semibold text-red-800 mb-2">Worst Air Quality</h4>
            <p className="text-sm text-red-700">
              <strong>Location:</strong> {analyticsData.worstReading.location}
            </p>
            <p className="text-sm text-red-700">
              <strong>AQI:</strong> {analyticsData.worstReading.Overall_AQI} ({analyticsData.worstReading.AQI_Category})
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};