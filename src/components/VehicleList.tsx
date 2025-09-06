import { Vehicle } from '@/data/vehicleData';
import VehicleCard from './VehicleCard';
import { ScrollArea } from '@/components/ui/scroll-area';

interface VehicleListProps {
  vehicles: Vehicle[];
  onVehicleClick: (vehicle: Vehicle) => void;
}

export default function VehicleList({ vehicles, onVehicleClick }: VehicleListProps) {
  return (
    <div className="mt-4">
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-lg font-semibold text-foreground">
          Nearby Vehicles
        </h2>
        <span className="text-sm text-muted-foreground">
          {vehicles.length} available
        </span>
      </div>
      
      <ScrollArea className="h-80">
        <div className="space-y-3 pr-4">
          {vehicles.map((vehicle) => (
            <VehicleCard
              key={vehicle.id}
              vehicle={vehicle}
              onClick={onVehicleClick}
            />
          ))}
        </div>
      </ScrollArea>
    </div>
  );
}