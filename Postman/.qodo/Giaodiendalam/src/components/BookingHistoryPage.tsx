import { useState, useEffect } from 'react';
import { Page } from '../App';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { toast } from 'sonner';
import {
  ArrowLeft,
  Calendar,
  Car,
  Clock,
  MapPin,
  CreditCard,
  AlertCircle,
} from 'lucide-react';

interface BookingHistoryPageProps {
  authToken: string;
  onNavigate: (page: Page) => void;
}

interface Booking {
  bookingId: number;
  startDate: string;
  endDate: string;
  downpay: number;
  finalFee: number;
  status: string;
  vehicle: {
    licensePlate: string;
    model: {
      modelName: string;
      pricePerHour: number;
    };
  };
  station: {
    name: string;
    address: string;
  };
}

const STATUS_CONFIG: Record<string, { label: string; className: string }> = {
  PENDING: { label: 'Pending', className: 'bg-yellow-100 text-yellow-800 border-0' },
  CONFIRMED: { label: 'Confirmed', className: 'bg-blue-100 text-blue-800 border-0' },
  RENTING: { label: 'Renting', className: 'bg-green-100 text-green-800 border-0' },
  COMPLETED: { label: 'Completed', className: 'bg-gray-100 text-gray-800 border-0' },
  CANCELLED: { label: 'Cancelled', className: 'bg-red-100 text-red-800 border-0' },
};

export function BookingHistoryPage({ authToken, onNavigate }: BookingHistoryPageProps) {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchBookingHistory();
  }, []);

  const fetchBookingHistory = async () => {
    setIsLoading(true);
    try {
      const { mockBookings } = await import('../mock-data');
      setTimeout(() => {
        setBookings(mockBookings as any);
        setIsLoading(false);
      }, 500);
    } catch (error) {
      toast.error('Failed to load booking history');
      setIsLoading(false);
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND',
    }).format(amount);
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
                onClick={() => onNavigate('home')}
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
      <div className="max-w-5xl mx-auto px-8 py-20">
        <div className="relative mb-16">
          {/* Background Number */}
          <div className="absolute -left-4 -top-12 text-[200px] font-bold text-gray-100 leading-none select-none pointer-events-none">
            05
          </div>

          <div className="relative">
            <div className="mb-6">
              <span className="text-sm text-gray-400 tracking-wider uppercase">My bookings</span>
            </div>
            <h1 className="text-8xl font-bold mb-6 tracking-tight text-gray-900">
              History<span className="text-green-500">.</span>
            </h1>
            <p className="text-xl text-gray-500">
              {bookings.length} booking{bookings.length !== 1 ? 's' : ''} found
            </p>
          </div>
        </div>

        {/* Bookings List */}
        {isLoading ? (
          <div className="space-y-6">
            {[...Array(3)].map((_, i) => (
              <Card key={i} className="border border-gray-200 rounded-3xl animate-pulse">
                <CardContent className="p-8">
                  <div className="h-6 bg-gray-200 rounded w-1/4 mb-4" />
                  <div className="h-4 bg-gray-200 rounded w-1/2 mb-2" />
                  <div className="h-4 bg-gray-200 rounded w-1/3" />
                </CardContent>
              </Card>
            ))}
          </div>
        ) : bookings.length === 0 ? (
          <Card className="border border-gray-200 rounded-3xl">
            <CardContent className="p-16 text-center">
              <AlertCircle className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-gray-900 mb-2">No bookings yet</h3>
              <p className="text-gray-500 mb-6">Start your electric journey today</p>
              <Button
                onClick={() => onNavigate('home')}
                className="bg-gray-900 hover:bg-gray-800 text-white h-12 px-8 rounded-xl"
              >
                Find vehicles
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-6">
            {bookings.map((booking) => {
              const statusConfig = STATUS_CONFIG[booking.status] || STATUS_CONFIG.PENDING;
              
              return (
                <Card key={booking.bookingId} className="border border-gray-200 rounded-3xl hover:border-gray-900 transition-all group">
                  <CardContent className="p-8">
                    <div className="flex items-start justify-between mb-6">
                      <div>
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="text-2xl font-bold text-gray-900">
                            Booking #{booking.bookingId}
                          </h3>
                          <Badge className={statusConfig.className}>
                            {statusConfig.label}
                          </Badge>
                        </div>
                        <p className="text-gray-500">
                          {formatDate(booking.startDate)} - {formatDate(booking.endDate)}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm text-gray-500 mb-1">Total amount</p>
                        <p className="text-3xl font-bold text-gray-900">
                          {(booking.finalFee / 1000).toFixed(0)}K
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                      {/* Vehicle Info */}
                      <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-2xl">
                        <div className="w-12 h-12 bg-gray-200 rounded-xl flex items-center justify-center">
                          <Car className="w-6 h-6 text-gray-600" />
                        </div>
                        <div>
                          <p className="text-xs text-gray-500 mb-1">Vehicle</p>
                          <p className="font-semibold text-gray-900">{booking.vehicle.model.modelName}</p>
                          <p className="text-sm text-gray-600">{booking.vehicle.licensePlate}</p>
                        </div>
                      </div>

                      {/* Station Info */}
                      <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-2xl">
                        <div className="w-12 h-12 bg-gray-200 rounded-xl flex items-center justify-center">
                          <MapPin className="w-6 h-6 text-gray-600" />
                        </div>
                        <div>
                          <p className="text-xs text-gray-500 mb-1">Station</p>
                          <p className="font-semibold text-gray-900">{booking.station.name}</p>
                          <p className="text-sm text-gray-600 truncate max-w-[200px]">{booking.station.address}</p>
                        </div>
                      </div>
                    </div>

                    {/* Payment Summary */}
                    <div className="pt-6 border-t border-gray-100 flex items-center justify-between">
                      <div className="flex items-center gap-6 text-sm text-gray-600">
                        <div className="flex items-center gap-2">
                          <CreditCard className="w-4 h-4" />
                          <span>Deposit: {formatCurrency(booking.downpay)}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Clock className="w-4 h-4" />
                          <span>{booking.vehicle.model.pricePerHour.toLocaleString('vi-VN')} đ/hour</span>
                        </div>
                      </div>

                      {booking.status === 'PENDING' && (
                        <Button
                          size="sm"
                          className="bg-gray-900 hover:bg-gray-800 text-white rounded-xl"
                          onClick={() => toast.info('Payment feature coming soon')}
                        >
                          Pay now
                        </Button>
                      )}
                    </div>
                  </CardContent>
                </Card>
              );
            })}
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
