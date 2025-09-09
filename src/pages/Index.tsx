import React, { useState } from 'react';
import { generateRouteOptions, RouteOption } from '@/data/locationData';
import { useLanguage } from '@/contexts/LanguageContext';
import LocationSearch from '@/components/LocationSearch';
import RouteResults from '@/components/RouteResults';
import LanguageSwitcher from '@/components/LanguageSwitcher';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Navigation, Clock, ArrowLeft } from 'lucide-react';

const Index = () => {
  console.log('Index component rendering with location search...');
  
  const { t } = useLanguage();
  const [routeResults, setRouteResults] = useState<RouteOption[]>([]);
  const [showResults, setShowResults] = useState(false);
  const [searchQuery, setSearchQuery] = useState<{ from: string; to: string } | null>(null);

  const handleRouteSearch = (from: string, to: string) => {
    console.log('Searching routes from', from, 'to', to);
    const routes = generateRouteOptions(from, to);
    setRouteResults(routes);
    setShowResults(true);
    setSearchQuery({ from, to });
  };

  const handleSelectRoute = (route: RouteOption) => {
    console.log('Selected route:', route);
    // Here you could navigate to a detailed view or track the route
    alert(`Selected route: ${route.totalTime} journey with ${route.vehicles.length} transport option(s)`);
  };

  const handleBackToSearch = () => {
    setShowResults(false);
    setRouteResults([]);
    setSearchQuery(null);
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-md mx-auto p-4 space-y-4">
        {/* Header */}
        <Card className="bg-primary text-primary-foreground">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-lg font-bold">{t.appTitle}</h1>
                <p className="text-sm opacity-90">{t.appSubtitle}</p>
              </div>
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-2 text-sm">
                  <Clock className="h-4 w-4" />
                  <span>{new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                </div>
                <LanguageSwitcher />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Main Content */}
        {!showResults ? (
          <LocationSearch onRouteSearch={handleRouteSearch} />
        ) : (
          <div className="space-y-4">
            {/* Back Button */}
            <Button 
              variant="outline" 
              size="sm" 
              onClick={handleBackToSearch}
              className="flex items-center gap-2"
            >
              <ArrowLeft className="h-4 w-4" />
              {t.newSearch}
            </Button>

            {/* Search Summary */}
            {searchQuery && (
              <Card className="bg-accent/20">
                <CardContent className="p-3">
                  <div className="flex items-center justify-center gap-2 text-sm">
                    <Navigation className="h-4 w-4 text-primary" />
                    <span className="font-medium">{searchQuery.from}</span>
                    <span className="text-muted-foreground">→</span>
                    <span className="font-medium">{searchQuery.to}</span>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Route Results */}
            <RouteResults routes={routeResults} onSelectRoute={handleSelectRoute} />
          </div>
        )}

        {/* Quick Access Locations */}
        {!showResults && (
            <Card>
            <CardContent className="p-4">
              <h3 className="font-semibold mb-3 text-sm">{t.popularDestinations}</h3>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { key: 'centralStation', label: t.centralStation },
                  { key: 'cityMall', label: t.cityMall },
                  { key: 'itPark', label: t.itPark },
                  { key: 'airport', label: t.airport }
                ].map((location) => (
                  <Button
                    key={location.key}
                    variant="outline"
                    size="sm"
                    className="text-xs h-8"
                    onClick={() => handleRouteSearch('Your Location', location.label)}
                  >
                    {location.label}
                  </Button>
                ))}
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
};

export default Index;