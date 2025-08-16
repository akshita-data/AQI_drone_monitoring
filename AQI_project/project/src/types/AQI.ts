export interface AQIObservation {
  timestamp: number;
  lat: number;
  lon: number;
  location: string;
  Overall_AQI: number;
  AQI_Category: string;
  'PM2.5': number;
  PM10: number;
  CO: number;
  NO2: number;
  SO2: number;
  O3: number;
}

export interface DroneState {
  latitude: number;
  longitude: number;
  speed: number;
}

export interface Waypoint {
  lat: number;
  lon: number;
}

export interface Hotspot {
  lat: number;
  lon: number;
  impact_factor: number;
}

export interface SimulationLog {
  text: string;
  color?: string;
  bold?: boolean;
}

export interface StateAQIData {
  currentAQI: number;
  forecast: number[];
  coordinates: string;
  stations: number;
}