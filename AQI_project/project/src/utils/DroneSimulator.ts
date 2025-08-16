import { AQIObservation, DroneState, Waypoint, Hotspot, SimulationLog } from '../types/AQI';

// Constants
const INDIA_LAT_MIN = 10.0;
const INDIA_LAT_MAX = 30.0;
const INDIA_LON_MIN = 70.0;
const INDIA_LON_MAX = 90.0;
const BASE_LAT = 23.0;
const BASE_LON = 79.0;
const HOTSPOT_RADIUS_DEG = 0.01;

const HOTSPOTS: Record<string, Hotspot> = {
  "Delhi (National Capital Region)": { lat: 28.61, lon: 77.20, impact_factor: 1.8 },
  "Mumbai (Maharashtra)": { lat: 19.07, lon: 72.87, impact_factor: 1.9 },
  "Bengaluru (Karnataka)": { lat: 12.97, lon: 77.59, impact_factor: 1.85 },
  "Kolkata (West Bengal)": { lat: 22.57, lon: 88.36, impact_factor: 1.75 },
  "Chennai (Tamil Nadu)": { lat: 13.08, lon: 80.27, impact_factor: 1.7 },
  "Hyderabad (Telangana)": { lat: 17.38, lon: 78.48, impact_factor: 1.65 },
  "Ahmedabad (Gujarat)": { lat: 23.02, lon: 72.57, impact_factor: 1.6 },
  "Pune (Maharashtra)": { lat: 18.52, lon: 73.85, impact_factor: 1.55 },
  "Lucknow (Uttar Pradesh)": { lat: 26.84, lon: 80.94, impact_factor: 1.4 },
  "Jaipur (Rajasthan)": { lat: 26.91, lon: 75.78, impact_factor: 1.35 },
};

const POLLUTANT_NORMAL_RANGES = {
  "PM2.5": { min: 10, max: 70 },
  "PM10": { min: 20, max: 150 },
  "CO": { min: 0.5, max: 5.0 },
  "NO2": { min: 10, max: 80 },
  "SO2": { min: 5, max: 50 },
  "O3": { min: 30, max: 100 }
};

const AQI_BREAKPOINTS_CPCB = {
  "PM2.5": [[0, 50, 0, 30], [51, 100, 31, 60], [101, 200, 61, 90], [201, 300, 91, 120], [301, 400, 121, 250], [401, 500, 251, 500]],
  "PM10": [[0, 50, 0, 50], [51, 100, 51, 100], [101, 200, 101, 250], [201, 300, 251, 350], [301, 400, 351, 430], [401, 500, 431, 1000]],
  "CO": [[0, 50, 0.0, 1.0], [51, 100, 1.1, 2.0], [101, 200, 2.1, 10.0], [201, 300, 10.1, 17.0], [301, 400, 17.1, 34.0], [401, 500, 34.1, 50.0]],
  "NO2": [[0, 50, 0, 40], [51, 100, 41, 80], [101, 200, 81, 180], [201, 300, 181, 280], [301, 400, 281, 400], [401, 500, 401, 800]],
  "SO2": [[0, 50, 0, 40], [51, 100, 41, 80], [101, 200, 81, 380], [201, 300, 381, 800], [301, 400, 801, 1600], [401, 500, 1601, 2000]]
};

class Drone {
  public latitude: number;
  public longitude: number;
  public speed: number;

  constructor(startLat: number, startLon: number, speed: number) {
    this.latitude = startLat;
    this.longitude = startLon;
    this.speed = speed;
  }

  getCurrentLocation(): [number, number] {
    return [this.latitude, this.longitude];
  }

  moveTo(targetLat: number, targetLon: number): boolean {
    const [currentLat, currentLon] = this.getCurrentLocation();
    const dist = this.calculateDistance(currentLat, currentLon, targetLat, targetLon);
    
    if (dist < this.speed) {
      this.latitude = targetLat;
      this.longitude = targetLon;
      return true;
    }

    const dx = targetLon - currentLon;
    const dy = targetLat - currentLat;
    
    if (dist > 0) {
      const normDx = dx / dist;
      const normDy = dy / dist;
      this.longitude += this.speed * normDx;
      this.latitude += this.speed * normDy;
    } else {
      return true;
    }
    
    return false;
  }

