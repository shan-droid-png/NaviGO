export interface Location {
  id: string;
  name: string;
  type: 'station' | 'stop' | 'landmark' | 'area';
  coordinates: [number, number];
  popularRoutes: string[];
}

export interface RouteOption {
  id: string;
  from: string;
  to: string;
  vehicles: Array<{
    id: string;
    name: string;
    type: 'bus' | 'auto';
    route: string;
    eta: string;
    occupancy: 'low' | 'medium' | 'high';
    fare: number;
    distance: string;
  }>;
  totalTime: string;
  walkingDistance: string;
}

export const locations: Location[] = [
  {
    id: '1',
    name: 'Central Railway Station',
    type: 'station',
    coordinates: [28.6139, 77.2090],
    popularRoutes: ['Route 12A', 'Route 5B', 'Route 8C']
  },
  {
    id: '2',
    name: 'City Mall',
    type: 'landmark',
    coordinates: [28.6129, 77.2295],
    popularRoutes: ['Route 5B', 'Route 15A']
  },
  {
    id: '3',
    name: 'IT Park',
    type: 'area',
    coordinates: [28.6110, 77.2190],
    popularRoutes: ['Route 8C', 'Route 12A']
  },
  {
    id: '4',
    name: 'Airport Terminal',
    type: 'station',
    coordinates: [28.6200, 77.2100],
    popularRoutes: ['Route 12A', 'Airport Express']
  },
  {
    id: '5',
    name: 'University Campus',
    type: 'area',
    coordinates: [28.6160, 77.2050],
    popularRoutes: ['Route 5B', 'Campus Shuttle']
  },
  {
    id: '6',
    name: 'Hospital Complex',
    type: 'landmark',
    coordinates: [28.6080, 77.2150],
    popularRoutes: ['Route 8C', 'Emergency Line']
  },
  {
    id: '7',
    name: 'Business District',
    type: 'area',
    coordinates: [28.6100, 77.2130],
    popularRoutes: ['Route 15A', 'Route 12A']
  },
  {
    id: '8',
    name: 'Market Square',
    type: 'area',
    coordinates: [28.6149, 77.2085],
    popularRoutes: ['Local Autos', 'Route 5B']
  }
];

export const generateRouteOptions = (fromLocation: string, toLocation: string): RouteOption[] => {
  // Mock route generation based on locations
  const mockOptions: RouteOption[] = [
    {
      id: '1',
      from: fromLocation,
      to: toLocation,
      vehicles: [
        {
          id: 'bus-001',
          name: 'City Express 001',
          type: 'bus',
          route: `Direct Route - ${fromLocation} to ${toLocation}`,
          eta: '8 min',
          occupancy: 'low',
          fare: 15,
          distance: '4.2 km'
        },
        {
          id: 'bus-015',
          name: 'Metro Feeder 015',
          type: 'bus',
          route: `Express Line - ${fromLocation} to ${toLocation}`,
          eta: '12 min',
          occupancy: 'medium',
          fare: 20,
          distance: '5.1 km'
        }
      ],
      totalTime: '8-12 min',
      walkingDistance: '200m'
    },
    {
      id: '2',
      from: fromLocation,
      to: toLocation,
      vehicles: [
        {
          id: 'auto-123',
          name: 'Auto Rickshaw AR-123',
          type: 'auto',
          route: `Shared Auto - ${fromLocation} to ${toLocation}`,
          eta: '15 min',
          occupancy: 'high',
          fare: 25,
          distance: '3.8 km'
        }
      ],
      totalTime: '15-20 min',
      walkingDistance: '100m'
    },
    {
      id: '3',
      from: fromLocation,
      to: toLocation,
      vehicles: [
        {
          id: 'bus-022',
          name: 'Express Line 022',
          type: 'bus',
          route: `Via Business District - ${fromLocation} to ${toLocation}`,
          eta: '18 min',
          occupancy: 'low',
          fare: 12,
          distance: '6.5 km'
        }
      ],
      totalTime: '18-25 min',
      walkingDistance: '300m'
    }
  ];

  return mockOptions;
};