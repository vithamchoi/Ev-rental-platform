import { useState, useEffect } from 'react';
import { Page, User } from '../App';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { Label } from './ui/label';
import { Checkbox } from './ui/checkbox';
import { toast } from 'sonner';
import {
  ArrowLeft,
  Battery,
  Gauge,
  Users,
  MapPin,
  Calendar,
  Clock,
  AlertCircle,
  Info,
  ArrowRight,
} from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface VehicleDetailPageProps {
  vehicleId: number;
  authToken: string;
  user: User;
  onNavigate: (page: Page) => void;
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

export function VehicleDetailPage({ vehicleId, authToken, user, onNavigate, onBack }: VehicleDetailPageProps) {
  const [vehicle, setVehicle] = useState<Vehicle | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isBooking, setIsBooking] = useState(false);
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  
  const [startDate, setStartDate] = useState('');
  const [startTime, setStartTime] = useState('');
  const [endDate, setEndDate] = useState('');
  const [endTime, setEndTime] = useState('');

  useEffect(() => {
    fetchVehicleDetail();
    initializeDates();
  }, [vehicleId]);

  const initializeDates = () => {
    const now = new Date();
    const tomorrow = new Date(now.getTime() + 24 * 60 * 60 * 1000);
    
    setStartDate(now.toISOString().split('T')[0]);
    setStartTime('09:00');
    setEndDate(tomorrow.toISOString().split('T')[0]);
    setEndTime('09:00');
  };

  const fetchVehicleDetail = async () => {
    try {
      const { mockVehicles } = await import('../mock-data');
      
      setTimeout(() => {
        const data = mockVehicles.find(v => v.vehicleId === vehicleId);
        if (data) {
          setVehicle({
            ...data,
            model: {
              ...data.model,
              vehicleType: 'SUV',
              seatCount: data.model.numberOfSeats,
              batteryCapacity: 60,
              rangeKm: 350,
              features: 'Cruise Control, Parking Sensors, Bluetooth',
              initialValue: 500000000,
              description: 'Modern electric vehicle with smart features',
              imageUrl: 'https://images.unsplash.com/photo-1593941707882-a5bba14938c7?w=800',
            },
            station: {
              stationId: data.station.stationId || 1,
              name: data.station.name,
              address: '123 Nguyen Hue, District 1, HCMC',
            }
          } as any);
        }
        setIsLoading(false);
      }, 500);
    } catch (error) {
      toast.error('Failed to load vehicle details');
      setIsLoading(false);
    }
  };

  const calculateRentalCost = () => {
    if (!vehicle || !startDate || !startTime || !endDate || !endTime) return null;

    const start = new Date(`${startDate}T${startTime}`);
    const end = new Date(`${endDate}T${endTime}`);
    const hours = Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60));
    
    if (hours < 8) return null;

    const totalCost = hours * vehicle.model.pricePerHour;
    const deposit = vehicle.model.initialValue * 0.1;

    return { hours, totalCost, deposit };
  };

  const handleBooking = async () => {
    if (!vehicle || user.verificationStatus !== 'APPROVED') {
      toast.error('Your account is not verified yet');
      return;
    }

    if (!agreedToTerms) {
      toast.error('Please agree to the rental terms');
      return;
    }

    const rental = calculateRentalCost();
    if (!rental || rental.hours < 8) {
      toast.error('Minimum rental period is 8 hours');
      return;
    }

    setIsBooking(true);

    try {
      const mockBookingId = Math.floor(Math.random() * 1000) + 1;
      
      setTimeout(() => {
        toast.success('Booking successful! Redirecting to payment...');
        setIsBooking(false);
        
        setTimeout(() => {
          onNavigate('payment', undefined, undefined, mockBookingId);
        }, 1500);
      }, 500);
    } catch (error: any) {
      toast.error(error.message || 'Booking failed');
      setIsBooking(false);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-gray-900 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  if (!vehicle) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white flex items-center justify-center">
        <Card className="max-w-md border-gray-200">
          <CardContent className="p-12 text-center">
            <AlertCircle className="w-16 h-16 text-red-500 mx-auto mb-4" />
            <h3 className="mb-4 text-gray-900">Vehicle not found</h3>
            <Button onClick={onBack} className="bg-gray-900 hover:bg-gray-800">Go back</Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const rental = calculateRentalCost();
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
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left: Vehicle Info */}
          <div className="lg:col-span-7 space-y-8">
            <div className="relative">
              {/* Background Number */}
              <div className="absolute -left-4 -top-12 text-[200px] font-bold text-gray-100 leading-none select-none pointer-events-none">
                03
              </div>

              <div className="relative">
                <div className="mb-4">
                  <span className="text-sm text-gray-400 tracking-wider uppercase">Vehicle details</span>
                </div>
                <h1 className="text-7xl font-bold mb-4 tracking-tight text-gray-900">
                  {vehicle.model.modelName}<span className="text-green-500">.</span>
                </h1>
                <p className="text-xl text-gray-500">{vehicle.model.vehicleType}</p>
              </div>
            </div>

            {/* Image */}
            <Card className="overflow-hidden border border-gray-200 rounded-3xl">
              <div className="relative h-[500px]">
                <ImageWithFallback
                  src={vehicle.model.imageUrl || 'https://images.unsplash.com/photo-1588681192642-2ad4956e40a7'}
                  alt={vehicle.model.modelName}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-6 right-6">
                  <Badge className="bg-white/90 backdrop-blur-sm text-gray-900 border-0 px-4 py-2">
                    {vehicle.licensePlate}
                  </Badge>
                </div>
                <div className="absolute bottom-6 left-6">
                  <Badge className={`${getBatteryColor(vehicle.batteryLevel)} bg-white/90 backdrop-blur-sm border-0 px-4 py-2`}>
                    <Battery className="w-4 h-4 mr-2" />
                    {vehicle.batteryLevel}%
                  </Badge>
                </div>
              </div>
            </Card>

            {/* Specs Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { icon: Battery, label: 'Battery', value: `${vehicle.batteryLevel}%`, color: 'text-green-600' },
                { icon: Gauge, label: 'Mileage', value: `${vehicle.currentMileage} km`, color: 'text-gray-600' },
                { icon: Users, label: 'Seats', value: `${vehicle.model.seatCount}`, color: 'text-gray-600' },
                { icon: MapPin, label: 'Range', value: `${vehicle.model.rangeKm} km`, color: 'text-gray-600' },
              ].map((spec, idx) => (
                <Card key={idx} className="border border-gray-200 rounded-2xl hover:border-gray-900 transition-colors">
                  <CardContent className="p-6 text-center">
                    <spec.icon className={`w-6 h-6 ${spec.color} mx-auto mb-3`} />
                    <p className="text-xs text-gray-500 mb-1">{spec.label}</p>
                    <p className="text-lg font-bold text-gray-900">{spec.value}</p>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Description */}
            <Card className="border border-gray-200 rounded-3xl">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Description</h3>
                <p className="text-gray-600 leading-relaxed mb-6">
                  {vehicle.model.description || 'Modern electric vehicle, eco-friendly'}
                </p>

                {vehicle.model.features && (
                  <>
                    <h4 className="font-semibold text-gray-900 mb-3">Features</h4>
                    <p className="text-gray-600">{vehicle.model.features}</p>
                  </>
                )}

                <div className="mt-6 pt-6 border-t border-gray-100">
                  <div className="flex items-center gap-3 text-gray-600">
                    <MapPin className="w-5 h-5" />
                    <div>
                      <p className="font-semibold text-gray-900">{vehicle.station.name}</p>
                      <p className="text-sm">{vehicle.station.address}</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right: Booking Form */}
          <div className="lg:col-span-5">
            <div className="sticky top-32">
              <Card className="border border-gray-200 rounded-3xl overflow-hidden">
                <div className="bg-black text-white p-8">
                  <p className="text-gray-400 text-sm mb-2">Price per hour</p>
                  <p className="text-5xl font-bold tracking-tight">
                    {(vehicle.model.pricePerHour / 1000).toFixed(0)}K
                  </p>
                  <p className="text-gray-400 text-sm mt-1">
                    {vehicle.model.pricePerHour.toLocaleString('vi-VN')} đ/hour
                  </p>
                </div>

                <CardContent className="p-8 space-y-6">
                  {/* Start Date/Time */}
                  <div>
                    <Label className="text-sm text-gray-700 mb-2 block">Pick-up time</Label>
                    <div className="grid grid-cols-2 gap-3">
                      <div className="relative">
                        <Calendar className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                        <input
                          type="date"
                          value={startDate}
                          onChange={(e) => setStartDate(e.target.value)}
                          className="w-full pl-10 pr-3 py-3 border border-gray-200 rounded-xl focus:border-gray-900 outline-none"
                          min={new Date().toISOString().split('T')[0]}
                        />
                      </div>
                      <div className="relative">
                        <Clock className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                        <input
                          type="time"
                          value={startTime}
                          onChange={(e) => setStartTime(e.target.value)}
                          className="w-full pl-10 pr-3 py-3 border border-gray-200 rounded-xl focus:border-gray-900 outline-none"
                        />
                      </div>
                    </div>
                  </div>

                  {/* End Date/Time */}
                  <div>
                    <Label className="text-sm text-gray-700 mb-2 block">Return time</Label>
                    <div className="grid grid-cols-2 gap-3">
                      <div className="relative">
                        <Calendar className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                        <input
                          type="date"
                          value={endDate}
                          onChange={(e) => setEndDate(e.target.value)}
                          className="w-full pl-10 pr-3 py-3 border border-gray-200 rounded-xl focus:border-gray-900 outline-none"
                          min={startDate}
                        />
                      </div>
                      <div className="relative">
                        <Clock className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                        <input
                          type="time"
                          value={endTime}
                          onChange={(e) => setEndTime(e.target.value)}
                          className="w-full pl-10 pr-3 py-3 border border-gray-200 rounded-xl focus:border-gray-900 outline-none"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Cost Summary */}
                  {rental && rental.hours >= 8 ? (
                    <div className="p-6 bg-gray-50 rounded-2xl space-y-3">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Duration:</span>
                        <span className="text-gray-900 font-medium">{rental.hours} hours</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Rental fee:</span>
                        <span className="text-gray-900 font-medium">{rental.totalCost.toLocaleString('vi-VN')} đ</span>
                      </div>
                      <div className="flex justify-between text-sm pt-3 border-t border-gray-200">
                        <span className="text-gray-600">Deposit (10%):</span>
                        <span className="text-gray-900 font-semibold">{rental.deposit.toLocaleString('vi-VN')} đ</span>
                      </div>
                    </div>
                  ) : (
                    <div className="p-6 bg-yellow-50 border border-yellow-200 rounded-2xl flex gap-3">
                      <Info className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
                      <p className="text-sm text-yellow-800">
                        Minimum rental period is 8 hours
                      </p>
                    </div>
                  )}

                  {/* Terms */}
                  <div className="flex items-start space-x-3">
                    <Checkbox
                      id="terms"
                      checked={agreedToTerms}
                      onCheckedChange={(checked) => setAgreedToTerms(checked as boolean)}
                    />
                    <label htmlFor="terms" className="text-sm leading-tight cursor-pointer text-gray-600">
                      I agree to the{' '}
                      <span className="text-gray-900 hover:underline">rental terms and conditions</span>
                    </label>
                  </div>

                  {/* Verification Check */}
                  {user.verificationStatus !== 'APPROVED' ? (
                    <div className="p-6 bg-red-50 border border-red-200 rounded-2xl">
                      <div className="flex gap-3">
                        <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0" />
                        <div>
                          <p className="text-sm text-red-800 mb-3">
                            Account not verified yet
                          </p>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => onNavigate('profile')}
                            className="border-red-300 text-red-700 hover:bg-red-100"
                          >
                            Verify now
                          </Button>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <Button
                      className="w-full h-14 bg-gray-900 hover:bg-gray-800 text-white rounded-2xl text-base"
                      disabled={isBooking || !rental || rental.hours < 8 || !agreedToTerms}
                      onClick={handleBooking}
                    >
                      {isBooking ? (
                        <div className="flex items-center gap-2">
                          <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                          Processing...
                        </div>
                      ) : (
                        <div className="flex items-center gap-2">
                          Book now
                          <ArrowRight className="w-4 h-4" />
                        </div>
                      )}
                    </Button>
                  )}
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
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
