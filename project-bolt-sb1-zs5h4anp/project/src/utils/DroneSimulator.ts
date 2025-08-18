import { AQIObservation, DroneState, Waypoint, Hotspot, SimulationLog } from '../types/AQI';

// Enhanced state boundaries for all Indian states and UTs
const STATE_BOUNDARIES = {
  'Andhra Pradesh': { latMin: 12.6, latMax: 19.9, lonMin: 76.8, lonMax: 84.8 },
  'Arunachal Pradesh': { latMin: 26.6, latMax: 29.5, lonMin: 91.2, lonMax: 97.4 },
  'Assam': { latMin: 24.1, latMax: 28.2, lonMin: 89.7, lonMax: 96.0 },
  'Bihar': { latMin: 24.3, latMax: 27.5, lonMin: 83.3, lonMax: 88.1 },
  'Chhattisgarh': { latMin: 17.8, latMax: 24.1, lonMin: 80.2, lonMax: 84.4 },
  'Delhi': { latMin: 28.4, latMax: 28.9, lonMin: 76.8, lonMax: 77.3 },
  'Goa': { latMin: 15.0, latMax: 15.8, lonMin: 73.7, lonMax: 74.3 },
  'Gujarat': { latMin: 20.1, latMax: 24.7, lonMin: 68.2, lonMax: 74.5 },
  'Haryana': { latMin: 27.7, latMax: 30.9, lonMin: 74.5, lonMax: 77.6 },
  'Himachal Pradesh': { latMin: 30.2, latMax: 33.2, lonMin: 75.6, lonMax: 79.0 },
  'Jharkhand': { latMin: 21.9, latMax: 25.3, lonMin: 83.3, lonMax: 87.6 },
  'Karnataka': { latMin: 11.3, latMax: 18.5, lonMin: 74.1, lonMax: 78.6 },
  'Kerala': { latMin: 8.2, latMax: 12.8, lonMin: 74.9, lonMax: 77.4 },
  'Madhya Pradesh': { latMin: 21.1, latMax: 26.9, lonMin: 74.0, lonMax: 82.8 },
  'Maharashtra': { latMin: 15.6, latMax: 22.0, lonMin: 72.6, lonMax: 80.9 },
  'Manipur': { latMin: 23.8, latMax: 25.7, lonMin: 93.0, lonMax: 94.8 },
  'Meghalaya': { latMin: 25.0, latMax: 26.1, lonMin: 89.7, lonMax: 92.8 },
  'Mizoram': { latMin: 21.9, latMax: 24.5, lonMin: 92.2, lonMax: 93.7 },
  'Nagaland': { latMin: 25.2, latMax: 27.0, lonMin: 93.3, lonMax: 95.8 },
  'Odisha': { latMin: 17.8, latMax: 22.6, lonMin: 81.4, lonMax: 87.5 },
  'Punjab': { latMin: 29.5, latMax: 32.5, lonMin: 73.9, lonMax: 76.9 },
  'Rajasthan': { latMin: 23.0, latMax: 30.2, lonMin: 69.5, lonMax: 78.3 },
  'Sikkim': { latMin: 27.0, latMax: 28.1, lonMin: 88.0, lonMax: 88.9 },
  'Tamil Nadu': { latMin: 8.1, latMax: 13.6, lonMin: 76.2, lonMax: 80.3 },
  'Telangana': { latMin: 15.9, latMax: 19.9, lonMin: 77.3, lonMax: 81.8 },
  'Tripura': { latMin: 22.9, latMax: 24.5, lonMin: 91.1, lonMax: 92.7 },
  'Uttar Pradesh': { latMin: 23.9, latMax: 30.4, lonMin: 77.1, lonMax: 84.6 },
  'Uttarakhand': { latMin: 28.4, latMax: 31.5, lonMin: 77.6, lonMax: 81.0 },
  'West Bengal': { latMin: 21.5, latMax: 27.2, lonMin: 85.8, lonMax: 89.9 },
  // Union Territories
  'Andaman and Nicobar Islands': { latMin: 6.7, latMax: 13.7, lonMin: 92.2, lonMax: 93.9 },
  'Chandigarh': { latMin: 30.7, latMax: 30.8, lonMin: 76.7, lonMax: 76.8 },
  'Dadra and Nagar Haveli and Daman and Diu': { latMin: 20.0, latMax: 20.4, lonMin: 72.8, lonMax: 73.2 },
  'Jammu and Kashmir': { latMin: 32.3, latMax: 37.1, lonMin: 72.6, lonMax: 80.3 },
  'Ladakh': { latMin: 32.3, latMax: 36.0, lonMin: 75.9, lonMax: 79.9 },
  'Lakshadweep': { latMin: 10.0, latMax: 12.3, lonMin: 71.6, lonMax: 74.4 },
  'Puducherry': { latMin: 11.7, latMax: 12.0, lonMin: 79.7, lonMax: 79.9 }
};

