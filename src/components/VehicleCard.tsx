import { Vehicle } from '@/data/vehicleData';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Bus, Navigation, Clock, Users } from 'lucide-react';

interface VehicleCardProps {
  vehicle: Vehicle;
  onClick: (vehicle: Vehicle) => void;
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

export default function VehicleCard({ vehicle, onClick }: VehicleCardProps) {
  return (
    <Card 
      className="cursor-pointer hover:shadow-md transition-shadow duration-200 border-l-4 border-l-primary"
      onClick={() => onClick(vehicle)}
    >
      <CardContent className="p-4">
        <div className="flex items-start justify-between mb-2">
          <div className="flex items-center gap-2">
            {vehicle.type === 'bus' ? (
              <Bus className="h-5 w-5 text-primary flex-shrink-0" />
            ) : (
              <Navigation className="h-5 w-5 text-secondary flex-shrink-0" />
            )}
            <div>
              <h3 className="font-semibold text-sm text-foreground">
                {vehicle.name}
              </h3>
              <p className="text-xs text-muted-foreground">
                {vehicle.route}
              </p>
            </div>
          </div>
          
          <Badge className={`${getOccupancyColor(vehicle.occupancy)} text-white text-xs flex-shrink-0`}>
            {getOccupancyText(vehicle.occupancy)}
          </Badge>
        </div>
        
        <div className="flex items-center justify-between text-xs">
          <div className="flex items-center gap-1 text-primary">
            <Clock className="h-3 w-3" />
            <span className="font-medium">ETA: {vehicle.eta}</span>
          </div>
          
          <div className="flex items-center gap-1 text-muted-foreground">
            <Users className="h-3 w-3" />
            <span>{vehicle.speed} km/h · {vehicle.direction}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}