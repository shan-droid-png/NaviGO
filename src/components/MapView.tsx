import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import { Vehicle } from '@/data/vehicleData';
import { Bus, Navigation } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import 'leaflet/dist/leaflet.css';

// Fix for default markers
import L from 'leaflet';
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';

const DefaultIcon = L.icon({
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

L.Marker.prototype.options.icon = DefaultIcon;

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
  const mapProps = {
    center: [28.6139, 77.2090] as [number, number],
    zoom: 13,
    scrollWheelZoom: false,
    style: { height: '100%', width: '100%' }
  };

  return (
    <div className="h-64 md:h-80 w-full rounded-lg overflow-hidden shadow-lg">
      <MapContainer {...mapProps}>
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        
        {vehicles.map((vehicle) => (
          <Marker
            key={vehicle.id}
            position={[vehicle.coordinates[0], vehicle.coordinates[1]]}
            eventHandlers={{
              click: () => onVehicleClick(vehicle),
            }}
          >
            <Popup>
              <div className="p-2 min-w-48">
                <div className="flex items-center gap-2 mb-2">
                  {vehicle.type === 'bus' ? (
                    <Bus className="h-4 w-4 text-primary" />
                  ) : (
                    <Navigation className="h-4 w-4 text-secondary" />
                  )}
                  <h3 className="font-semibold text-sm">{vehicle.name}</h3>
                </div>
                
                <p className="text-xs text-muted-foreground mb-2">
                  {vehicle.route}
                </p>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium">ETA: {vehicle.eta}</span>
                  </div>
                  <Badge className={`${getOccupancyColor(vehicle.occupancy)} text-white text-xs`}>
                    {getOccupancyText(vehicle.occupancy)}
                  </Badge>
                </div>
                
                <div className="flex items-center gap-4 mt-2 text-xs text-muted-foreground">
                  <span>Speed: {vehicle.speed} km/h</span>
                  <span>Direction: {vehicle.direction}</span>
                </div>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}