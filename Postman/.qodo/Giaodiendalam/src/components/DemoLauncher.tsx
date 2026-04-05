import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import {
  Zap,
  User,
  UserCog,
  Shield,
  Car,
  CreditCard,
  Lock,
  FileText,
  MapPin,
  ArrowRight,
} from 'lucide-react';
import { Page, User as UserType } from '../App';
import { mockUsers } from '../mock-data';

interface DemoLauncherProps {
  onLaunchDemo: (page: Page, user: UserType, token: string) => void;
}

export function DemoLauncher({ onLaunchDemo }: DemoLauncherProps) {
  const demoScenarios = [
    {
      title: 'Login',
      description: 'Authentication screen',
      icon: <Lock className="w-5 h-5" />,
      page: 'login' as Page,
      user: null,
      badge: 'Auth',
    },
    {
      title: 'Home',
      description: 'Station dashboard',
      icon: <MapPin className="w-5 h-5" />,
      page: 'home' as Page,
      user: mockUsers.customer,
      badge: 'Customer',
    },
    {
      title: 'Vehicles',
      description: 'Browse available vehicles',
      icon: <Car className="w-5 h-5" />,
      page: 'vehicles' as Page,
      user: mockUsers.customer,
      badge: 'Customer',
    },
    {
      title: 'Vehicle Detail',
      description: 'Detailed view & booking',
      icon: <FileText className="w-5 h-5" />,
      page: 'vehicle-detail' as Page,
      user: mockUsers.customer,
      badge: 'Customer',
    },
    {
      title: 'Profile',
      description: 'User profile management',
      icon: <User className="w-5 h-5" />,
      page: 'profile' as Page,
      user: mockUsers.customer,
      badge: 'Customer',
    },
    {
      title: 'Booking History',
      description: 'Past and current bookings',
      icon: <FileText className="w-5 h-5" />,
      page: 'history' as Page,
      user: mockUsers.customer,
      badge: 'Customer',
    },
    {
      title: 'Payment',
      description: 'Deposit payment with QR',
      icon: <CreditCard className="w-5 h-5" />,
      page: 'payment' as Page,
      user: mockUsers.customer,
      badge: 'Customer',
    },
    {
      title: 'Modern Payment',
      description: 'New minimalist design',
      icon: <CreditCard className="w-5 h-5" />,
      page: 'payment-demo' as Page,
      user: null,
      badge: 'NEW',
    },
    {
      title: 'Forgot Password',
      description: 'Password recovery flow',
      icon: <Lock className="w-5 h-5" />,
      page: 'forgot-password' as Page,
      user: null,
      badge: 'Auth',
    },
    {
      title: 'Staff Dashboard',
      description: 'Station staff interface',
      icon: <UserCog className="w-5 h-5" />,
      page: 'staff-dashboard' as Page,
      user: mockUsers.staff,
      badge: 'Staff',
    },
    {
      title: 'Admin Panel',
      description: 'System administration',
      icon: <Shield className="w-5 h-5" />,
      page: 'admin-dashboard' as Page,
      user: mockUsers.admin,
      badge: 'Admin',
    },
  ];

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
                <button className="text-green-500 font-medium">Home</button>
                <button className="text-gray-500 hover:text-gray-900 transition-colors">Screens</button>
                <button className="text-gray-500 hover:text-gray-900 transition-colors">Features</button>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="hidden md:flex items-center gap-6 text-sm text-gray-500">
                <span>11 screens</span>
                <span className="w-1 h-1 rounded-full bg-gray-300"></span>
                <span>Demo mode</span>
              </div>
              <button className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition-colors">
                <User className="w-5 h-5 text-gray-600" />
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-8 py-20">
        <div className="relative">
          {/* Background Number */}
          <div className="absolute -left-4 -top-12 text-[200px] font-bold text-gray-100 leading-none select-none pointer-events-none">
            01
          </div>

          <div className="relative">
            <div className="mb-6">
              <span className="text-sm text-gray-400 tracking-wider uppercase">Welcome</span>
            </div>
            <h1 className="text-8xl font-bold mb-6 tracking-tight text-gray-900">
              Design<span className="text-green-500">.</span>
            </h1>
            <p className="text-xl text-gray-500 max-w-xl mb-8">
              Electric vehicle rental system with modern interface
            </p>
            <button className="flex items-center gap-2 text-gray-900 group">
              <span className="text-sm">Explore screens</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-8 mt-20 mb-20">
          <div className="border-l-2 border-gray-900 pl-6">
            <p className="text-4xl font-bold text-gray-900 mb-2">9</p>
            <p className="text-sm text-gray-500 uppercase tracking-wider">Customer</p>
          </div>
          <div className="border-l-2 border-gray-300 pl-6">
            <p className="text-4xl font-bold text-gray-900 mb-2">1</p>
            <p className="text-sm text-gray-500 uppercase tracking-wider">Staff</p>
          </div>
          <div className="border-l-2 border-gray-300 pl-6">
            <p className="text-4xl font-bold text-gray-900 mb-2">1</p>
            <p className="text-sm text-gray-500 uppercase tracking-wider">Admin</p>
          </div>
        </div>

        {/* Demo Cards Grid */}
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-gray-900 mb-8">All Screens</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {demoScenarios.map((scenario, index) => (
              <Card
                key={index}
                className="group cursor-pointer border border-gray-200 hover:border-gray-900 transition-all duration-300 overflow-hidden hover:shadow-xl"
                onClick={() => {
                  if (scenario.user) {
                    onLaunchDemo(scenario.page, scenario.user, 'demo-token-' + scenario.page);
                  } else {
                    onLaunchDemo(scenario.page, mockUsers.customer, 'demo-token');
                  }
                }}
              >
                <CardContent className="p-8">
                  <div className="flex items-start justify-between mb-6">
                    <div className="w-14 h-14 bg-gray-50 group-hover:bg-gray-900 rounded-2xl flex items-center justify-center transition-all duration-300">
                      <div className="text-gray-900 group-hover:text-white transition-colors">
                        {scenario.icon}
                      </div>
                    </div>
                    <Badge 
                      variant="outline" 
                      className={`text-xs ${
                        scenario.badge === 'NEW' 
                          ? 'bg-green-500 text-white border-green-500' 
                          : 'border-gray-200 text-gray-500'
                      }`}
                    >
                      {scenario.badge}
                    </Badge>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-green-500 transition-colors">
                    {scenario.title}
                  </h3>
                  <p className="text-sm text-gray-500 mb-4">
                    {scenario.description}
                  </p>
                  <div className="flex items-center gap-2 text-gray-400 group-hover:text-gray-900 transition-colors">
                    <span className="text-xs">View demo</span>
                    <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>

      {/* Vertical Navigation - Like Image */}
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
