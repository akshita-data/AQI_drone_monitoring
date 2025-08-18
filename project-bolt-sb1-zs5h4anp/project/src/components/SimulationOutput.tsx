import React, { useEffect, useRef } from 'react';
import { Terminal } from 'lucide-react';
import { SimulationLog } from '../types/AQI';

interface SimulationOutputProps {
  logs: SimulationLog[];
}

export const SimulationOutput: React.FC<SimulationOutputProps> = ({ logs }) => {
  const outputRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (outputRef.current) {
      outputRef.current.scrollTop = outputRef.current.scrollHeight;
    }
  }, [logs]);

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2 text-sm text-gray-600">
        <Terminal className="w-4 h-4" />
        <span>Simulation Console</span>
      </div>
      
      <div
        ref={outputRef}
        className="bg-gray-900 text-green-400 font-mono text-sm p-4 rounded-lg h-80 overflow-y-auto"
        style={{ fontFamily: 'Consolas, Monaco, monospace' }}
      >
        {logs.length === 0 ? (
          <div className="text-gray-500">Click "Start Simulation" to begin...</div>
        ) : (
          logs.map((log, index) => (
            <div
              key={index}
              className={`mb-1 ${log.color || ''} ${log.bold ? 'font-bold' : ''}`}
            >
              {log.text}
            </div>
          ))
        )}
      </div>
    </div>
  );
};