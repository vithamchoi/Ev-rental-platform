import { useState, useEffect } from 'react';
import { User } from '../App';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Avatar, AvatarFallback } from './ui/avatar';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from './ui/table';
import { toast } from 'sonner';
import {
  LogOut,
  LayoutDashboard,
  MapPin,
  Car,
  Users,
  TrendingUp,
  Lock,
  Unlock,
  DollarSign,
  Clock,
  User as UserIcon,
  History,
} from 'lucide-react';
import ReactECharts from 'echarts-for-react';

interface AdminDashboardProps {
  user: User;
  authToken: string;
  onLogout: () => void;
}

interface Station {
  stationId: number;
  name: string;
  address: string;
  status: string;
  openingHours: string;
}

interface Vehicle {
  vehicleId: number;
  licensePlate: string;
  batteryLevel: number;
  status: string;
  model: {
    modelName: string;
  };
  station: {
    name: string;
  };
}

interface UserData {
  userId: number;
  fullName: string;
  email: string;
  phone: string;
  verificationStatus: string;
  status: string;
  role: {
    roleName: string;
  };
}

export function AdminDashboard({ user, authToken, onLogout }: AdminDashboardProps) {
  const [stations, setStations] = useState<Station[]>([]);
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [users, setUsers] = useState<UserData[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [peakHourData, setPeakHourData] = useState<any>(null);
  const [revenueData, setRevenueData] = useState<any>(null);
  const [showUserMenu, setShowUserMenu] = useState(false);

  useEffect(() => {
    fetchAllData();
    fetchPeakHourStats();
    fetchRevenueStats();
  }, []);

  const fetchAllData = async () => {
    setIsLoading(true);
    try {
      const { mockStations, mockVehicles, mockAllUsers } = await import('../mock-data');
      
      setTimeout(() => {
        setStations(mockStations as any);
        setVehicles(mockVehicles as any);
        setUsers(mockAllUsers as any);
        setIsLoading(false);
      }, 500);
    } catch (error) {
      toast.error('Không thể tải dữ liệu');
      setIsLoading(false);
    }
  };

  const fetchPeakHourStats = async () => {
    try {
      // Real API: GET /api/admin/statistics/peak-hour?fromDate=2025-01-01&toDate=2025-12-31
      const mockData = {
        totalRentals: 450,
        peakHour: 18,
        data: [
          { hour: 6, rentalCount: 12 },
          { hour: 7, rentalCount: 28 },
          { hour: 8, rentalCount: 45 },
          { hour: 9, rentalCount: 35 },
          { hour: 10, rentalCount: 22 },
          { hour: 11, rentalCount: 18 },
          { hour: 12, rentalCount: 32 },
          { hour: 13, rentalCount: 25 },
          { hour: 14, rentalCount: 20 },
          { hour: 15, rentalCount: 28 },
          { hour: 16, rentalCount: 38 },
          { hour: 17, rentalCount: 52 },
          { hour: 18, rentalCount: 68 },
          { hour: 19, rentalCount: 45 },
          { hour: 20, rentalCount: 32 },
          { hour: 21, rentalCount: 20 },
        ],
      };
      setPeakHourData(mockData);
    } catch (error) {
      console.error('Failed to fetch peak hour stats:', error);
    }
  };

  const fetchRevenueStats = async () => {
    try {
      // Real API: GET /api/admin/revenue?from=2025-01-01&to=2025-12-31
      const mockData = [
        { stationName: 'Evolve Station - Quận 1', revenue: [320000, 450000, 380000, 520000, 480000, 600000, 720000] },
        { stationName: 'Evolve Station - Quận 3', revenue: [280000, 380000, 420000, 460000, 500000, 540000, 590000] },
        { stationName: 'Evolve Station - Quận 7', revenue: [150000, 200000, 250000, 300000, 350000, 400000, 450000] },
        { stationName: 'Evolve Station - Thủ Đức', revenue: [200000, 280000, 320000, 380000, 420000, 480000, 520000] },
      ];
      setRevenueData(mockData);
    } catch (error) {
      console.error('Failed to fetch revenue stats:', error);
    }
  };

  const handleToggleUserStatus = async (userId: number, currentStatus: string) => {
    const newStatus = currentStatus === 'ACTIVE' ? 'INACTIVE' : 'ACTIVE';
    
    try {
      // Real API: PATCH /api/admin/users/{userId}/status?status={newStatus}
      setTimeout(() => {
        toast.success(`Đã ${newStatus === 'ACTIVE' ? 'mở khóa' : 'khóa'} tài khoản`);
        
        setUsers(prevUsers =>
          prevUsers.map(u =>
            u.userId === userId ? { ...u, status: newStatus } : u
          )
        );
      }, 500);
    } catch (error: any) {
      toast.error(error.message);
    }
  };

  const getStatusBadge = (status: string, type: 'user' | 'vehicle' | 'station') => {
    if (type === 'user') {
      const colors = {
        ACTIVE: 'bg-green-100 text-green-800',
        INACTIVE: 'bg-gray-100 text-gray-800',
        BANNED: 'bg-red-100 text-red-800',
      };
      return <Badge className={colors[status as keyof typeof colors] || 'bg-gray-100 text-gray-800'}>{status}</Badge>;
    }
    
    if (type === 'vehicle') {
      const colors = {
        AVAILABLE: 'bg-green-100 text-green-800',
        RENTED: 'bg-blue-100 text-blue-800',
        UNAVAILABLE: 'bg-gray-100 text-gray-800',
      };
      return <Badge className={colors[status as keyof typeof colors] || 'bg-gray-100 text-gray-800'}>{status}</Badge>;
    }

    return <Badge>{status}</Badge>;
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
              <div className="hidden md:flex items-center gap-8 text-sm">
                <span className="text-green-500 font-medium">Admin Dashboard</span>
              </div>
            </div>
            <div className="relative">
              <button
                onClick={() => setShowUserMenu(!showUserMenu)}
                className="flex items-center gap-3 hover:opacity-80 transition-opacity"
              >
                <div className="hidden sm:block text-right">
                  <p className="text-sm font-medium text-gray-900">{user.fullName}</p>
                  <Badge variant="outline" className="text-xs bg-purple-100 text-purple-800 border-purple-300 mt-1">
                    {user.role.roleName}
                  </Badge>
                </div>
                <Avatar className="w-10 h-10 border-2 border-gray-200">
                  <AvatarFallback className="bg-gray-100 text-gray-900 font-bold">
                    {user.fullName.charAt(0).toUpperCase()}
                  </AvatarFallback>
                </Avatar>
              </button>

              {showUserMenu && (
                <div className="absolute right-0 mt-3 w-72 bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200">
                  <div className="px-6 py-5 bg-gradient-to-br from-gray-50 to-white border-b border-gray-100">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-12 h-12 rounded-full bg-gray-900 flex items-center justify-center text-white font-bold text-lg">
                        {user.fullName.charAt(0).toUpperCase()}
                      </div>
                      <div className="flex-1">
                        <p className="font-bold text-gray-900">{user.fullName}</p>
                        <p className="text-sm text-gray-500 truncate">{user.email}</p>
                      </div>
                    </div>
                    <Badge variant="outline" className="text-xs bg-purple-100 text-purple-800 border-purple-300">
                      {user.role.roleName}
                    </Badge>
                  </div>
                  
                  <div className="border-t border-gray-100 p-2">
                    <button
                      onClick={() => {
                        setShowUserMenu(false);
                        onLogout();
                      }}
                      className="w-full px-6 py-3 text-left hover:bg-red-50 flex items-center gap-3 text-red-600 transition-colors rounded-xl group"
                    >
                      <div className="w-9 h-9 bg-red-100 rounded-xl flex items-center justify-center group-hover:bg-red-600 transition-colors">
                        <LogOut className="w-4 h-4 text-red-600 group-hover:text-white transition-colors" />
                      </div>
                      <span className="text-sm font-medium">Logout</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-8 py-20">
        {/* Hero */}
        <div className="relative mb-16">
          <div className="absolute -left-4 -top-12 text-[200px] font-bold text-gray-100 leading-none select-none pointer-events-none">
            05
          </div>

          <div className="relative">
            <div className="mb-6">
              <span className="text-sm text-gray-400 tracking-wider uppercase">Management</span>
            </div>
            <h1 className="text-8xl font-bold mb-6 tracking-tight text-gray-900">
              Dashboard<span className="text-green-500">.</span>
            </h1>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
          <Card className="border border-gray-200 rounded-3xl hover:border-gray-900 transition-colors">
            <CardContent className="p-8 text-center">
              <div className="w-12 h-12 bg-green-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <MapPin className="w-6 h-6 text-green-600" />
              </div>
              <div className="text-5xl font-bold text-gray-900 mb-2">{stations.length}</div>
              <p className="text-sm text-gray-500">Trạm hoạt động</p>
            </CardContent>
          </Card>

          <Card className="border border-gray-200 rounded-3xl hover:border-gray-900 transition-colors">
            <CardContent className="p-8 text-center">
              <div className="w-12 h-12 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Car className="w-6 h-6 text-blue-600" />
              </div>
              <div className="text-5xl font-bold text-gray-900 mb-2">{vehicles.length}</div>
              <p className="text-sm text-gray-500">Tổng số xe</p>
            </CardContent>
          </Card>

          <Card className="border border-gray-200 rounded-3xl hover:border-gray-900 transition-colors">
            <CardContent className="p-8 text-center">
              <div className="w-12 h-12 bg-purple-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Users className="w-6 h-6 text-purple-600" />
              </div>
              <div className="text-5xl font-bold text-gray-900 mb-2">{users.length}</div>
              <p className="text-sm text-gray-500">Người dùng</p>
            </CardContent>
          </Card>

          <Card className="border border-gray-200 rounded-3xl hover:border-gray-900 transition-colors">
            <CardContent className="p-8 text-center">
              <div className="w-12 h-12 bg-orange-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="w-6 h-6 text-orange-600" />
              </div>
              <div className="text-5xl font-bold text-green-600 mb-2">
                {vehicles.filter(v => v.status === 'RENTED').length}
              </div>
              <p className="text-sm text-gray-500">Đang thuê</p>
            </CardContent>
          </Card>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="overview" className="space-y-8">
          <TabsList className="bg-gray-100 p-1 rounded-2xl inline-flex gap-1">
            <TabsTrigger value="overview" className="rounded-xl data-[state=active]:bg-white data-[state=active]:shadow-sm px-6">
              <LayoutDashboard className="w-4 h-4 mr-2" />
              Tổng quan
            </TabsTrigger>
            <TabsTrigger value="revenue" className="rounded-xl data-[state=active]:bg-white data-[state=active]:shadow-sm px-6">
              <DollarSign className="w-4 h-4 mr-2" />
              Doanh thu
            </TabsTrigger>
            <TabsTrigger value="stations" className="rounded-xl data-[state=active]:bg-white data-[state=active]:shadow-sm px-6">
              <MapPin className="w-4 h-4 mr-2" />
              Trạm
            </TabsTrigger>
            <TabsTrigger value="vehicles" className="rounded-xl data-[state=active]:bg-white data-[state=active]:shadow-sm px-6">
              <Car className="w-4 h-4 mr-2" />
              Xe
            </TabsTrigger>
            <TabsTrigger value="users" className="rounded-xl data-[state=active]:bg-white data-[state=active]:shadow-sm px-6">
              <Users className="w-4 h-4 mr-2" />
              Người dùng
            </TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="border border-gray-200 rounded-3xl">
                <CardHeader>
                  <CardTitle>Thống kê xe theo trạm</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {stations.slice(0, 5).map((station) => {
                      const stationVehicles = vehicles.filter(
                        v => v.station.name === station.name
                      );
                      return (
                        <div key={station.stationId} className="flex justify-between items-center py-2 border-b border-gray-100 last:border-0">
                          <span className="text-sm text-gray-900">{station.name}</span>
                          <Badge variant="outline" className="bg-green-100 text-green-800 border-0">{stationVehicles.length} xe</Badge>
                        </div>
                      );
                    })}
                  </div>
                </CardContent>
              </Card>

              <Card className="border border-gray-200 rounded-3xl">
                <CardHeader>
                  <CardTitle>Trạng thái xe</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center py-2 border-b border-gray-100">
                      <span className="text-sm text-gray-900">Sẵn sàng</span>
                      <Badge className="bg-green-100 text-green-800 border-0">
                        {vehicles.filter(v => v.status === 'AVAILABLE').length}
                      </Badge>
                    </div>
                    <div className="flex justify-between items-center py-2 border-b border-gray-100">
                      <span className="text-sm text-gray-900">Đang thuê</span>
                      <Badge className="bg-blue-100 text-blue-800 border-0">
                        {vehicles.filter(v => v.status === 'RENTED').length}
                      </Badge>
                    </div>
                    <div className="flex justify-between items-center py-2">
                      <span className="text-sm text-gray-900">Không khả dụng</span>
                      <Badge className="bg-gray-100 text-gray-800 border-0">
                        {vehicles.filter(v => v.status === 'UNAVAILABLE').length}
                      </Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Revenue Tab with Charts */}
          <TabsContent value="revenue">
            <div className="space-y-6">
              {/* Peak Hour Pie Chart */}
              <Card className="border border-gray-200 rounded-3xl">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Clock className="w-5 h-5 text-green-600" />
                    Phân bổ thuê xe theo giờ cao điểm
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {peakHourData && (
                    <ReactECharts
                      option={{
                        title: {
                          text: `Tổng số lượt thuê: ${peakHourData.totalRentals}`,
                          left: 'center',
                          textStyle: { fontSize: 14, fontWeight: 'normal' },
                        },
                        tooltip: {
                          trigger: 'item',
                          formatter: '{b}: {c} lượt ({d}%)',
                        },
                        legend: {
                          orient: 'vertical',
                          right: 10,
                          top: 'center',
                        },
                        series: [
                          {
                            name: 'Lượt thuê',
                            type: 'pie',
                            radius: '70%',
                            data: peakHourData.data.map((item: any) => ({
                              value: item.rentalCount,
                              name: `${item.hour}:00 - ${item.hour + 1}:00`,
                            })),
                            emphasis: {
                              itemStyle: {
                                shadowBlur: 10,
                                shadowOffsetX: 0,
                                shadowColor: 'rgba(0, 0, 0, 0.5)',
                              },
                            },
                            label: {
                              formatter: '{b}\n{c} lượt',
                            },
                          },
                        ],
                        color: ['#22c55e', '#3b82f6', '#eab308', '#ef4444', '#8b5cf6', '#f59e0b', '#06b6d4', '#ec4899', '#14b8a6', '#f97316'],
                      }}
                      style={{ height: '500px' }}
                    />
                  )}
                </CardContent>
              </Card>

              {/* Revenue Line Chart */}
              <Card className="border border-gray-200 rounded-3xl">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <DollarSign className="w-5 h-5 text-green-600" />
                    Doanh thu theo trạm (7 ngày gần nhất)
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {revenueData && (
                    <ReactECharts
                      option={{
                        tooltip: {
                          trigger: 'axis',
                          formatter: (params: any) => {
                            let result = `<b>Ngày ${params[0].name}</b><br/>`;
                            params.forEach((item: any) => {
                              result += `${item.marker} ${item.seriesName}: ${item.value.toLocaleString()} VNĐ<br/>`;
                            });
                            return result;
                          },
                        },
                        legend: {
                          data: revenueData.map((item: any) => item.stationName),
                          top: 0,
                        },
                        grid: {
                          left: '3%',
                          right: '4%',
                          bottom: '3%',
                          containLabel: true,
                        },
                        xAxis: {
                          type: 'category',
                          boundaryGap: false,
                          data: ['Ngày 1', 'Ngày 2', 'Ngày 3', 'Ngày 4', 'Ngày 5', 'Ngày 6', 'Ngày 7'],
                        },
                        yAxis: {
                          type: 'value',
                          name: 'Doanh thu (VNĐ)',
                          axisLabel: {
                            formatter: (value: number) => `${value.toLocaleString()}`,
                          },
                        },
                        series: revenueData.map((station: any) => ({
                          name: station.stationName,
                          type: 'line',
                          smooth: true,
                          data: station.revenue,
                          emphasis: {
                            focus: 'series',
                          },
                        })),
                        color: ['#22c55e', '#3b82f6', '#eab308', '#ef4444'],
                      }}
                      style={{ height: '400px' }}
                    />
                  )}
                </CardContent>
              </Card>

              {/* Revenue Summary Table */}
              <Card className="border border-gray-200 rounded-3xl">
                <CardHeader>
                  <CardTitle>Tổng hợp doanh thu</CardTitle>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Trạm</TableHead>
                        <TableHead className="text-right">Doanh thu trung bình</TableHead>
                        <TableHead className="text-right">Tổng doanh thu</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {revenueData?.map((station: any, index: number) => {
                        const total = station.revenue.reduce((a: number, b: number) => a + b, 0);
                        const avg = total / station.revenue.length;
                        return (
                          <TableRow key={index}>
                            <TableCell className="font-semibold">{station.stationName}</TableCell>
                            <TableCell className="text-right">{avg.toLocaleString()} VNĐ</TableCell>
                            <TableCell className="text-right font-bold text-green-600">
                              {total.toLocaleString()} VNĐ
                            </TableCell>
                          </TableRow>
                        );
                      })}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Stations Tab */}
          <TabsContent value="stations">
            <Card className="border border-gray-200 rounded-3xl">
              <CardHeader>
                <CardTitle>Danh sách trạm</CardTitle>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Tên trạm</TableHead>
                      <TableHead>Địa chỉ</TableHead>
                      <TableHead>Giờ mở cửa</TableHead>
                      <TableHead>Trạng thái</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {stations.map((station) => (
                      <TableRow key={station.stationId}>
                        <TableCell className="font-semibold">{station.name}</TableCell>
                        <TableCell className="text-sm text-gray-600">{station.address}</TableCell>
                        <TableCell className="text-sm">{station.openingHours || 'N/A'}</TableCell>
                        <TableCell>{getStatusBadge(station.status, 'station')}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Vehicles Tab */}
          <TabsContent value="vehicles">
            <Card className="border border-gray-200 rounded-3xl">
              <CardHeader>
                <CardTitle>Danh sách xe</CardTitle>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Biển số</TableHead>
                      <TableHead>Model</TableHead>
                      <TableHead>Trạm</TableHead>
                      <TableHead>Pin</TableHead>
                      <TableHead>Trạng thái</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {vehicles.map((vehicle) => (
                      <TableRow key={vehicle.vehicleId}>
                        <TableCell className="font-semibold font-mono">{vehicle.licensePlate}</TableCell>
                        <TableCell>{vehicle.model.modelName}</TableCell>
                        <TableCell className="text-sm text-gray-600">{vehicle.station.name}</TableCell>
                        <TableCell>
                          <Badge variant="outline">{vehicle.batteryLevel}%</Badge>
                        </TableCell>
                        <TableCell>{getStatusBadge(vehicle.status, 'vehicle')}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Users Tab */}
          <TabsContent value="users">
            <Card className="border border-gray-200 rounded-3xl">
              <CardHeader>
                <CardTitle>Danh sách người dùng</CardTitle>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Họ tên</TableHead>
                      <TableHead>Email</TableHead>
                      <TableHead>Số điện thoại</TableHead>
                      <TableHead>Vai trò</TableHead>
                      <TableHead>Xác minh</TableHead>
                      <TableHead>Trạng thái</TableHead>
                      <TableHead>Hành động</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {users.map((userData) => (
                      <TableRow key={userData.userId}>
                        <TableCell className="font-semibold">{userData.fullName}</TableCell>
                        <TableCell className="text-sm text-gray-600">{userData.email}</TableCell>
                        <TableCell className="text-sm">{userData.phone}</TableCell>
                        <TableCell>
                          <Badge variant="outline">{userData.role.roleName}</Badge>
                        </TableCell>
                        <TableCell>
                          <Badge
                            className={
                              userData.verificationStatus === 'APPROVED'
                                ? 'bg-green-100 text-green-800 border-0'
                                : userData.verificationStatus === 'PENDING'
                                ? 'bg-yellow-100 text-yellow-800 border-0'
                                : 'bg-red-100 text-red-800 border-0'
                            }
                          >
                            {userData.verificationStatus}
                          </Badge>
                        </TableCell>
                        <TableCell>{getStatusBadge(userData.status, 'user')}</TableCell>
                        <TableCell>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleToggleUserStatus(userData.userId, userData.status)}
                            className="border-gray-200 hover:border-gray-900 rounded-xl"
                          >
                            {userData.status === 'ACTIVE' ? (
                              <>
                                <Lock className="w-3 h-3 mr-1" />
                                Khóa
                              </>
                            ) : (
                              <>
                                <Unlock className="w-3 h-3 mr-1" />
                                Mở
                              </>
                            )}
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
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
