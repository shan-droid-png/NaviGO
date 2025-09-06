import { Vehicle } from '@/data/vehicleData';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Bus, Navigation, MapPin, Clock } from 'lucide-react';

interface MapViewProps {
  vehicles: Vehicle[];
  onVehicleClick: (vehicle: Vehicle) => void;
}

const getOccupancyColor = (occupancy: Vehicle['occupancy']) => {
  switch (occupancy) {
    case 'low':
      return 'bg-occupancy-low';
    case 'medium':
      return 'bg-occupancy-medium';
    case 'high':
      return 'bg-occupancy-high';
    default:
      return 'bg-muted';
  }
};

const getOccupancyText = (occupancy: Vehicle['occupancy']) => {
  switch (occupancy) {
    case 'low':
      return 'Available';
    case 'medium':
      return 'Moderate';
    case 'high':
      return 'Crowded';
    default:
      return 'Unknown';
  }
};

export default function MapView({ vehicles, onVehicleClick }: MapViewProps) {
  return (
    <div className="h-64 md:h-80 w-full rounded-lg overflow-hidden shadow-lg bg-gradient-to-br from-primary/10 to-secondary/10 border">
      {/* Map Placeholder with Interactive Vehicle Grid */}
      <div className="h-full w-full flex flex-col">
        {/* Map Header */}
        <div className="bg-primary text-primary-foreground p-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <MapPin className="h-4 w-4" />
            <span className="text-sm font-medium">Live Vehicle Map</span>
          </div>
          <div className="flex items-center gap-1 text-xs">
            <Clock className="h-3 w-3" />
            <span>Live</span>
          </div>
        </div>
        
        {/* Interactive Vehicle Grid */}
        <div className="flex-1 p-4 bg-gradient-to-br from-blue-50 to-green-50 dark:from-blue-950/20 dark:to-green-950/20">
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 h-full">
            {vehicles.slice(0, 6).map((vehicle, index) => (
              <Card 
                key={vehicle.id}
                className="cursor-pointer hover:shadow-md transition-all duration-200 hover:scale-105 bg-card/80 backdrop-blur-sm border-2 hover:border-primary/50"
                onClick={() => onVehicleClick(vehicle)}
              >
                <CardContent className="p-3 h-full flex flex-col justify-between">
                  <div className="flex items-center gap-2 mb-2">
                    {vehicle.type === 'bus' ? (
                      <Bus className="h-4 w-4 text-primary flex-shrink-0" />
                    ) : (
                      <Navigation className="h-4 w-4 text-secondary flex-shrink-0" />
                    )}
                    <div className="min-w-0 flex-1">
                      <h3 className="font-semibold text-xs text-foreground truncate">
                        {vehicle.name}
                      </h3>
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-medium text-primary">
                        ETA: {vehicle.eta}
                      </span>
                      <Badge className={`${getOccupancyColor(vehicle.occupancy)} text-white text-xs px-1 py-0`}>
                        {getOccupancyText(vehicle.occupancy)}
                      </Badge>
                    </div>
                    
                    <div className="text-xs text-muted-foreground">
                      <div className="truncate">{vehicle.route.split(' - ')[0]}</div>
                      <div className="flex items-center gap-2 mt-1">
                        <span>{vehicle.speed} km/h</span>
                        <span>•</span>
                        <span>{vehicle.direction}</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
        
        {/* Map Footer */}
        <div className="bg-muted/50 p-2 text-center">
          <p className="text-xs text-muted-foreground">
            Showing {vehicles.length} active vehicles • Click any vehicle for details
          </p>
        </div>
      </div>
    </div>
  );
}