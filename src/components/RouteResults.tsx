import React from 'react';
import { RouteOption } from '@/data/locationData';
import { useLanguage } from '@/contexts/LanguageContext';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Bus, Navigation, Clock, IndianRupee, MapPin, Users, ArrowRight } from 'lucide-react';

interface RouteResultsProps {
  routes: RouteOption[];
  onSelectRoute: (route: RouteOption) => void;
}

const getOccupancyColor = (occupancy: 'low' | 'medium' | 'high') => {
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

const getOccupancyText = (occupancy: 'low' | 'medium' | 'high', t: any) => {
  switch (occupancy) {
    case 'low':
      return t.available;
    case 'medium':
      return t.moderate;
    case 'high':
      return t.crowded;
    default:
      return t.unknown;
  }
};

export default function RouteResults({ routes, onSelectRoute }: RouteResultsProps) {
  const { t } = useLanguage();

  if (routes.length === 0) {
    return (
      <div className="text-center p-8">
        <MapPin className="h-12 w-12 text-muted-foreground mx-auto mb-2" />
        <p className="text-muted-foreground">{t.noRouteOptionsFound}</p>
      </div>
    );
  }

  return (
      <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold">{t.routeOptions}</h2>
        <span className="text-sm text-muted-foreground">
          {routes.length} {routes.length === 1 ? t.optionFound : t.optionsFound}
        </span>
      </div>

      {routes.map((route) => (
        <Card key={route.id} className="hover:shadow-md transition-shadow">
          <CardContent className="p-4">
            <div className="space-y-4">
              {/* Route Header */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="text-sm">
                    <span className="font-medium">{route.from}</span>
                    <ArrowRight className="h-3 w-3 inline mx-2 text-muted-foreground" />
                    <span className="font-medium">{route.to}</span>
                  </div>
                </div>
                <div className="text-right">
                  <div className="flex items-center gap-1 text-primary">
                    <Clock className="h-3 w-3" />
                    <span className="text-sm font-medium">{route.totalTime}</span>
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {t.walkDistance}: {route.walkingDistance}
                  </div>
                </div>
              </div>

              {/* Vehicles */}
              <div className="space-y-3">
                {route.vehicles.map((vehicle) => (
                  <div key={vehicle.id} className="bg-accent/20 rounded-lg p-3">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        {vehicle.type === 'bus' ? (
                          <Bus className="h-4 w-4 text-primary" />
                        ) : (
                          <Navigation className="h-4 w-4 text-secondary" />
                        )}
                        <div>
                          <h4 className="font-medium text-sm">{vehicle.name}</h4>
                          <p className="text-xs text-muted-foreground">{vehicle.route}</p>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-2">
                        <Badge className={`${getOccupancyColor(vehicle.occupancy)} text-white text-xs`}>
                          {getOccupancyText(vehicle.occupancy, t)}
                        </Badge>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-3 gap-4 text-xs">
                      <div className="flex items-center gap-1">
                        <Clock className="h-3 w-3 text-muted-foreground" />
                        <span>{t.eta}: {vehicle.eta}</span>
                      </div>
                      
                      <div className="flex items-center gap-1">
                        <IndianRupee className="h-3 w-3 text-muted-foreground" />
                        <span>₹{vehicle.fare}</span>
                      </div>
                      
                      <div className="flex items-center gap-1">
                        <MapPin className="h-3 w-3 text-muted-foreground" />
                        <span>{vehicle.distance}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Action Button */}
              <Button 
                onClick={() => onSelectRoute(route)}
                variant="outline" 
                size="sm" 
                className="w-full"
              >
                <Users className="h-4 w-4 mr-2" />
                {t.selectThisRoute}
              </Button>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}