  private calculateDistance(lat1: number, lon1: number, lat2: number, lon2: number): number {
    return Math.sqrt((lat2 - lat1) ** 2 + (lon2 - lon1) ** 2);
  }
}

export class DroneSimulator {
  public drone: Drone;
  private waypoints: Waypoint[];
  private waypointIndex: number = 0;
  private stepCount: number = 0;
  private completed: boolean = false;

  constructor() {
    this.drone = new Drone(BASE_LAT, BASE_LON, 0.005);
    this.waypoints = this.generateWaypoints(15);
  }

  private generateWaypoints(count: number): Waypoint[] {
    const waypoints: Waypoint[] = [];
    for (let i = 0; i < count; i++) {
      waypoints.push({
        lat: Math.random() * (INDIA_LAT_MAX - INDIA_LAT_MIN) + INDIA_LAT_MIN,
        lon: Math.random() * (INDIA_LON_MAX - INDIA_LON_MIN) + INDIA_LON_MIN
      });
    }
    return waypoints;
  }

  public step(): { observation: AQIObservation; logs: SimulationLog[]; completed: boolean } | null {
    if (this.completed) return null;

    const logs: SimulationLog[] = [];
    const target = this.waypoints[this.waypointIndex];
    const arrived = this.drone.moveTo(target.lat, target.lon);
    const [currentLat, currentLon] = this.drone.getCurrentLocation();
    
    const locationName = this.getLocationName(currentLat, currentLon);
    const pollutionReadings = this.getPollutionValues(currentLat, currentLon);

    const observation: AQIObservation = {
      timestamp: Date.now() / 1000,
      lat: currentLat,
      lon: currentLon,
      location: locationName,
      Overall_AQI: pollutionReadings.Overall_AQI,
      AQI_Category: pollutionReadings.AQI_Category,
      'PM2.5': pollutionReadings['PM2.5'],
      PM10: pollutionReadings.PM10,
      CO: pollutionReadings.CO,
      NO2: pollutionReadings.NO2,
      SO2: pollutionReadings.SO2,
      O3: pollutionReadings.O3
    };

    logs.push({ text: '' });
    logs.push({ text: `Step: ${this.stepCount}` });
    logs.push({ text: `Location: ${locationName} (Lat=${currentLat.toFixed(4)}, Lon=${currentLon.toFixed(4)})` });
    logs.push({ text: `Target Waypoint ${this.waypointIndex + 1}: Lat=${target.lat.toFixed(4)}, Lon=${target.lon.toFixed(4)}` });
    
    const warningText = observation.Overall_AQI >= 201 ? " ⚠ HIGH AQI AREA!" : "";
    logs.push({ 
      text: `AQI: ${observation.Overall_AQI} (${observation.AQI_Category})${warningText}`,
      color: this.getAQIColor(observation.Overall_AQI),
      bold: true
    });

    if (arrived) {
      logs.push({ text: `--- Arrived at Waypoint ${this.waypointIndex + 1} ---` });
      this.waypointIndex++;
      
      if (this.waypointIndex >= this.waypoints.length) {
        logs.push({ text: "--- All waypoints visited. Simulation complete. ---" });
        logs.push({ text: "=" + "=".repeat(30) });
        logs.push({ text: "AQI Report Summary", bold: true });
        logs.push({ text: "=" + "=".repeat(30) });
        this.completed = true;
      }
    }

    this.stepCount++;
    return { observation, logs, completed: this.completed };
  }

  private calculateDistance(lat1: number, lon1: number, lat2: number, lon2: number): number {
    return Math.sqrt((lat2 - lat1) ** 2 + (lon2 - lon1) ** 2);
  }

  private calculateSubIndex(Cp: number, pollutantBreakpoints: number[][]): number {
    for (const [ILo, IHi, BPLo, BPHi] of pollutantBreakpoints) {
      if (BPLo <= Cp && Cp <= BPHi) {
        if (BPHi === BPLo) return ILo;
        const Ip = ((IHi - ILo) / (BPHi - BPLo)) * (Cp - BPLo) + ILo;
        return Math.round(Ip);
      }
    }
    
    if (Cp < pollutantBreakpoints[0][2]) return pollutantBreakpoints[0][0];
    return pollutantBreakpoints[pollutantBreakpoints.length - 1][1];
  }

