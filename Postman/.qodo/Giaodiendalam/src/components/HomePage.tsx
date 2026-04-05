import { Page, User } from '../App';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { Avatar, AvatarFallback } from './ui/avatar';
import {
  ArrowRight,
  Zap,
  Shield,
  Clock,
  MapPin,
  Star,
  CheckCircle,
  User as UserIcon,
  History,
  LogOut,
  AlertCircle,
  XCircle,
} from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { useState } from 'react';

interface HomePageProps {
  user: User;
  onNavigate: (page: Page) => void;
  onLogout: () => void;
}

export function HomePage({ user, onNavigate, onLogout }: HomePageProps) {
  const [showUserMenu, setShowUserMenu] = useState(false);

  const getVerificationBadge = () => {
    switch (user.verificationStatus) {
      case 'APPROVED':
        return (
          <Badge className="bg-green-100 text-green-800 hover:bg-green-100 border-0">
            <CheckCircle className="w-3 h-3 mr-1" />
            Verified
          </Badge>
        );
      case 'PENDING':
        return (
          <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-100 border-0">
            <AlertCircle className="w-3 h-3 mr-1" />
            Pending
          </Badge>
        );
      case 'REJECTED':
        return (
          <Badge className="bg-red-100 text-red-800 hover:bg-red-100 border-0">
            <XCircle className="w-3 h-3 mr-1" />
            Rejected
          </Badge>
        );
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="absolute top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-sm border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-8 py-6">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl text-gray-900">
              EV<span className="font-bold">Rental</span><span className="text-green-500">.</span>
            </h1>
            
            <div className="flex items-center gap-6">
              <div className="hidden md:flex items-center gap-8 text-sm">
                <button className="text-gray-900 font-medium hover:text-green-500 transition-colors">Home</button>
                <button onClick={() => onNavigate('stations')} className="text-gray-500 hover:text-gray-900 transition-colors">Stations</button>
                <button onClick={() => onNavigate('history')} className="text-gray-500 hover:text-gray-900 transition-colors">History</button>
              </div>

              <div className="relative">
                <button
                  onClick={() => setShowUserMenu(!showUserMenu)}
                  className="flex items-center gap-3 hover:opacity-80 transition-opacity"
                >
                  <div className="hidden sm:block text-right">
                    <p className="text-sm font-medium text-gray-900">{user.fullName}</p>
                    <div className="flex items-center justify-end gap-2 mt-0.5">
                      {getVerificationBadge()}
                    </div>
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
                      {getVerificationBadge()}
                    </div>
                    
                    <div className="py-2">
                      <button
                        onClick={() => {
                          setShowUserMenu(false);
                          onNavigate('profile');
                        }}
                        className="w-full px-6 py-3 text-left hover:bg-gray-50 flex items-center gap-3 transition-colors group"
                      >
                        <div className="w-9 h-9 bg-gray-100 rounded-xl flex items-center justify-center group-hover:bg-gray-900 transition-colors">
                          <UserIcon className="w-4 h-4 text-gray-600 group-hover:text-white transition-colors" />
                        </div>
                        <span className="text-sm text-gray-900 font-medium">Profile settings</span>
                      </button>
                      <button
                        onClick={() => {
                          setShowUserMenu(false);
                          onNavigate('history');
                        }}
                        className="w-full px-6 py-3 text-left hover:bg-gray-50 flex items-center gap-3 transition-colors group"
                      >
                        <div className="w-9 h-9 bg-gray-100 rounded-xl flex items-center justify-center group-hover:bg-gray-900 transition-colors">
                          <History className="w-4 h-4 text-gray-600 group-hover:text-white transition-colors" />
                        </div>
                        <span className="text-sm text-gray-900 font-medium">Booking history</span>
                      </button>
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
        </div>
      </nav>

      {/* Hero Section */}
      <div className="relative min-h-screen flex items-center">
        {/* Background Image */}
        <div className="absolute inset-0">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1651688730796-151972ba8f87?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZXNsYSUyMGVsZWN0cmljJTIwdmVoaWNsZXxlbnwxfHx8fDE3NjI1MjA0NzN8MA&ixlib=rb-4.1.0&q=80&w=1080"
            alt="Electric Vehicle"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/40" />
        </div>

        {/* Content */}
        <div className="relative max-w-7xl mx-auto px-8 py-32">
          <div className="max-w-3xl">
            {/* Background Number */}
            <div className="absolute -left-8 -top-16 text-[280px] font-bold text-white/5 leading-none select-none pointer-events-none">
              01
            </div>

            <div className="relative space-y-8">
              <div>
                <span className="text-sm text-green-400 tracking-wider uppercase font-medium">
                  Electric Vehicle Rental
                </span>
              </div>

              <h1 className="text-8xl md:text-9xl font-bold tracking-tight text-white leading-none">
                Drive<br />
                Electric<span className="text-green-500">.</span>
              </h1>

              <p className="text-2xl text-gray-300 leading-relaxed max-w-2xl">
                Experience the future of transportation with our premium electric vehicle rental service. 
                Clean, sustainable, and effortless.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-8">
                <Button
                  onClick={() => onNavigate('stations')}
                  className="h-16 px-10 bg-green-600 hover:bg-green-700 text-white rounded-2xl text-lg shadow-2xl shadow-green-600/20 transition-all"
                >
                  <span>Explore stations</span>
                  <ArrowRight className="w-5 h-5 ml-3" />
                </Button>
                
                <Button
                  onClick={() => onNavigate('profile')}
                  variant="outline"
                  className="h-16 px-10 bg-white/10 hover:bg-white/20 text-white border-white/20 rounded-2xl text-lg backdrop-blur-sm"
                >
                  My account
                </Button>
              </div>

              {/* Quick Stats */}
              <div className="grid grid-cols-3 gap-8 pt-16 max-w-2xl">
                {[
                  { value: '50+', label: 'Vehicles' },
                  { value: '10+', label: 'Stations' },
                  { value: '24/7', label: 'Support' },
                ].map((stat, idx) => (
                  <div key={idx} className="text-center">
                    <div className="text-5xl font-bold text-white mb-2">{stat.value}</div>
                    <div className="text-sm text-gray-400 uppercase tracking-wider">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-8 h-12 border-2 border-white/30 rounded-full flex items-start justify-center p-2">
            <div className="w-1.5 h-3 bg-white/60 rounded-full" />
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="bg-gradient-to-br from-gray-50 to-white py-32">
        <div className="max-w-7xl mx-auto px-8">
          <div className="text-center mb-20">
            <span className="text-sm text-gray-400 tracking-wider uppercase">Why choose us</span>
            <h2 className="text-6xl font-bold text-gray-900 mt-4 mb-6">
              Features<span className="text-green-500">.</span>
            </h2>
            <p className="text-xl text-gray-500 max-w-2xl mx-auto">
              Everything you need for a seamless electric vehicle rental experience
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: Zap,
                title: 'Instant Booking',
                description: 'Reserve your vehicle in seconds with our streamlined booking process',
                color: 'bg-green-100 text-green-600',
              },
              {
                icon: Shield,
                title: 'Fully Insured',
                description: 'All vehicles covered with comprehensive insurance for your peace of mind',
                color: 'bg-blue-100 text-blue-600',
              },
              {
                icon: Clock,
                title: '24/7 Availability',
                description: 'Pick up and drop off anytime at our automated stations',
                color: 'bg-purple-100 text-purple-600',
              },
              {
                icon: MapPin,
                title: 'Multiple Locations',
                description: 'Convenient stations across the city for easy access',
                color: 'bg-orange-100 text-orange-600',
              },
            ].map((feature, idx) => (
              <Card key={idx} className="border border-gray-200 rounded-3xl hover:border-gray-900 hover:shadow-2xl transition-all group">
                <CardContent className="p-8">
                  <div className={`w-16 h-16 ${feature.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                    <feature.icon className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="relative py-32 overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-gray-800 to-black" />
        <div className="absolute inset-0">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1760538978585-f82dc257ec15?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVjdHJpYyUyMGNhciUyMGNoYXJnaW5nJTIwbW9kZXJufGVufDF8fHx8MTc2MjUyMDQ3MHww&ixlib=rb-4.1.0&q=80&w=1080"
            alt="Charging"
            className="w-full h-full object-cover opacity-20"
          />
        </div>

        <div className="relative max-w-7xl mx-auto px-8 text-center">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-6xl font-bold text-white mb-6">
              Ready to go<br />electric<span className="text-green-500">?</span>
            </h2>
            <p className="text-xl text-gray-300 mb-12 leading-relaxed">
              Join thousands of satisfied customers who have made the switch to electric. 
              Find a station near you and start your journey today.
            </p>

            <Button
              onClick={() => onNavigate('stations')}
              className="h-16 px-12 bg-green-600 hover:bg-green-700 text-white rounded-2xl text-lg shadow-2xl shadow-green-600/30 transition-all"
            >
              <span>Browse stations</span>
              <ArrowRight className="w-5 h-5 ml-3" />
            </Button>

            {/* Trust Indicators */}
            <div className="flex items-center justify-center gap-12 mt-16 text-white/60">
              <div className="flex items-center gap-2">
                <Star className="w-5 h-5 fill-yellow-500 text-yellow-500" />
                <span className="text-sm">4.9/5.0 rating</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-green-500" />
                <span className="text-sm">1000+ rentals</span>
              </div>
              <div className="flex items-center gap-2">
                <Shield className="w-5 h-5 text-blue-500" />
                <span className="text-sm">Fully insured</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-100 py-12">
        <div className="max-w-7xl mx-auto px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h1 className="text-2xl text-gray-900">
                EV<span className="font-bold">Rental</span><span className="text-green-500">.</span>
              </h1>
              <p className="text-sm text-gray-500 mt-2">Drive the future, today.</p>
            </div>

            <div className="flex items-center gap-8 text-sm text-gray-600">
              <button className="hover:text-gray-900 transition-colors">Privacy</button>
              <button className="hover:text-gray-900 transition-colors">Terms</button>
              <button className="hover:text-gray-900 transition-colors">Support</button>
            </div>
          </div>
          
          <div className="mt-8 pt-8 border-t border-gray-100 text-center text-sm text-gray-500">
            © 2024 EVRental. All rights reserved.
          </div>
        </div>
      </footer>

      {/* Vertical Navigation */}
      <div className="fixed left-8 top-1/2 -translate-y-1/2 hidden xl:block z-40">
        <div className="flex flex-col gap-8 text-xs text-white/60 uppercase tracking-wider">
          <button className="rotate-180 hover:text-white transition-colors" style={{ writingMode: 'vertical-lr' }}>
            Instagram
          </button>
          <button className="rotate-180 hover:text-white transition-colors" style={{ writingMode: 'vertical-lr' }}>
            Twitter
          </button>
          <button className="rotate-180 hover:text-white transition-colors" style={{ writingMode: 'vertical-lr' }}>
            Facebook
          </button>
        </div>
      </div>
    </div>
  );
}
