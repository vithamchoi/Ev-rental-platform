import { useState, useEffect } from 'react';
import { Button } from '../ui/button';
import { Card, CardContent } from '../ui/card';
import { Badge } from '../ui/badge';
import { Tabs, TabsList, TabsTrigger } from '../ui/tabs';
import { Input } from '../ui/input';
import { toast } from 'sonner';
import {
  Calendar,
  MapPin,
  Car,
  Search,
  Eye,
  RefreshCw,
  ClipboardList,
} from 'lucide-react';
import { BookingDetailDialog } from './BookingDetailDialog';

interface Booking {
  bookingId: number;
  startDate: string;
  endDate: string;
  downpay: number;
  finalFee: number;
  status: string;
  vehicle: {
    vehicleId: number;
    licensePlate: string;
    model: {
      modelName: string;
      pricePerHour: number;
    };
  };
  station: {
    stationId: number;
    name: string;
    address: string;
  };
  renter?: {
    fullName: string;
    email: string;
    phone: string;
  };
}

const STATUS_CONFIG: Record<string, { label: string; color: string; bgColor: string }> = {
  ALL: { label: 'Tất cả', color: 'text-gray-700', bgColor: 'bg-gray-100' },
  PENDING: { label: 'Chờ xác nhận', color: 'text-yellow-700', bgColor: 'bg-yellow-100' },
  CONFIRMED: { label: 'Đã xác nhận', color: 'text-blue-700', bgColor: 'bg-blue-100' },
  RENTING: { label: 'Đang thuê', color: 'text-green-700', bgColor: 'bg-green-100' },
  COMPLETED: { label: 'Hoàn thành', color: 'text-gray-700', bgColor: 'bg-gray-100' },
  CANCELLED: { label: 'Đã hủy', color: 'text-red-700', bgColor: 'bg-red-100' },
};

