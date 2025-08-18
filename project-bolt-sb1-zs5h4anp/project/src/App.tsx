import React, { useState, useEffect, useCallback, useRef } from 'react';
import { MapPin, Activity, Wind, AlertTriangle } from 'lucide-react';
import { AQIIndicator } from './components/AQIIndicator';
import { StateSelector } from './components/StateSelector';
import { SimulationOutput } from './components/SimulationOutput';
import { PollutantBreakdown } from './components/PollutantBreakdown';
import { DataTable } from './components/DataTable';
import { PlotContainer } from './components/PlotContainer';
import { StateGraphs } from './components/StateGraphs';
import { DroneSimulator } from './utils/DroneSimulator';
import { AQIObservation } from './types/AQI';

function App() {
  const [currentReading, setCurrentReading] = useState<AQIObservation | null>(null);
  const [allObservations, setAllObservations] = useState<AQIObservation[]>([]);
  const [simulationLogs, setSimulationLogs] = useState<Array<{text: string, color?: string, bold?: boolean}>>([]);
  const [isSimulating, setIsSimulating] = useState(false);
  const [simulationComplete, setSimulationComplete] = useState(false);
  const droneSimulator = useRef<DroneSimulator | null>(null);
  const simulationInterval = useRef<NodeJS.Timeout | null>(null);
  const [selectedState, setSelectedState] = useState('Maharashtra');

  const addLog = useCallback((text: string, color?: string, bold?: boolean) => {
    setSimulationLogs(prev => [...prev, {text, color, bold}]);
  }, []);

  const startSimulation = useCallback(() => {
    if (!droneSimulator.current) {
      droneSimulator.current = new DroneSimulator(selectedState);
    }
    
    setIsSimulating(true);
    setSimulationComplete(false);
    setSimulationLogs([]);
    addLog("--- Initializing Drone AQI Monitoring Simulation ---");
    addLog(`Starting at Lat: ${droneSimulator.current.drone.latitude.toFixed(4)}, Lon: ${droneSimulator.current.drone.longitude.toFixed(4)}`);
    addLog(`--- Initiating Drone Flight in ${selectedState} ---`);

    simulationInterval.current = setInterval(() => {
      if (!droneSimulator.current || simulationComplete) return;

      const result = droneSimulator.current.step();
      
      if (result) {
        const { observation, logs, completed } = result;
        setCurrentReading(observation);
        
        setAllObservations(prev => {
          const updated = [...prev, observation];
          return updated.length > 100 ? updated.slice(-100) : updated;
        });

        logs.forEach(log => addLog(log.text, log.color, log.bold));

        if (completed) {
          setSimulationComplete(true);
          setIsSimulating(false);
          if (simulationInterval.current) {
            clearInterval(simulationInterval.current);
            simulationInterval.current = null;
          }
        }
      }
    }, 3000);
  }, [addLog, simulationComplete]);

  const stopSimulation = useCallback(() => {
    setIsSimulating(false);
    if (simulationInterval.current) {
      clearInterval(simulationInterval.current);
      simulationInterval.current = null;
    }
  }, []);

  const resetSimulation = useCallback(() => {
    stopSimulation();
    setCurrentReading(null);
    setAllObservations([]);
    setSimulationLogs([]);
    setSimulationComplete(false);
    droneSimulator.current = null;
  }, [stopSimulation]);

  const handleStateChange = useCallback((newState: string) => {
    setSelectedState(newState);
    
    // If simulation is running, update the drone simulator
    if (droneSimulator.current && !simulationComplete) {
      droneSimulator.current.changeState(newState);
      addLog(`--- Drone redirected to ${newState} ---`);
      addLog(`New coordinates: Lat: ${droneSimulator.current.drone.latitude.toFixed(4)}, Lon: ${droneSimulator.current.drone.longitude.toFixed(4)}`);
    }
  }, [addLog, simulationComplete]);

  useEffect(() => {
    return () => {
      if (simulationInterval.current) {
        clearInterval(simulationInterval.current);
      }
    };
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-6">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center mb-4">
            <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" fill="currentColor" viewBox="0 0 16 16" className="text-blue-600 mr-3">
              <path d="M8.786 3.197a1.077 1.077 0 0 0 -1.572 0l-3.5 4.072L.037 11.026a.456.456 0 0 0 .614.636l4.05-2.025 3.196-4.227ZM11 5.511l2.928 3.407a.456.456 0 0 0 .614-.636L11.701 4.7l-.37-.478-1.554 2.126-1.472-1.61zM9.5 11l-3.268 3.568a.456.456 0 0 0 .653.63l.942-.472 2.535-3.082L9.5 11zM10.74 15.659a.456.456 0 0 0 .653-.63l.942-.472 2.535-3.082 1.458 1.6-1.581 2.03-3.997 2.554z" />
              <path d="M15.5 10a.5.5 0 0 1-.5.5h-2a.5.5 0 0 1 0-1h2a.5.5 0 0 1 .5.5z" />
              <path d="M.5 10a.5.5 0 0 1 .5-.5h2a.5.5 0 0 1 0 1H1a.5.5 0 0 1-.5-.5z" />
              <path d="M10 15.5a.5.5 0 0 1-.5.5h-2a.5.5 0 0 1 0-1h2a.5.5 0 0 1 .5.5z" />
              <path d="M10.16 6.136a.5.5 0 0 0-.653-.63L7.75 6.944 6.177 4.793a.5.5 0 0 0-.825.437l1.547 2.113-1.677 2.17a.5.5 0 0 0 .825.437l1.677-2.17 1.572 2.03a.5.5 0 0 0 .653-.63l-.71-1.22z" />
            </svg>
            <h1 className="text-4xl font-bold text-blue-800">
              Smart Drone AQI Monitoring
            </h1>
          </div>
          
          <div className="bg-blue-50 border-l-4 border-blue-400 p-4 mb-6 rounded-lg max-w-4xl mx-auto">
            <div className="flex items-start">
              <AlertTriangle className="w-6 h-6 text-blue-600 mr-3 mt-0.5 flex-shrink-0" />
              <div className="text-left">
                <p className="text-blue-800 font-medium">
                  This dashboard showcases a conceptual solution for real-time air quality monitoring using drones across all Indian states.
                  Select any state to deploy drones in that region. The simulation addresses the limitations of fixed stations by providing 
                  mobile, spatially-aware pollution data. All data shown is simulated for demonstration purposes.
                </p>
              </div>
            </div>
          </div>

          {/* Control Buttons */}
          <div className="flex justify-center gap-4 mb-6">
            <button
              onClick={startSimulation}
              disabled={isSimulating}
              className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
            >
              <Activity className="w-4 h-4" />
              {isSimulating ? 'Simulation Running...' : 'Start Simulation'}
            </button>
            <button
              onClick={stopSimulation}
              disabled={!isSimulating}
              className="px-6 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Stop
            </button>
            <button
              onClick={resetSimulation}
              className="px-6 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700"
            >
              Reset
            </button>
          </div>
        </div>

        {/* Main Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Left Column - Static State Data */}
          <div className="space-y-6">
            <StateSelector onStateChange={handleStateChange} />
          </div>

          {/* Right Column - Live Simulation */}
          <div className="space-y-6">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                <Wind className="w-5 h-5 text-blue-600" />
                Live Simulation Output - {selectedState}
              </h2>
              <SimulationOutput logs={simulationLogs} />
            </div>

            {/* Live Readings */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <AQIIndicator reading={currentReading} />
              <PollutantBreakdown reading={currentReading} />
            </div>
            
            {/* Current State Info */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
              <h3 className="text-lg font-semibold text-gray-800 mb-2 flex items-center gap-2">
                <MapPin className="w-4 h-4 text-blue-600" />
                Active Drone Mission
              </h3>
              <p className="text-sm text-gray-600">
                Currently monitoring: <span className="font-semibold text-blue-600">{selectedState}</span>
              </p>
              <p className="text-xs text-gray-500 mt-1">
                Change state selection to redirect drone operations to a different region
              </p>
            </div>
          </div>
        </div>

        {/* Analysis and Data Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Charts and Analysis */}
          <div className="space-y-6">
            <PlotContainer observations={allObservations} />
          </div>

          {/* Data Table */}
          <div className="space-y-6">
            <DataTable observations={allObservations} />
          </div>
        </div>

        {/* State-wise Analysis Section */}
        <div className="mt-12">
          <StateGraphs />
        </div>
      </div>
    </div>
  );
}

export default App;