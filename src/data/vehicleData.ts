export interface Vehicle {
  id: string;
  name: string;
  route: string;
  coordinates: [number, number];
  eta: string;
  occupancy: 'low' | 'medium' | 'high';
  type: 'bus' | 'auto';
  speed: number;
  direction: string;
}

export const vehicleData: Vehicle[] = [
  {
    id: '1',
    name: 'City Express 001',
    route: 'Route 12A - Central Station to Airport',
    coordinates: [28.6139, 77.2090], // Delhi coordinates for demo
    eta: '3 min',
    occupancy: 'low',
    type: 'bus',
    speed: 25,
    direction: 'Northeast'
  },
  {
    id: '2',
    name: 'Metro Feeder 205',
    route: 'Route 5B - Railway Station to Mall',
    coordinates: [28.6129, 77.2295],
    eta: '7 min',
    occupancy: 'medium',
    type: 'bus',
    speed: 20,
    direction: 'Southeast'
  },
  {
    id: '3',
    name: 'Auto Rickshaw AR-123',
    route: 'Shared Auto - Market to College',
    coordinates: [28.6149, 77.2085],
    eta: '12 min',
    occupancy: 'high',
    type: 'auto',
    speed: 15,
    direction: 'Northwest'
  },
  {
    id: '4',
    name: 'City Express 015',
    route: 'Route 8C - Hospital to IT Park',
    coordinates: [28.6110, 77.2190],
    eta: '5 min',
    occupancy: 'low',
    type: 'bus',
    speed: 30,
    direction: 'Northeast'
  },
  {
    id: '5',
    name: 'Auto Rickshaw AR-456',
    route: 'Shared Auto - University to Station',
    coordinates: [28.6160, 77.2050],
    eta: '15 min',
    occupancy: 'medium',
    type: 'auto',
    speed: 18,
    direction: 'South'
  },
  {
    id: '6',
    name: 'Express Line 022',
    route: 'Route 15A - Business District to Residential',
    coordinates: [28.6100, 77.2130],
    eta: '2 min',
    occupancy: 'high',
    type: 'bus',
    speed: 35,
    direction: 'West'
  }
];