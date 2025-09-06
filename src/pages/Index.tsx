import React, { useState } from 'react';
import { vehicleData, Vehicle } from '@/data/vehicleData';
import MapView from '@/components/MapView';
import VehicleList from '@/components/VehicleList';
import VehicleModal from '@/components/VehicleModal';
import BottomNavigation from '@/components/BottomNavigation';
import { Search, Bell, User, MapPin, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';

const Index = () => {
  const [activeTab, setActiveTab] = useState('home');
  const [selectedVehicle, setSelectedVehicle] = useState<Vehicle | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const handleVehicleClick = (vehicle: Vehicle) => {
    setSelectedVehicle(vehicle);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedVehicle(null);
  };

  const filteredVehicles = vehicleData.filter(vehicle =>
    vehicle.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    vehicle.route.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const renderHomeTab = () => (
    <div className="space-y-4">
      {/* Header */}
      <div className="bg-primary text-primary-foreground p-4 rounded-lg">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-lg font-bold">Quick Transit</h1>
            <p className="text-sm opacity-90">Real-time transport tracking</p>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <Clock className="h-4 w-4" />
            <span>{new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
          </div>
        </div>
      </div>

      {/* Map View */}
      <div>
        <h2 className="text-lg font-semibold mb-3 flex items-center gap-2">
          <MapPin className="h-5 w-5 text-primary" />
          Live Map
        </h2>
        <MapView vehicles={vehicleData} onVehicleClick={handleVehicleClick} />
      </div>

      {/* Vehicle List */}
      <VehicleList vehicles={vehicleData} onVehicleClick={handleVehicleClick} />
    </div>
  );

  const renderSearchTab = () => (
    <div className="space-y-4">
      <div className="bg-card p-4 rounded-lg border">
        <h2 className="text-lg font-semibold mb-4">Search Vehicles</h2>
        <div className="space-y-4">
          <Input
            placeholder="Search by vehicle name or route..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full"
          />
          
          {searchQuery && (
            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">
                Found {filteredVehicles.length} vehicles
              </p>
              {filteredVehicles.map((vehicle) => (
                <Card key={vehicle.id} className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => handleVehicleClick(vehicle)}>
                  <CardContent className="p-3">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-medium text-sm">{vehicle.name}</h3>
                        <p className="text-xs text-muted-foreground">{vehicle.route}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-medium text-primary">ETA: {vehicle.eta}</p>
                        <p className="text-xs text-muted-foreground">{vehicle.type}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
          
          {!searchQuery && (
            <div className="text-center py-8">
              <Search className="h-12 w-12 text-muted-foreground mx-auto mb-2" />
              <p className="text-muted-foreground">Start typing to search for vehicles</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );

  const renderAlertsTab = () => (
    <div className="space-y-4">
      <div className="bg-card p-4 rounded-lg border">
        <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
          <Bell className="h-5 w-5" />
          Service Alerts
        </h2>
        <div className="space-y-3">
          <div className="bg-yellow-50 border border-yellow-200 p-3 rounded-lg">
            <h3 className="font-medium text-yellow-800 text-sm">Route 12A Delayed</h3>
            <p className="text-yellow-700 text-xs mt-1">Expected 5-10 minute delays due to traffic congestion on Main Street.</p>
            <p className="text-yellow-600 text-xs mt-1">2 minutes ago</p>
          </div>
          
          <div className="bg-blue-50 border border-blue-200 p-3 rounded-lg">
            <h3 className="font-medium text-blue-800 text-sm">New Route Added</h3>
            <p className="text-blue-700 text-xs mt-1">Route 15A now operates between Business District and Residential Area.</p>
            <p className="text-blue-600 text-xs mt-1">1 hour ago</p>
          </div>
          
          <div className="bg-green-50 border border-green-200 p-3 rounded-lg">
            <h3 className="font-medium text-green-800 text-sm">Service Restored</h3>
            <p className="text-green-700 text-xs mt-1">Auto rickshaw services have resumed normal operations in the Market area.</p>
            <p className="text-green-600 text-xs mt-1">3 hours ago</p>
          </div>
        </div>
      </div>
    </div>
  );

  const renderProfileTab = () => (
    <div className="space-y-4">
      <div className="bg-card p-4 rounded-lg border">
        <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
          <User className="h-5 w-5" />
          Profile
        </h2>
        <div className="space-y-4">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center">
              <User className="h-8 w-8 text-primary-foreground" />
            </div>
            <div>
              <h3 className="font-semibold">Commuter User</h3>
              <p className="text-sm text-muted-foreground">Regular passenger</p>
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-4 mt-6">
            <div className="bg-accent/50 p-3 rounded-lg text-center">
              <p className="text-2xl font-bold text-primary">24</p>
              <p className="text-xs text-muted-foreground">Trips this month</p>
            </div>
            <div className="bg-secondary/20 p-3 rounded-lg text-center">
              <p className="text-2xl font-bold text-secondary">4.2</p>
              <p className="text-xs text-muted-foreground">Avg rating given</p>
            </div>
          </div>
          
          <div className="space-y-2 mt-6">
            <Button variant="outline" className="w-full justify-start">
              <Bell className="h-4 w-4 mr-2" />
              Notification Settings
            </Button>
            <Button variant="outline" className="w-full justify-start">
              <MapPin className="h-4 w-4 mr-2" />
              Favorite Routes
            </Button>
            <Button variant="outline" className="w-full justify-start">
              <Clock className="h-4 w-4 mr-2" />
              Travel History
            </Button>
          </div>
        </div>
      </div>
    </div>
  );

  const renderTabContent = () => {
    switch (activeTab) {
      case 'home':
        return renderHomeTab();
      case 'search':
        return renderSearchTab();
      case 'alerts':
        return renderAlertsTab();
      case 'profile':
        return renderProfileTab();
      default:
        return renderHomeTab();
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Main Content */}
      <div className="max-w-md mx-auto pb-20 px-4 pt-4">
        {renderTabContent()}
      </div>

      {/* Vehicle Detail Modal */}
      <VehicleModal
        vehicle={selectedVehicle}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
      />

      {/* Bottom Navigation */}
      <BottomNavigation activeTab={activeTab} onTabChange={setActiveTab} />
    </div>
  );
};

export default Index;