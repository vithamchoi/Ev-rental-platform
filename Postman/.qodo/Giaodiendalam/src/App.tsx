import { useState } from 'react';
import { DemoLauncher } from './components/DemoLauncher';
import { LoginPage } from './components/LoginPage';
import { RegisterPage } from './components/RegisterPage';
import { ForgotPasswordPage } from './components/ForgotPasswordPage';
import { HomePage } from './components/HomePage';
import { StationsPage } from './components/StationsPage';
import { VehicleListingPage } from './components/VehicleListingPage';
import { VehicleDetailPage } from './components/VehicleDetailPage';
import { ProfilePage } from './components/ProfilePage';
import { BookingHistoryPage } from './components/BookingHistoryPage';
import { PaymentPage } from './components/PaymentPage';
import { StaffDashboard } from './components/StaffDashboard';
import { AdminDashboard } from './components/AdminDashboard';
import PaymentViewDemo from './components/PaymentViewDemo';
import { Toaster } from './components/ui/sonner';
import { Button } from './components/ui/button';
import { Home } from 'lucide-react';

export type Page = 
  | 'demo-launcher'
  | 'login' 
  | 'register' 
  | 'forgot-password'
  | 'home'
  | 'stations'
  | 'vehicles' 
  | 'vehicle-detail' 
  | 'profile' 
  | 'history' 
  | 'payment'
  | 'staff-dashboard'
  | 'admin-dashboard'
  | 'payment-demo';

export interface User {
  userId: number;
  fullName: string;
  email: string;
  phone: string;
  verificationStatus: 'PENDING' | 'APPROVED' | 'REJECTED';
  role: {
    roleName: string;
  };
}

export interface AppState {
  currentPage: Page;
  authToken: string | null;
  user: User | null;
  selectedVehicleId: number | null;
  selectedStationId: number | null;
  selectedBookingId: number | null;
}

function App() {
  const [appState, setAppState] = useState<AppState>({
    currentPage: 'demo-launcher',
    authToken: null,
    user: null,
    selectedVehicleId: null,
    selectedStationId: null,
    selectedBookingId: null,
  });

  const navigateTo = (page: Page, vehicleId?: number, stationId?: number, bookingId?: number) => {
    setAppState(prev => ({
      ...prev,
      currentPage: page,
      selectedVehicleId: vehicleId ?? prev.selectedVehicleId,
      selectedStationId: stationId ?? prev.selectedStationId,
      selectedBookingId: bookingId ?? prev.selectedBookingId,
    }));
  };

  const setAuth = (token: string, user: User) => {
    // Route based on user role
    let targetPage: Page = 'home';
    if (user.role.roleName === 'STAFF') {
      targetPage = 'staff-dashboard';
    } else if (user.role.roleName === 'ADMIN') {
      targetPage = 'admin-dashboard';
    }
    
    setAppState(prev => ({
      ...prev,
      authToken: token,
      user,
      currentPage: targetPage,
    }));
  };

  const launchDemo = (page: Page, user: User, token: string) => {
    setAppState({
      currentPage: page,
      authToken: token,
      user,
      selectedVehicleId: page === 'vehicle-detail' ? 1 : null,
      selectedStationId: page === 'vehicles' ? 1 : null,
      selectedBookingId: page === 'payment' ? 1 : null,
    });
  };

  const backToLauncher = () => {
    setAppState({
      currentPage: 'demo-launcher',
      authToken: null,
      user: null,
      selectedVehicleId: null,
      selectedStationId: null,
      selectedBookingId: null,
    });
  };

  const logout = () => {
    setAppState({
      currentPage: 'login',
      authToken: null,
      user: null,
      selectedVehicleId: null,
      selectedStationId: null,
      selectedBookingId: null,
    });
  };

  const renderPage = () => {
    switch (appState.currentPage) {
      case 'demo-launcher':
        return <DemoLauncher onLaunchDemo={launchDemo} />;
      case 'login':
        return <LoginPage onNavigate={navigateTo} onLogin={setAuth} />;
      case 'register':
        return <RegisterPage onNavigate={navigateTo} />;
      case 'forgot-password':
        return <ForgotPasswordPage onNavigate={navigateTo} />;
      case 'home':
        return <HomePage user={appState.user!} onNavigate={navigateTo} onLogout={logout} />;
      case 'stations':
        return <StationsPage user={appState.user!} onNavigate={navigateTo} onLogout={logout} />;
      case 'vehicles':
        return (
          <VehicleListingPage
            stationId={appState.selectedStationId}
            onNavigate={navigateTo}
            onBack={() => navigateTo('stations')}
          />
        );
      case 'vehicle-detail':
        return (
          <VehicleDetailPage
            vehicleId={appState.selectedVehicleId!}
            authToken={appState.authToken!}
            user={appState.user!}
            onNavigate={navigateTo}
            onBack={() => navigateTo('vehicles')}
          />
        );
      case 'profile':
        return (
          <ProfilePage
            user={appState.user!}
            authToken={appState.authToken!}
            onNavigate={navigateTo}
            onUserUpdate={(updatedUser) => setAppState(prev => ({ ...prev, user: updatedUser }))}
          />
        );
      case 'history':
        return (
          <BookingHistoryPage
            authToken={appState.authToken!}
            onNavigate={navigateTo}
            onBack={() => navigateTo('home')}
          />
        );
      case 'payment':
        return (
          <PaymentPage
            bookingId={appState.selectedBookingId!}
            authToken={appState.authToken!}
            onNavigate={navigateTo}
            onBack={() => navigateTo('history')}
          />
        );
      case 'staff-dashboard':
        return (
          <StaffDashboard
            user={appState.user!}
            authToken={appState.authToken!}
            onLogout={logout}
          />
        );
      case 'admin-dashboard':
        return (
          <AdminDashboard
            user={appState.user!}
            authToken={appState.authToken!}
            onLogout={logout}
          />
        );
      case 'payment-demo':
        return <PaymentViewDemo />;
      default:
        return <DemoLauncher onLaunchDemo={launchDemo} />;
    }
  };

  return (
    <>
      {/* Back to Launcher Button (only show when not on demo-launcher) */}
      {appState.currentPage !== 'demo-launcher' && (
        <Button
          onClick={backToLauncher}
          className="fixed bottom-6 right-6 z-50 bg-black hover:bg-gray-800 text-white shadow-2xl"
          size="lg"
        >
          <Home className="w-5 h-5 mr-2" />
          Launcher
        </Button>
      )}
      
      {renderPage()}
      <Toaster position="top-center" />
    </>
  );
}

export default App;