// Enhanced hotspots covering all major cities across India
const HOTSPOTS: Record<string, Hotspot> = {
  // Major metros
  "Delhi (National Capital Region)": { lat: 28.61, lon: 77.20, impact_factor: 1.9 },
  "Mumbai (Maharashtra)": { lat: 19.07, lon: 72.87, impact_factor: 1.85 },
  "Bengaluru (Karnataka)": { lat: 12.97, lon: 77.59, impact_factor: 1.8 },
  "Kolkata (West Bengal)": { lat: 22.57, lon: 88.36, impact_factor: 1.75 },
  "Chennai (Tamil Nadu)": { lat: 13.08, lon: 80.27, impact_factor: 1.7 },
  "Hyderabad (Telangana)": { lat: 17.38, lon: 78.48, impact_factor: 1.65 },
  
  // State capitals and major cities
  "Ahmedabad (Gujarat)": { lat: 23.02, lon: 72.57, impact_factor: 1.6 },
  "Pune (Maharashtra)": { lat: 18.52, lon: 73.85, impact_factor: 1.55 },
  "Lucknow (Uttar Pradesh)": { lat: 26.84, lon: 80.94, impact_factor: 1.5 },
  "Jaipur (Rajasthan)": { lat: 26.91, lon: 75.78, impact_factor: 1.45 },
  "Kanpur (Uttar Pradesh)": { lat: 26.45, lon: 80.35, impact_factor: 1.4 },
  "Nagpur (Maharashtra)": { lat: 21.15, lon: 79.09, impact_factor: 1.35 },
  "Indore (Madhya Pradesh)": { lat: 22.72, lon: 75.86, impact_factor: 1.3 },
  "Bhopal (Madhya Pradesh)": { lat: 23.25, lon: 77.41, impact_factor: 1.25 },
  "Visakhapatnam (Andhra Pradesh)": { lat: 17.69, lon: 83.21, impact_factor: 1.2 },
  "Patna (Bihar)": { lat: 25.59, lon: 85.13, impact_factor: 1.4 },
  "Vadodara (Gujarat)": { lat: 22.31, lon: 73.19, impact_factor: 1.15 },
  "Ludhiana (Punjab)": { lat: 30.90, lon: 75.85, impact_factor: 1.35 },
  "Agra (Uttar Pradesh)": { lat: 27.18, lon: 78.02, impact_factor: 1.3 },
  "Nashik (Maharashtra)": { lat: 19.99, lon: 73.79, impact_factor: 1.1 },
  "Faridabad (Haryana)": { lat: 28.41, lon: 77.31, impact_factor: 1.25 },
  "Meerut (Uttar Pradesh)": { lat: 28.98, lon: 77.71, impact_factor: 1.2 },
  "Rajkot (Gujarat)": { lat: 22.31, lon: 70.80, impact_factor: 1.05 },
  "Kalyan-Dombivali (Maharashtra)": { lat: 19.24, lon: 73.13, impact_factor: 1.15 },
  "Vasai-Virar (Maharashtra)": { lat: 19.49, lon: 72.81, impact_factor: 1.1 },
  "Varanasi (Uttar Pradesh)": { lat: 25.32, lon: 82.97, impact_factor: 1.25 },
  "Srinagar (Jammu and Kashmir)": { lat: 34.08, lon: 74.80, impact_factor: 0.8 },
  "Aurangabad (Maharashtra)": { lat: 19.88, lon: 75.32, impact_factor: 1.05 },
  "Dhanbad (Jharkhand)": { lat: 23.80, lon: 86.43, impact_factor: 1.3 },
  "Amritsar (Punjab)": { lat: 31.63, lon: 74.87, impact_factor: 1.2 },
  "Navi Mumbai (Maharashtra)": { lat: 19.03, lon: 73.02, impact_factor: 1.1 },
  "Allahabad (Uttar Pradesh)": { lat: 25.45, lon: 81.84, impact_factor: 1.15 },
  "Ranchi (Jharkhand)": { lat: 23.35, lon: 85.33, impact_factor: 1.1 },
  "Howrah (West Bengal)": { lat: 22.59, lon: 88.31, impact_factor: 1.2 },
  "Coimbatore (Tamil Nadu)": { lat: 11.00, lon: 76.97, impact_factor: 0.95 },
  "Jabalpur (Madhya Pradesh)": { lat: 23.18, lon: 79.95, impact_factor: 1.0 },
  "Gwalior (Madhya Pradesh)": { lat: 26.22, lon: 78.18, impact_factor: 1.05 },
  "Vijayawada (Andhra Pradesh)": { lat: 16.52, lon: 80.63, impact_factor: 1.0 },
  "Jodhpur (Rajasthan)": { lat: 26.24, lon: 73.02, impact_factor: 1.1 },
  "Madurai (Tamil Nadu)": { lat: 9.92, lon: 78.12, impact_factor: 0.9 },
  "Raipur (Chhattisgarh)": { lat: 21.25, lon: 81.63, impact_factor: 1.05 },
  "Kota (Rajasthan)": { lat: 25.21, lon: 75.84, impact_factor: 1.0 },
  "Guwahati (Assam)": { lat: 26.18, lon: 91.73, impact_factor: 0.85 },
  "Chandigarh (Punjab/Haryana)": { lat: 30.73, lon: 76.77, impact_factor: 1.15 },
  "Thiruvananthapuram (Kerala)": { lat: 8.52, lon: 76.94, impact_factor: 0.7 },
  "Solapur (Maharashtra)": { lat: 17.68, lon: 75.91, impact_factor: 0.95 },
  "Hubballi-Dharwad (Karnataka)": { lat: 15.36, lon: 75.12, impact_factor: 0.9 },
  "Tiruchirappalli (Tamil Nadu)": { lat: 10.79, lon: 78.70, impact_factor: 0.85 },
  "Bareilly (Uttar Pradesh)": { lat: 28.36, lon: 79.43, impact_factor: 1.1 },
  "Mysore (Karnataka)": { lat: 12.30, lon: 76.65, impact_factor: 0.8 },
  "Salem (Tamil Nadu)": { lat: 11.66, lon: 78.15, impact_factor: 0.85 },
  "Mira-Bhayandar (Maharashtra)": { lat: 19.29, lon: 72.85, impact_factor: 1.05 },
  "Warangal (Telangana)": { lat: 17.97, lon: 79.59, impact_factor: 0.95 },
  "Guntur (Andhra Pradesh)": { lat: 16.31, lon: 80.45, impact_factor: 0.9 },
  "Bhiwandi (Maharashtra)": { lat: 19.30, lon: 73.06, impact_factor: 1.0 },
  "Saharanpur (Uttar Pradesh)": { lat: 29.97, lon: 77.55, impact_factor: 1.05 },
  "Gorakhpur (Uttar Pradesh)": { lat: 26.76, lon: 83.37, impact_factor: 1.1 },
  "Bikaner (Rajasthan)": { lat: 28.02, lon: 73.31, impact_factor: 1.0 },
  "Amravati (Maharashtra)": { lat: 20.93, lon: 77.75, impact_factor: 0.95 },
  "Noida (Uttar Pradesh)": { lat: 28.58, lon: 77.33, impact_factor: 1.3 },
  "Jamshedpur (Jharkhand)": { lat: 22.80, lon: 86.18, impact_factor: 1.2 },
  "Bhilai (Chhattisgarh)": { lat: 21.21, lon: 81.38, impact_factor: 1.1 },
  "Cuttack (Odisha)": { lat: 20.46, lon: 85.88, impact_factor: 0.9 },
  "Firozabad (Uttar Pradesh)": { lat: 27.15, lon: 78.39, impact_factor: 1.05 },
  "Kochi (Kerala)": { lat: 9.93, lon: 76.26, impact_factor: 0.75 },
  "Bhavnagar (Gujarat)": { lat: 21.76, lon: 72.15, impact_factor: 0.9 },
  "Dehradun (Uttarakhand)": { lat: 30.32, lon: 78.03, impact_factor: 0.85 },
  "Durgapur (West Bengal)": { lat: 23.48, lon: 87.31, impact_factor: 1.0 },
  "Asansol (West Bengal)": { lat: 23.68, lon: 86.98, impact_factor: 1.05 },
  "Nanded (Maharashtra)": { lat: 19.16, lon: 77.31, impact_factor: 0.9 },
  "Kolhapur (Maharashtra)": { lat: 16.70, lon: 74.22, impact_factor: 0.85 },
  "Ajmer (Rajasthan)": { lat: 26.45, lon: 74.64, impact_factor: 0.95 },
  "Gulbarga (Karnataka)": { lat: 17.33, lon: 76.83, impact_factor: 0.8 },
  "Jamnagar (Gujarat)": { lat: 22.47, lon: 70.07, impact_factor: 0.85 },
  "Ujjain (Madhya Pradesh)": { lat: 23.18, lon: 75.78, impact_factor: 0.9 },
  "Loni (Uttar Pradesh)": { lat: 28.75, lon: 77.29, impact_factor: 1.0 },
  "Siliguri (West Bengal)": { lat: 26.71, lon: 88.45, impact_factor: 0.8 },
  "Jhansi (Uttar Pradesh)": { lat: 25.45, lon: 78.58, impact_factor: 0.95 },
  "Ulhasnagar (Maharashtra)": { lat: 19.22, lon: 73.15, impact_factor: 1.0 },
  "Jammu (Jammu and Kashmir)": { lat: 32.73, lon: 74.87, impact_factor: 0.75 },
  "Sangli-Miraj & Kupwad (Maharashtra)": { lat: 16.85, lon: 74.56, impact_factor: 0.8 },
  "Mangalore (Karnataka)": { lat: 12.91, lon: 74.86, impact_factor: 0.7 },
  "Erode (Tamil Nadu)": { lat: 11.34, lon: 77.72, impact_factor: 0.8 },
  "Belgaum (Karnataka)": { lat: 15.85, lon: 74.50, impact_factor: 0.75 },
  "Ambattur (Tamil Nadu)": { lat: 13.11, lon: 80.16, impact_factor: 0.85 },
  "Tirunelveli (Tamil Nadu)": { lat: 8.73, lon: 77.69, impact_factor: 0.7 },
  "Malegaon (Maharashtra)": { lat: 20.56, lon: 74.53, impact_factor: 0.85 },
  "Gaya (Bihar)": { lat: 24.79, lon: 85.00, impact_factor: 0.9 }
};

