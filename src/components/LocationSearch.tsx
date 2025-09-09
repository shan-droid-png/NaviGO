import React, { useState } from 'react';
import { locations, Location } from '@/data/locationData';
import { useLanguage } from '@/contexts/LanguageContext';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Search, MapPin, ArrowRight, Navigation, Clock } from 'lucide-react';

interface LocationSearchProps {
  onRouteSearch: (from: string, to: string) => void;
}

export default function LocationSearch({ onRouteSearch }: LocationSearchProps) {
  const { t } = useLanguage();
  const [fromQuery, setFromQuery] = useState('');
  const [toQuery, setToQuery] = useState('');
  const [fromResults, setFromResults] = useState<Location[]>([]);
  const [toResults, setToResults] = useState<Location[]>([]);
  const [selectedFrom, setSelectedFrom] = useState<Location | null>(null);
  const [selectedTo, setSelectedTo] = useState<Location | null>(null);
  const [showFromResults, setShowFromResults] = useState(false);
  const [showToResults, setShowToResults] = useState(false);

  const searchLocations = (query: string): Location[] => {
    if (!query) return [];
    return locations.filter(location =>
      location.name.toLowerCase().includes(query.toLowerCase()) ||
      location.type.toLowerCase().includes(query.toLowerCase())
    ).slice(0, 5);
  };

  const handleFromSearch = (query: string) => {
    setFromQuery(query);
    const results = searchLocations(query);
    setFromResults(results);
    setShowFromResults(query.length > 0);
    if (query === '') setSelectedFrom(null);
  };

  const handleToSearch = (query: string) => {
    setToQuery(query);
    const results = searchLocations(query);
    setToResults(results);
    setShowToResults(query.length > 0);
    if (query === '') setSelectedTo(null);
  };

  const selectFromLocation = (location: Location) => {
    setSelectedFrom(location);
    setFromQuery(location.name);
    setShowFromResults(false);
  };

  const selectToLocation = (location: Location) => {
    setSelectedTo(location);
    setToQuery(location.name);
    setShowToResults(false);
  };

  const handleSearch = () => {
    if (selectedFrom && selectedTo) {
      onRouteSearch(selectedFrom.name, selectedTo.name);
    }
  };

  const getLocationTypeColor = (type: Location['type']) => {
    switch (type) {
      case 'station':
        return 'bg-primary';
      case 'landmark':
        return 'bg-secondary';
      case 'area':
        return 'bg-accent';
      default:
        return 'bg-muted';
    }
  };

  const getLocationTypeLabel = (type: Location['type']) => {
    switch (type) {
      case 'station':
        return t.station;
      case 'landmark':
        return t.landmark;
      case 'area':
        return t.area;
      case 'stop':
        return t.stop;
      default:
        return type;
    }
  };

  return (
    <div className="space-y-4">
      <Card>
        <CardContent className="p-4">
          <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <Navigation className="h-5 w-5 text-primary" />
            {t.planYourJourney}
          </h2>
          
          <div className="space-y-4">
            {/* From Location */}
            <div className="relative">
              <label className="text-sm font-medium text-muted-foreground mb-2 block">
                {t.from}
              </label>
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder={t.enterStartingLocation}
                  value={fromQuery}
                  onChange={(e) => handleFromSearch(e.target.value)}
                  className="pl-10"
                />
              </div>
              
              {showFromResults && fromResults.length > 0 && (
                <div className="absolute z-10 w-full mt-1 bg-card border rounded-md shadow-lg max-h-48 overflow-y-auto">
                  {fromResults.map((location) => (
                    <div
                      key={location.id}
                      className="p-3 hover:bg-accent cursor-pointer border-b last:border-b-0"
                      onClick={() => selectFromLocation(location)}
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="font-medium text-sm">{location.name}</h4>
                          <p className="text-xs text-muted-foreground capitalize">{getLocationTypeLabel(location.type)}</p>
                        </div>
                        <Badge className={`${getLocationTypeColor(location.type)} text-white text-xs`}>
                          {getLocationTypeLabel(location.type)}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* To Location */}
            <div className="relative">
              <label className="text-sm font-medium text-muted-foreground mb-2 block">
                {t.to}
              </label>
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder={t.enterDestination}
                  value={toQuery}
                  onChange={(e) => handleToSearch(e.target.value)}
                  className="pl-10"
                />
              </div>
              
              {showToResults && toResults.length > 0 && (
                <div className="absolute z-10 w-full mt-1 bg-card border rounded-md shadow-lg max-h-48 overflow-y-auto">
                  {toResults.map((location) => (
                    <div
                      key={location.id}
                      className="p-3 hover:bg-accent cursor-pointer border-b last:border-b-0"
                      onClick={() => selectToLocation(location)}
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="font-medium text-sm">{location.name}</h4>
                          <p className="text-xs text-muted-foreground capitalize">{getLocationTypeLabel(location.type)}</p>
                        </div>
                        <Badge className={`${getLocationTypeColor(location.type)} text-white text-xs`}>
                          {getLocationTypeLabel(location.type)}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Search Button */}
            <Button 
              onClick={handleSearch}
              disabled={!selectedFrom || !selectedTo}
              className="w-full"
            >
              <Search className="h-4 w-4 mr-2" />
              {t.findTransportOptions}
            </Button>
          </div>

          {/* Selected Route Preview */}
          {selectedFrom && selectedTo && (
            <div className="mt-4 p-3 bg-accent/20 rounded-lg">
              <div className="flex items-center justify-center gap-2 text-sm">
                <span className="font-medium">{selectedFrom.name}</span>
                <ArrowRight className="h-4 w-4 text-muted-foreground" />
                <span className="font-medium">{selectedTo.name}</span>
              </div>
              <div className="text-center mt-1">
                <span className="text-xs text-muted-foreground">
                  {t.routeSelected} • {t.clickSearchToView}
                </span>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}