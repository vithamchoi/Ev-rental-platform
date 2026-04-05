import { useState } from 'react';
import { Page } from '../App';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Card, CardContent } from './ui/card';
import { toast } from 'sonner';
import { Mail, Lock, ArrowRight } from 'lucide-react';

// Google SVG Icon Component
const GoogleIcon = () => (
  <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M17.64 9.2c0-.637-.057-1.251-.164-1.84H9v3.481h4.844c-.209 1.125-.843 2.078-1.796 2.717v2.258h2.908c1.702-1.567 2.684-3.874 2.684-6.615z" fill="#4285F4"/>
    <path d="M9.003 18c2.43 0 4.467-.806 5.956-2.184l-2.909-2.258c-.806.54-1.837.86-3.047.86-2.344 0-4.328-1.584-5.036-3.711H.96v2.332C2.44 15.983 5.485 18 9.003 18z" fill="#34A853"/>
    <path d="M3.964 10.71c-.18-.54-.282-1.117-.282-1.71 0-.593.102-1.17.282-1.71V4.958H.957C.347 6.173 0 7.548 0 9c0 1.452.348 2.827.957 4.042l3.007-2.332z" fill="#FBBC05"/>
    <path d="M9.003 3.58c1.321 0 2.508.454 3.44 1.345l2.582-2.58C13.464.891 11.426 0 9.003 0 5.485 0 2.44 2.017.96 4.958L3.967 7.29c.708-2.127 2.692-3.71 5.036-3.71z" fill="#EA4335"/>
  </svg>
);

interface LoginPageProps {
  onNavigate: (page: Page) => void;
  onLogin: (token: string, user: any) => void;
}

export function LoginPage({ onNavigate, onLogin }: LoginPageProps) {
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!identifier || !password) {
      toast.error('Please enter all fields');
      return;
    }

    setIsLoading(true);

    try {
      // Real API call: POST /api/auth/login
      // Body: { identifier: string, password: string }
      const { mockUsers, MOCK_TOKEN } = await import('../mock-data');
      
      setTimeout(() => {
        let user = null;
        
        if (identifier === 'customer@demo.com' || identifier === '0901234567') {
          user = mockUsers.customer;
        } else if (identifier === 'staff@demo.com' || identifier === '0907654321') {
          user = mockUsers.staff;
        } else if (identifier === 'admin@demo.com' || identifier === '0909999999') {
          user = mockUsers.admin;
        } else {
          user = mockUsers.customer;
        }
        
        toast.success(`Welcome, ${user.fullName}!`);
        onLogin(MOCK_TOKEN, user as any);
        setIsLoading(false);
      }, 800);
    } catch (error: any) {
      toast.error(error.message || 'Login failed');
      setIsLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    setIsGoogleLoading(true);
    try {
      // Real API: Redirect to /api/auth/google or similar OAuth endpoint
      // For demo, simulate Google login
      toast.info('Redirecting to Google...');
      setTimeout(() => {
        toast.success('Google login would happen here');
        setIsGoogleLoading(false);
      }, 1500);
    } catch (error: any) {
      toast.error('Google login failed');
      setIsGoogleLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white flex items-center justify-center p-8">
      <div className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Left Side - Hero */}
        <div className="relative">
          {/* Background Number */}
          <div className="absolute -left-8 -top-16 text-[200px] font-bold text-gray-100 leading-none select-none pointer-events-none">
            01
          </div>

          <div className="relative">
            <h1 className="text-2xl text-gray-900 mb-8">
              EV<span className="font-bold">Rental</span><span className="text-green-500">.</span>
            </h1>

            <div className="mb-6">
              <span className="text-sm text-gray-400 tracking-wider uppercase">Sign in</span>
            </div>
            <h2 className="text-7xl font-bold mb-6 tracking-tight text-gray-900">
              Welcome<span className="text-green-500">.</span>
            </h2>
            <p className="text-xl text-gray-500 max-w-lg mb-8">
              Electric vehicle rental made easy and environmentally friendly
            </p>

            {/* Demo Credentials */}
            <Card className="border border-gray-200 mt-12">
              <CardContent className="p-6">
                <p className="text-sm font-semibold text-gray-900 mb-3">Demo Accounts:</p>
                <div className="space-y-2 text-xs text-gray-600">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span>Customer: customer@demo.com</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                    <span>Staff: staff@demo.com</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                    <span>Admin: admin@demo.com</span>
                  </div>
                  <p className="text-gray-400 mt-2">Password: any</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Right Side - Login Form */}
        <div>
          <Card className="border border-gray-200 shadow-xl">
            <CardContent className="p-10">
              <div className="mb-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Sign in to continue</h3>
                <p className="text-sm text-gray-500">Enter your email or phone number</p>
              </div>

              <form onSubmit={handleLogin} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="identifier" className="text-sm text-gray-700">Email or Phone</Label>
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                    <Input
                      id="identifier"
                      type="text"
                      placeholder="example@email.com or 0123456789"
                      value={identifier}
                      onChange={(e) => setIdentifier(e.target.value)}
                      className="pl-12 h-12 border-gray-200 rounded-xl focus:border-gray-900"
                      disabled={isLoading}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="password" className="text-sm text-gray-700">Password</Label>
                    <button
                      type="button"
                      onClick={() => onNavigate('forgot-password')}
                      className="text-xs text-gray-500 hover:text-gray-900 transition-colors"
                    >
                      Forgot password?
                    </button>
                  </div>
                  <div className="relative">
                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                    <Input
                      id="password"
                      type="password"
                      placeholder="Enter your password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="pl-12 h-12 border-gray-200 rounded-xl focus:border-gray-900"
                      disabled={isLoading}
                    />
                  </div>
                </div>

                <Button
                  type="submit"
                  className="w-full h-12 bg-gray-900 hover:bg-gray-800 text-white rounded-xl text-base"
                  disabled={isLoading || isGoogleLoading}
                >
                  {isLoading ? (
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      Signing in...
                    </div>
                  ) : (
                    <div className="flex items-center gap-2">
                      Sign in
                      <ArrowRight className="w-4 h-4" />
                    </div>
                  )}
                </Button>

                <div className="relative my-6">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-gray-200"></div>
                  </div>
                  <div className="relative flex justify-center text-xs">
                    <span className="bg-white px-4 text-gray-500">Or continue with</span>
                  </div>
                </div>

                <Button
                  type="button"
                  variant="outline"
                  className="w-full h-12 border-gray-200 hover:border-gray-900 hover:bg-gray-50 rounded-xl text-base"
                  onClick={handleGoogleLogin}
                  disabled={isLoading || isGoogleLoading}
                >
                  {isGoogleLoading ? (
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 border-2 border-gray-900 border-t-transparent rounded-full animate-spin" />
                      Connecting...
                    </div>
                  ) : (
                    <div className="flex items-center gap-2">
                      <GoogleIcon />
                      Sign in with Google
                    </div>
                  )}
                </Button>

                <div className="relative my-6">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-gray-200"></div>
                  </div>
                  <div className="relative flex justify-center text-xs">
                    <span className="bg-white px-4 text-gray-500">New to EVRental?</span>
                  </div>
                </div>

                <Button
                  type="button"
                  variant="outline"
                  className="w-full h-12 border-gray-200 hover:border-gray-900 rounded-xl text-base"
                  onClick={() => onNavigate('register')}
                >
                  Create an account
                </Button>
              </form>
            </CardContent>
          </Card>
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
