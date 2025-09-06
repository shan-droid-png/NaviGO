import { Vehicle } from '@/data/vehicleData';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  Bus, 
  Navigation, 
  Clock, 
  Users, 
  MapPin, 
  Gauge,
  Compass,
  Phone,
  Star
} from 'lucide-react';

interface VehicleModalProps {
  vehicle: Vehicle | null;
  isOpen: boolean;
  onClose: () => void;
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
      return 'Available Seats';
    case 'medium':
      return 'Moderate Crowd';
    case 'high':
      return 'Crowded';
    default:
      return 'Unknown';
  }
};

const getOccupancyDescription = (occupancy: Vehicle['occupancy']) => {
  switch (occupancy) {
    case 'low':
      return 'Plenty of seats available, comfortable ride expected.';
    case 'medium':
      return 'Some seats occupied, may need to stand during peak hours.';
    case 'high':
      return 'Vehicle is crowded, standing room only.';
    default:
      return 'Occupancy information unavailable.';
  }
};

export default function VehicleModal({ vehicle, isOpen, onClose }: VehicleModalProps) {
  if (!vehicle) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            {vehicle.type === 'bus' ? (
              <Bus className="h-5 w-5 text-primary" />
            ) : (
              <Navigation className="h-5 w-5 text-secondary" />
            )}
            {vehicle.name}
          </DialogTitle>
        </DialogHeader>
        
        <div className="space-y-4">
          {/* Route Information */}
          <div className="bg-muted rounded-lg p-3">
            <p className="text-sm font-medium text-foreground mb-1">Route</p>
            <p className="text-xs text-muted-foreground">{vehicle.route}</p>
          </div>
          
          {/* ETA and Occupancy */}
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-primary/10 rounded-lg p-3">
              <div className="flex items-center gap-2 mb-1">
                <Clock className="h-4 w-4 text-primary" />
                <span className="text-sm font-medium">ETA</span>
              </div>
              <p className="text-lg font-bold text-primary">{vehicle.eta}</p>
            </div>
            
            <div className="bg-card rounded-lg p-3 border">
              <div className="flex items-center gap-2 mb-2">
                <Users className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm font-medium">Occupancy</span>
              </div>
              <Badge className={`${getOccupancyColor(vehicle.occupancy)} text-white text-xs w-full justify-center`}>
                {getOccupancyText(vehicle.occupancy)}
              </Badge>
            </div>
          </div>
          
          {/* Occupancy Description */}
          <div className="bg-accent/50 rounded-lg p-3">
            <p className="text-xs text-muted-foreground">
              {getOccupancyDescription(vehicle.occupancy)}
            </p>
          </div>
          
          {/* Vehicle Details */}
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div className="flex items-center gap-2">
              <Gauge className="h-4 w-4 text-muted-foreground" />
              <span className="text-muted-foreground">Speed:</span>
              <span className="font-medium">{vehicle.speed} km/h</span>
            </div>
            
            <div className="flex items-center gap-2">
              <Compass className="h-4 w-4 text-muted-foreground" />
              <span className="text-muted-foreground">Direction:</span>
              <span className="font-medium">{vehicle.direction}</span>
            </div>
            
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-muted-foreground" />
              <span className="text-muted-foreground">Location:</span>
              <span className="font-medium text-xs">
                {vehicle.coordinates[0].toFixed(3)}, {vehicle.coordinates[1].toFixed(3)}
              </span>
            </div>
            
            <div className="flex items-center gap-2">
              <Star className="h-4 w-4 text-yellow-500" />
              <span className="text-muted-foreground">Rating:</span>
              <span className="font-medium">4.2/5</span>
            </div>
          </div>
          
          {/* Action Buttons */}
          <div className="flex gap-2 pt-2">
            <Button variant="outline" size="sm" className="flex-1">
              <Phone className="h-4 w-4 mr-2" />
              Contact
            </Button>
            <Button size="sm" className="flex-1">
              <MapPin className="h-4 w-4 mr-2" />
              Track Live
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}