  private getPollutionValues(latitude: number, longitude: number): any {
    let currentImpactFactor = 1.0;
    
    // Check proximity to pollution hotspots
    for (const [hotspotName, hotspotInfo] of Object.entries(HOTSPOTS)) {
      const dist = this.calculateDistance(latitude, longitude, hotspotInfo.lat, hotspotInfo.lon);
      if (dist < HOTSPOT_RADIUS_DEG) {
        const distanceRatio = 1 - (dist / HOTSPOT_RADIUS_DEG);
        const impactFromThisHotspot = 1 + (hotspotInfo.impact_factor - 1) * distanceRatio;
        currentImpactFactor *= impactFromThisHotspot;
        currentImpactFactor += Math.random() * 0.15 - 0.05;
      }
    }

    const pollutantConcentrations: Record<string, number> = {};
    
    for (const [pollutant, ranges] of Object.entries(POLLUTANT_NORMAL_RANGES)) {
      let value = (Math.random() * (ranges.max - ranges.min) + ranges.min) * currentImpactFactor;
      value += Math.random() * value * 0.1 - value * 0.05;
      
      // Apply limits based on pollutant type
      switch (pollutant) {
        case "PM2.5":
          value = Math.max(0.0, Math.min(value, 550.0));
          break;
        case "PM10":
          value = Math.max(0.0, Math.min(value, 1100.0));
          break;
        case "CO":
          value = Math.max(0.0, Math.min(value, 60.0));
          break;
        case "NO2":
          value = Math.max(0.0, Math.min(value, 900.0));
          break;
        case "SO2":
          value = Math.max(0.0, Math.min(value, 2100.0));
          break;
        case "O3":
          value = Math.max(0.0, Math.min(value, 1000.0));
          break;
      }
      
      pollutantConcentrations[pollutant] = value;
    }

    // Calculate AQI sub-indices
    const subIndices: Record<string, number> = {};
    for (const [pollutant, breakpoints] of Object.entries(AQI_BREAKPOINTS_CPCB)) {
      if (pollutant in pollutantConcentrations) {
        subIndices[pollutant] = this.calculateSubIndex(pollutantConcentrations[pollutant], breakpoints);
      }
    }

    // Calculate overall AQI
    let overallAQI = 0;
    if (Object.keys(subIndices).length >= 3 && ('PM2.5' in subIndices || 'PM10' in subIndices)) {
      overallAQI = Math.max(...Object.values(subIndices));
    }

    // Determine AQI category
    let aqiCategory = "Good";
    if (overallAQI >= 401) aqiCategory = "Severe";
    else if (overallAQI >= 301) aqiCategory = "Very Poor";
    else if (overallAQI >= 201) aqiCategory = "Poor";
    else if (overallAQI >= 101) aqiCategory = "Moderate";
    else if (overallAQI >= 51) aqiCategory = "Satisfactory";

    return {
      ...pollutantConcentrations,
      Overall_AQI: Math.round(overallAQI),
      AQI_Category: aqiCategory
    };
  }

  private getLocationName(latitude: number, longitude: number): string {
    // Simplified location naming based on proximity to major cities
    const cities = [
      { name: "Delhi", lat: 28.61, lon: 77.20 },
      { name: "Mumbai", lat: 19.07, lon: 72.87 },
      { name: "Bengaluru", lat: 12.97, lon: 77.59 },
      { name: "Kolkata", lat: 22.57, lon: 88.36 },
      { name: "Chennai", lat: 13.08, lon: 80.27 },
      { name: "Hyderabad", lat: 17.38, lon: 78.48 },
      { name: "Ahmedabad", lat: 23.02, lon: 72.57 },
      { name: "Pune", lat: 18.52, lon: 73.85 }
    ];

    let minDistance = Infinity;
    let closestCity = "Unknown Location";

    for (const city of cities) {
      const distance = this.calculateDistance(latitude, longitude, city.lat, city.lon);
      if (distance < minDistance) {
        minDistance = distance;
        closestCity = distance < 0.5 ? `${city.name}, India` : `Near ${city.name}, India`;
      }
    }

    return closestCity;
  }

  private getAQIColor(aqi: number): string {
    if (aqi <= 50) return "text-green-600";
    if (aqi <= 100) return "text-cyan-600";
    if (aqi <= 200) return "text-yellow-600";
    if (aqi <= 300) return "text-orange-600";
    return "text-red-600";
  }
}