export function BookingManagement() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [filteredBookings, setFilteredBookings] = useState<Booking[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedStatus, setSelectedStatus] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null);
  const [showDetailDialog, setShowDetailDialog] = useState(false);

  useEffect(() => {
    fetchBookings();
  }, []);

  useEffect(() => {
    filterBookings();
  }, [bookings, selectedStatus, searchQuery]);

  const fetchBookings = async () => {
    try {
      setIsLoading(true);
      // Use mock data for demo with more bookings
      const { mockBookings } = await import('../../mock-data');
      const { mockUsers } = await import('../../mock-data');
      
      // Add renter info to bookings
      const bookingsWithRenter = mockBookings.map(booking => ({
        ...booking,
        renter: {
          fullName: mockUsers.customer.fullName,
          email: mockUsers.customer.email,
          phone: mockUsers.customer.phone,
        },
      }));

      // Add more demo bookings for better demo
      const additionalBookings = [
        {
          bookingId: 4,
          startDate: '2025-11-01T08:00:00',
          endDate: '2025-11-01T12:00:00',
          downpay: 50000,
          finalFee: 200000,
          status: 'RENTING',
          vehicle: {
            vehicleId: 3,
            licensePlate: '51C-11111',
            model: { modelName: 'VinFast VF 9', pricePerHour: 120000 },
          },
          station: {
            stationId: 1,
            name: 'Trạm Quận 1 - Nguyễn Huệ',
            address: '123 Nguyễn Huệ, Quận 1, TP.HCM',
          },
          renter: {
            fullName: 'Trần Văn Bình',
            email: 'binh.tran@email.com',
            phone: '0923456789',
          },
        },
        {
          bookingId: 5,
          startDate: '2025-10-28T09:00:00',
          endDate: '2025-10-28T15:00:00',
          downpay: 80000,
          finalFee: 480000,
          status: 'CANCELLED',
          vehicle: {
            vehicleId: 2,
            licensePlate: '51B-67890',
            model: { modelName: 'VinFast VF 8', pricePerHour: 80000 },
          },
          station: {
            stationId: 2,
            name: 'Trạm Quận 3 - Võ Văn Tần',
            address: '456 Võ Văn Tần, Quận 3, TP.HCM',
          },
          renter: {
            fullName: 'Nguyễn Thị Cúc',
            email: 'cuc.nguyen@email.com',
            phone: '0934567890',
          },
        },
      ];

      setTimeout(() => {
        setBookings([...bookingsWithRenter, ...additionalBookings] as any);
        setIsLoading(false);
      }, 500);
    } catch (error) {
      toast.error('Không thể tải danh sách booking');
      setIsLoading(false);
    }
  };

  const filterBookings = () => {
    let filtered = bookings;

    // Filter by status
    if (selectedStatus !== 'ALL') {
      filtered = filtered.filter(b => b.status === selectedStatus);
    }

    // Filter by search query
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(b =>
        b.bookingId.toString().includes(query) ||
        b.vehicle.licensePlate.toLowerCase().includes(query) ||
        b.vehicle.model.modelName.toLowerCase().includes(query) ||
        b.station.name.toLowerCase().includes(query) ||
        b.renter?.fullName.toLowerCase().includes(query)
      );
    }

    // Sort by bookingId descending (newest first)
    filtered.sort((a, b) => b.bookingId - a.bookingId);

    setFilteredBookings(filtered);
  };

  const handleViewDetail = (booking: Booking) => {
    setSelectedBooking(booking);
    setShowDetailDialog(true);
  };

  const handleStatusUpdate = async (bookingId: number, newStatus: string, note?: string) => {
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 800));

      // Update local state
      setBookings(prev =>
        prev.map(b =>
          b.bookingId === bookingId ? { ...b, status: newStatus } : b
        )
      );

      const statusLabel = STATUS_CONFIG[newStatus]?.label || newStatus;
      toast.success(`Đã cập nhật trạng thái booking thành "${statusLabel}"`);
    } catch (error) {
      toast.error('Không thể cập nhật trạng thái booking');
      throw error;
    }
  };

  const getStatusCount = (status: string) => {
    if (status === 'ALL') return bookings.length;
    return bookings.filter(b => b.status === status).length;
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('vi-VN', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND',
    }).format(amount);
  };

  return (
    <div className="space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {['ALL', 'PENDING', 'CONFIRMED', 'RENTING', 'COMPLETED'].map((status) => {
          const config = STATUS_CONFIG[status];
          const count = getStatusCount(status);
          return (
            <Card key={status} className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => setSelectedStatus(status)}>
              <CardContent className="p-4">
                <div className="text-center">
                  <p className="text-sm text-gray-600 mb-1">{config.label}</p>
                  <p className="text-2xl">{count}</p>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Filter Bar */}
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
        <Tabs value={selectedStatus} onValueChange={setSelectedStatus}>
          <TabsList>
            <TabsTrigger value="ALL">Tất cả</TabsTrigger>
            <TabsTrigger value="PENDING">Chờ xác nhận</TabsTrigger>
            <TabsTrigger value="CONFIRMED">Đã xác nhận</TabsTrigger>
            <TabsTrigger value="RENTING">Đang thuê</TabsTrigger>
          </TabsList>
        </Tabs>

        <div className="flex gap-2 w-full md:w-auto">
          <div className="relative flex-1 md:w-80">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <Input
              placeholder="Tìm kiếm booking, xe, khách hàng..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
          <Button variant="outline" size="icon" onClick={fetchBookings}>
            <RefreshCw className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Bookings List */}
      <Card>
        <CardContent className="p-6">
          {isLoading ? (
            <div className="text-center py-12">
              <div className="w-12 h-12 border-4 border-[#FF6B00] border-t-transparent rounded-full animate-spin mx-auto mb-4" />
              <p className="text-gray-600">Đang tải...</p>
            </div>
          ) : filteredBookings.length === 0 ? (
            <div className="text-center py-12">
              <ClipboardList className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600">
                {searchQuery.trim() ? 'Không tìm thấy booking nào' : 'Không có booking nào'}
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredBookings.map((booking) => {
                const statusConfig = STATUS_CONFIG[booking.status] || STATUS_CONFIG.PENDING;
                return (
                  <Card
                    key={booking.bookingId}
                    className="border-2 hover:border-[#FF6B00] transition-colors"
                  >
                    <CardContent className="p-4">
                      <div className="flex flex-col md:flex-row gap-4">
                        {/* Left: Booking Info */}
                        <div className="flex-1 space-y-3">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                              <div className="w-10 h-10 rounded-lg bg-[#FF6B00] flex items-center justify-center text-white">
                                #{booking.bookingId}
                              </div>
                              <div>
                                <h4 className="mb-1">
                                  {booking.renter?.fullName || 'Khách hàng'}
                                </h4>
                                <div className="flex items-center gap-2 text-sm text-gray-600">
                                  <span>{booking.renter?.phone}</span>
                                </div>
                              </div>
                            </div>
                            <Badge className={`${statusConfig.bgColor} ${statusConfig.color} border-0`}>
                              {statusConfig.label}
                            </Badge>
                          </div>

                          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-sm">
                            <div className="flex items-center gap-2">
                              <Car className="w-4 h-4 text-gray-500" />
                              <div>
                                <p className="text-xs text-gray-500">Xe</p>
                                <p>{booking.vehicle.model.modelName}</p>
                                <p className="text-xs text-gray-600">{booking.vehicle.licensePlate}</p>
                              </div>
                            </div>
                            <div className="flex items-center gap-2">
                              <MapPin className="w-4 h-4 text-gray-500" />
                              <div>
                                <p className="text-xs text-gray-500">Trạm</p>
                                <p>{booking.station.name}</p>
                              </div>
                            </div>
                            <div className="flex items-center gap-2">
                              <Calendar className="w-4 h-4 text-gray-500" />
                              <div>
                                <p className="text-xs text-gray-500">Thời gian</p>
                                <p>{formatDate(booking.startDate)}</p>
                              </div>
                            </div>
                          </div>

                          <div className="flex items-center justify-between pt-2 border-t">
                            <div className="text-sm">
                              <span className="text-gray-600">Tổng tiền:</span>{' '}
                              <span className="text-[#FF6B00]">
                                {formatCurrency(booking.finalFee)}
                              </span>
                            </div>
                          </div>
                        </div>

                        {/* Right: Action Button */}
                        <div className="flex items-center">
                          <Button
                            onClick={() => handleViewDetail(booking)}
                            className="gradient-orange"
                          >
                            <Eye className="w-4 h-4 mr-2" />
                            Chi tiết
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Detail Dialog */}
      {selectedBooking && (
        <BookingDetailDialog
          open={showDetailDialog}
          onOpenChange={setShowDetailDialog}
          booking={selectedBooking}
          onStatusUpdate={handleStatusUpdate}
        />
      )}
    </div>
  );
}
