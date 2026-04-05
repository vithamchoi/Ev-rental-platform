import { useState, useEffect } from 'react';
import { Page } from '../App';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { toast } from 'sonner';
import {
  ArrowLeft,
  Battery,
  Gauge,
  Users,
  Filter,
  MapPin,
  ArrowRight,
} from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface VehicleListingPageProps {
  stationId: number | null;
  onNavigate: (page: Page, vehicleId?: number) => void;
  onBack: () => void;
}

interface Vehicle {
  vehicleId: number;
  licensePlate: string;
  batteryLevel: number;
  currentMileage: number;
  status: string;
  condition: string;
  model: {
    modelId: number;
    modelName: string;
    vehicleType: string;
    seatCount: number;
    batteryCapacity: number;
    rangeKm: number;
    features: string;
    pricePerHour: number;
    initialValue: number;
    description: string;
    imageUrl: string;
  };
  station: {
    stationId: number;
    name: string;
    address: string;
  };
}

export function VehicleListingPage({ stationId, onNavigate, onBack }: VehicleListingPageProps) {
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [station, setStation] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [sortBy, setSortBy] = useState('createdAt');
  const [sortOrder, setSortOrder] = useState('desc');

  useEffect(() => {
    if (stationId) {
      fetchStationAndVehicles();
    }
  }, [stationId, sortBy, sortOrder]);

  const fetchStationAndVehicles = async () => {
    setIsLoading(true);
    try {
      const { mockStations, mockVehicles } = await import('../mock-data');
      
      setTimeout(() => {
        const stationData = mockStations.find(s => s.stationId === stationId);
        setStation(stationData);

        let vehiclesData = mockVehicles.filter(
          v => v.station.stationId === stationId && v.status === 'AVAILABLE'
        );

        if (sortBy === 'pricePerHour') {
          vehiclesData.sort((a, b) => {
            const aPrice = a.model.pricePerHour;
            const bPrice = b.model.pricePerHour;
            return sortOrder === 'asc' ? aPrice - bPrice : bPrice - aPrice;
          });
        } else if (sortBy === 'batteryLevel') {
          vehiclesData.sort((a, b) =>
            sortOrder === 'asc' ? a.batteryLevel - b.batteryLevel : b.batteryLevel - a.batteryLevel
          );
        }

        setVehicles(vehiclesData as any);
        setIsLoading(false);
      }, 500);
    } catch (error) {
      toast.error('Không thể tải danh sách xe');
      setIsLoading(false);
    }
  };

  const getBatteryColor = (level: number) => {
    if (level >= 80) return 'text-green-600';
    if (level >= 50) return 'text-yellow-600';
    return 'text-red-600';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white">
      {/* Navigation */}
      <nav className="bg-white/80 backdrop-blur-sm border-b border-gray-100 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-12">
              <h1 className="text-2xl text-gray-900">
                EV<span className="font-bold">Rental</span><span className="text-green-500">.</span>
              </h1>
              <button
                onClick={onBack}
                className="flex items-center gap-2 text-gray-500 hover:text-gray-900 transition-colors group"
              >
                <div className="w-8 h-8 rounded-full border border-gray-200 group-hover:border-gray-900 flex items-center justify-center transition-colors">
                  <ArrowLeft className="w-4 h-4" />
                </div>
                <span className="text-sm">Back</span>
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-8 py-20">
        <div className="relative mb-16">
          {/* Background Number */}
          <div className="absolute -left-4 -top-12 text-[200px] font-bold text-gray-100 leading-none select-none pointer-events-none">
            02
          </div>

          <div className="relative">
            <div className="mb-6">
              <span className="text-sm text-gray-400 tracking-wider uppercase">Available vehicles</span>
            </div>
            <h1 className="text-8xl font-bold mb-6 tracking-tight text-gray-900">
              Vehicles<span className="text-green-500">.</span>
            </h1>
            {station && (
              <div className="flex items-start gap-4 text-gray-500 max-w-2xl">
                <MapPin className="w-5 h-5 mt-1 flex-shrink-0" />
                <div>
                  <p className="text-xl text-gray-900 font-medium mb-1">{station.name}</p>
                  <p className="text-base">{station.address}</p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Filters */}
        <div className="flex items-center justify-between mb-12">
          <p className="text-gray-600">
            {vehicles.length} vehicle{vehicles.length !== 1 ? 's' : ''} available
          </p>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <Filter className="w-4 h-4" />
              <span>Sort by:</span>
            </div>
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-48 border-gray-200 rounded-xl">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="createdAt">Newest first</SelectItem>
                <SelectItem value="pricePerHour">Price</SelectItem>
                <SelectItem value="batteryLevel">Battery level</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Vehicles Grid */}
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <Card key={i} className="animate-pulse border border-gray-200">
                <CardContent className="p-0">
                  <div className="h-48 bg-gray-200" />
                  <div className="p-6">
                    <div className="h-4 bg-gray-200 rounded w-3/4 mb-4" />
                    <div className="h-3 bg-gray-200 rounded w-full mb-2" />
                    <div className="h-3 bg-gray-200 rounded w-2/3" />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : vehicles.length === 0 ? (
          <Card className="border border-gray-200">
            <CardContent className="p-16 text-center">
              <p className="text-gray-500">No vehicles available at this station</p>
              <Button
                onClick={onBack}
                className="mt-6 bg-gray-900 hover:bg-gray-800 text-white"
              >
                Back to stations
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {vehicles.map((vehicle) => (
              <Card
                key={vehicle.vehicleId}
                className="group overflow-hidden cursor-pointer border border-gray-200 hover:border-gray-900 transition-all duration-300 hover:shadow-xl"
                onClick={() => onNavigate('vehicle-detail', vehicle.vehicleId)}
              >
                <CardContent className="p-0">
                  <div className="relative h-52 bg-gray-50 overflow-hidden">
                    <ImageWithFallback
                      src={vehicle.model.imageUrl}
                      alt={vehicle.model.modelName}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-4 right-4">
                      <Badge className="bg-white/90 backdrop-blur-sm text-gray-900 border-0">
                        {vehicle.licensePlate}
                      </Badge>
                    </div>
                    <div className="absolute bottom-4 left-4">
                      <Badge className={`${getBatteryColor(vehicle.batteryLevel)} bg-white/90 backdrop-blur-sm border-0`}>
                        <Battery className="w-3 h-3 mr-1" />
                        {vehicle.batteryLevel}%
                      </Badge>
                    </div>
                  </div>

                  <div className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <h3 className="text-xl font-bold text-gray-900 group-hover:text-green-500 transition-colors mb-1">
                          {vehicle.model.modelName}
                        </h3>
                        <p className="text-sm text-gray-500">{vehicle.model.vehicleType}</p>
                      </div>
                      <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-gray-900 group-hover:translate-x-1 transition-all" />
                    </div>

                    <div className="grid grid-cols-2 gap-3 mb-4 text-sm text-gray-600">
                      <div className="flex items-center gap-2">
                        <Users className="w-4 h-4 text-gray-400" />
                        <span>{vehicle.model.seatCount} seats</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Gauge className="w-4 h-4 text-gray-400" />
                        <span>{vehicle.model.rangeKm} km</span>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
                      <div>
                        <p className="text-xs text-gray-500 mb-1">Price per hour</p>
                        <p className="text-xl font-bold text-gray-900">
                          {vehicle.model.pricePerHour.toLocaleString('vi-VN')} đ
                        </p>
                      </div>
                      <Button
                        size="sm"
                        className="bg-gray-900 hover:bg-gray-800 text-white"
                        onClick={(e) => {
                          e.stopPropagation();
                          onNavigate('vehicle-detail', vehicle.vehicleId);
                        }}
                      >
                        View details
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>

      {/* Vertical Navigation */}
      <div className="fixed left-8 top-1/2 -translate-y-1/2 hidden xl:block">
        <div className="flex flex-col gap-8 text-xs text-gray-400 uppercase tracking-wider">
          <button className="rotate-180 hover:text-gray-900 transition-colors" style={{ writingMode: 'vertical-lr' }}>
            Instagram
          </button>
          <button className="rotate-180 hover:text-gray-900 transition-colors" style={{ writingMode: 'vertical-lr' }}>
            Twitter
          </button>
          <button className="rotate-180 hover:text-gray-900 transition-colors" style={{ writingMode: 'vertical-lr' }}>
            Facebook
          </button>
        </div>
      </div>
    </div>
  );
}