const HOTSPOT_RADIUS_DEG = 0.02; // Slightly larger radius for better coverage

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
  private selectedState: string;

  constructor(selectedState: string = 'Maharashtra') {
    this.selectedState = selectedState;
    const stateBounds = STATE_BOUNDARIES[selectedState] || STATE_BOUNDARIES['Maharashtra'];
    
    // Start drone at center of selected state
    const centerLat = (stateBounds.latMin + stateBounds.latMax) / 2;
    const centerLon = (stateBounds.lonMin + stateBounds.lonMax) / 2;
    
    this.drone = new Drone(centerLat, centerLon, 0.01); // Slightly faster for better coverage
    this.waypoints = this.generateWaypoints(15, selectedState);
  }

  private generateWaypoints(count: number, stateName: string): Waypoint[] {
    const waypoints: Waypoint[] = [];
    const bounds = STATE_BOUNDARIES[stateName] || STATE_BOUNDARIES['Maharashtra'];
    
    for (let i = 0; i < count; i++) {
      waypoints.push({
        lat: Math.random() * (bounds.latMax - bounds.latMin) + bounds.latMin,
        lon: Math.random() * (bounds.lonMax - bounds.lonMin) + bounds.lonMin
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
    logs.push({ text: `Step: ${this.stepCount} | State: ${this.selectedState}` });
    logs.push({ text: `Location: ${locationName} (Lat=${currentLat.toFixed(4)}, Lon=${currentLon.toFixed(4)})` });
    logs.push({ text: `Target Waypoint ${this.waypointIndex + 1}: Lat=${target.lat.toFixed(4)}, Lon=${target.lon.toFixed(4)}` });
    
    const warningText = observation.Overall_AQI >= 201 ? " ⚠ HIGH AQI AREA!" : "";
    logs.push({ 
      text: `AQI: ${observation.Overall_AQI} (${observation.AQI_Category})${warningText}`,
      color: this.getAQIColor(observation.Overall_AQI),
      bold: true
    });

    if (arrived) {
      logs.push({ text: `--- Arrived at Waypoint ${this.waypointIndex + 1} in ${this.selectedState} ---` });
      this.waypointIndex++;
      
      if (this.waypointIndex >= this.waypoints.length) {
        logs.push({ text: `--- All waypoints in ${this.selectedState} visited. Simulation complete. ---` });
        logs.push({ text: "=" + "=".repeat(50) });
        logs.push({ text: `AQI Report Summary for ${this.selectedState}`, bold: true });
        logs.push({ text: "=" + "=".repeat(50) });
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
    // Enhanced location naming with better coverage across India
    const cities = [
      // Major metros
      { name: "Delhi", lat: 28.61, lon: 77.20, state: "Delhi" },
      { name: "Mumbai", lat: 19.07, lon: 72.87, state: "Maharashtra" },
      { name: "Bengaluru", lat: 12.97, lon: 77.59, state: "Karnataka" },
      { name: "Kolkata", lat: 22.57, lon: 88.36, state: "West Bengal" },
      { name: "Chennai", lat: 13.08, lon: 80.27, state: "Tamil Nadu" },
      { name: "Hyderabad", lat: 17.38, lon: 78.48, state: "Telangana" },
      
      // State capitals
      { name: "Jaipur", lat: 26.91, lon: 75.78, state: "Rajasthan" },
      { name: "Lucknow", lat: 26.84, lon: 80.94, state: "Uttar Pradesh" },
      { name: "Ahmedabad", lat: 23.02, lon: 72.57, state: "Gujarat" },
      { name: "Bhopal", lat: 23.25, lon: 77.41, state: "Madhya Pradesh" },
      { name: "Patna", lat: 25.59, lon: 85.13, state: "Bihar" },
      { name: "Raipur", lat: 21.25, lon: 81.63, state: "Chhattisgarh" },
      { name: "Panaji", lat: 15.50, lon: 73.82, state: "Goa" },
      { name: "Chandigarh", lat: 30.73, lon: 76.77, state: "Chandigarh" },
      { name: "Shimla", lat: 31.10, lon: 77.17, state: "Himachal Pradesh" },
      { name: "Ranchi", lat: 23.35, lon: 85.33, state: "Jharkhand" },
      { name: "Thiruvananthapuram", lat: 8.52, lon: 76.94, state: "Kerala" },
      { name: "Imphal", lat: 24.66, lon: 93.91, state: "Manipur" },
      { name: "Shillong", lat: 25.57, lon: 91.88, state: "Meghalaya" },
      { name: "Aizawl", lat: 23.73, lon: 92.72, state: "Mizoram" },
      { name: "Kohima", lat: 25.67, lon: 94.11, state: "Nagaland" },
      { name: "Bhubaneswar", lat: 20.27, lon: 85.84, state: "Odisha" },
      { name: "Gangtok", lat: 27.34, lon: 88.61, state: "Sikkim" },
      { name: "Agartala", lat: 23.83, lon: 91.28, state: "Tripura" },
      { name: "Dehradun", lat: 30.32, lon: 78.03, state: "Uttarakhand" },
      { name: "Itanagar", lat: 27.10, lon: 93.62, state: "Arunachal Pradesh" },
      { name: "Dispur", lat: 26.14, lon: 91.79, state: "Assam" },
      
      // Major cities
      { name: "Pune", lat: 18.52, lon: 73.85, state: "Maharashtra" },
      { name: "Surat", lat: 21.17, lon: 72.83, state: "Gujarat" },
      { name: "Kanpur", lat: 26.45, lon: 80.35, state: "Uttar Pradesh" },
      { name: "Nagpur", lat: 21.15, lon: 79.09, state: "Maharashtra" },
      { name: "Indore", lat: 22.72, lon: 75.86, state: "Madhya Pradesh" },
      { name: "Visakhapatnam", lat: 17.69, lon: 83.21, state: "Andhra Pradesh" },
      { name: "Vadodara", lat: 22.31, lon: 73.19, state: "Gujarat" },
      { name: "Ludhiana", lat: 30.90, lon: 75.85, state: "Punjab" },
      { name: "Agra", lat: 27.18, lon: 78.02, state: "Uttar Pradesh" },
      { name: "Nashik", lat: 19.99, lon: 73.79, state: "Maharashtra" },
      { name: "Faridabad", lat: 28.41, lon: 77.31, state: "Haryana" },
      { name: "Meerut", lat: 28.98, lon: 77.71, state: "Uttar Pradesh" },
      { name: "Rajkot", lat: 22.31, lon: 70.80, state: "Gujarat" },
      { name: "Varanasi", lat: 25.32, lon: 82.97, state: "Uttar Pradesh" },
      { name: "Srinagar", lat: 34.08, lon: 74.80, state: "Jammu and Kashmir" },
      { name: "Aurangabad", lat: 19.88, lon: 75.32, state: "Maharashtra" },
      { name: "Dhanbad", lat: 23.80, lon: 86.43, state: "Jharkhand" },
      { name: "Amritsar", lat: 31.63, lon: 74.87, state: "Punjab" },
      { name: "Allahabad", lat: 25.45, lon: 81.84, state: "Uttar Pradesh" },
      { name: "Howrah", lat: 22.59, lon: 88.31, state: "West Bengal" },
      { name: "Coimbatore", lat: 11.00, lon: 76.97, state: "Tamil Nadu" },
      { name: "Jabalpur", lat: 23.18, lon: 79.95, state: "Madhya Pradesh" },
      { name: "Gwalior", lat: 26.22, lon: 78.18, state: "Madhya Pradesh" },
      { name: "Vijayawada", lat: 16.52, lon: 80.63, state: "Andhra Pradesh" },
      { name: "Jodhpur", lat: 26.24, lon: 73.02, state: "Rajasthan" },
      { name: "Madurai", lat: 9.92, lon: 78.12, state: "Tamil Nadu" },
      { name: "Kota", lat: 25.21, lon: 75.84, state: "Rajasthan" },
      { name: "Guwahati", lat: 26.18, lon: 91.73, state: "Assam" },
      { name: "Solapur", lat: 17.68, lon: 75.91, state: "Maharashtra" },
      { name: "Hubli", lat: 15.36, lon: 75.12, state: "Karnataka" },
      { name: "Tiruchirappalli", lat: 10.79, lon: 78.70, state: "Tamil Nadu" },
      { name: "Bareilly", lat: 28.36, lon: 79.43, state: "Uttar Pradesh" },
      { name: "Mysore", lat: 12.30, lon: 76.65, state: "Karnataka" },
      { name: "Salem", lat: 11.66, lon: 78.15, state: "Tamil Nadu" },
      { name: "Warangal", lat: 17.97, lon: 79.59, state: "Telangana" },
      { name: "Guntur", lat: 16.31, lon: 80.45, state: "Andhra Pradesh" },
      { name: "Saharanpur", lat: 29.97, lon: 77.55, state: "Uttar Pradesh" },
      { name: "Gorakhpur", lat: 26.76, lon: 83.37, state: "Uttar Pradesh" },
      { name: "Bikaner", lat: 28.02, lon: 73.31, state: "Rajasthan" },
      { name: "Amravati", lat: 20.93, lon: 77.75, state: "Maharashtra" },
      { name: "Noida", lat: 28.58, lon: 77.33, state: "Uttar Pradesh" },
      { name: "Jamshedpur", lat: 22.80, lon: 86.18, state: "Jharkhand" },
      { name: "Bhilai", lat: 21.21, lon: 81.38, state: "Chhattisgarh" },
      { name: "Cuttack", lat: 20.46, lon: 85.88, state: "Odisha" },
      { name: "Firozabad", lat: 27.15, lon: 78.39, state: "Uttar Pradesh" },
      { name: "Kochi", lat: 9.93, lon: 76.26, state: "Kerala" },
      { name: "Bhavnagar", lat: 21.76, lon: 72.15, state: "Gujarat" },
      { name: "Durgapur", lat: 23.48, lon: 87.31, state: "West Bengal" },
      { name: "Asansol", lat: 23.68, lon: 86.98, state: "West Bengal" },
      { name: "Nanded", lat: 19.16, lon: 77.31, state: "Maharashtra" },
      { name: "Kolhapur", lat: 16.70, lon: 74.22, state: "Maharashtra" },
      { name: "Ajmer", lat: 26.45, lon: 74.64, state: "Rajasthan" },
      { name: "Gulbarga", lat: 17.33, lon: 76.83, state: "Karnataka" },
      { name: "Jamnagar", lat: 22.47, lon: 70.07, state: "Gujarat" },
      { name: "Ujjain", lat: 23.18, lon: 75.78, state: "Madhya Pradesh" },
      { name: "Siliguri", lat: 26.71, lon: 88.45, state: "West Bengal" },
      { name: "Jhansi", lat: 25.45, lon: 78.58, state: "Uttar Pradesh" },
      { name: "Jammu", lat: 32.73, lon: 74.87, state: "Jammu and Kashmir" },
      { name: "Mangalore", lat: 12.91, lon: 74.86, state: "Karnataka" },
      { name: "Erode", lat: 11.34, lon: 77.72, state: "Tamil Nadu" },
      { name: "Belgaum", lat: 15.85, lon: 74.50, state: "Karnataka" },
      { name: "Tirunelveli", lat: 8.73, lon: 77.69, state: "Tamil Nadu" },
      { name: "Malegaon", lat: 20.56, lon: 74.53, state: "Maharashtra" },
      { name: "Gaya", lat: 24.79, lon: 85.00, state: "Bihar" }
    ];

    let minDistance = Infinity;
    let closestCity = "Unknown Location";
    let closestState = this.selectedState;

    for (const city of cities) {
      const distance = this.calculateDistance(latitude, longitude, city.lat, city.lon);
      if (distance < minDistance) {
        minDistance = distance;
        if (distance < 0.3) { // Within reasonable distance
          closestCity = `${city.name}, ${city.state}`;
          closestState = city.state;
        } else {
          closestCity = `Near ${city.name}, ${city.state}`;
          closestState = city.state;
        }
      }
    }

    // If no close city found, use state name
    if (closestCity === "Unknown Location") {
      closestCity = `${this.selectedState}, India`;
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

  public changeState(newState: string): void {
    this.selectedState = newState;
    const stateBounds = STATE_BOUNDARIES[newState] || STATE_BOUNDARIES['Maharashtra'];
    
    // Reset drone to center of new state
    const centerLat = (stateBounds.latMin + stateBounds.latMax) / 2;
    const centerLon = (stateBounds.lonMin + stateBounds.lonMax) / 2;
    
    this.drone.latitude = centerLat;
    this.drone.longitude = centerLon;
    
    // Generate new waypoints for the new state
    this.waypoints = this.generateWaypoints(15, newState);
    this.waypointIndex = 0;
    this.stepCount = 0;
    this.completed = false;
  }
}