import { useState } from 'react';
import { Page, User } from '../App';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { toast } from 'sonner';
import {
  ArrowLeft,
  User as UserIcon,
  Mail,
  Phone,
  Upload,
  CheckCircle,
  AlertCircle,
  XCircle,
} from 'lucide-react';

interface ProfilePageProps {
  user: User;
  authToken: string;
  onNavigate: (page: Page) => void;
  onUserUpdate: (user: User) => void;
}

export function ProfilePage({ user, authToken, onNavigate, onUserUpdate }: ProfilePageProps) {
  const [activeTab, setActiveTab] = useState('profile');
  const [isUpdating, setIsUpdating] = useState(false);
  const [isUploading, setIsUploading] = useState(false);

  const [fullName, setFullName] = useState(user.fullName);
  const [phone, setPhone] = useState(user.phone);

  const [cccd, setCccd] = useState('');
  const [gplx, setGplx] = useState('');
  const [cccdFile1, setCccdFile1] = useState<File | null>(null);
  const [cccdFile2, setCccdFile2] = useState<File | null>(null);
  const [gplxFile1, setGplxFile1] = useState<File | null>(null);
  const [gplxFile2, setGplxFile2] = useState<File | null>(null);
  const [selfieFile, setSelfieFile] = useState<File | null>(null);

  const handleUpdateProfile = async () => {
    if (!fullName || !phone) {
      toast.error('Please fill in all fields');
      return;
    }

    setIsUpdating(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 800));
      
      const updatedUser = { ...user, fullName, phone };
      onUserUpdate(updatedUser);
      toast.success('Profile updated successfully!');
      setIsUpdating(false);
    } catch (error: any) {
      toast.error(error.message || 'Update failed');
      setIsUpdating(false);
    }
  };

  const handleUploadVerification = async () => {
    if (!cccd || !gplx) {
      toast.error('Please enter your ID card and driver license numbers');
      return;
    }

    if (!cccdFile1 || !cccdFile2 || !gplxFile1 || !gplxFile2 || !selfieFile) {
      toast.error('Please upload all required documents');
      return;
    }

    setIsUploading(true);
    try {
      // In real app, this would call: POST /api/profile/verification/upload
      // with FormData containing cccd, gplx, and all files
      await new Promise(resolve => setTimeout(resolve, 1500));

      const updatedUser = { ...user, verificationStatus: 'PENDING' };
      onUserUpdate(updatedUser);
      toast.success('Yêu cầu đã gửi. Vui lòng chờ nhân viên xác nhận trong vòng 24 giờ.');
      setIsUploading(false);
    } catch (error: any) {
      toast.error(error.message || 'Upload failed');
      setIsUploading(false);
    }
  };

  const getStatusBadge = () => {
    switch (user.verificationStatus) {
      case 'APPROVED':
        return <Badge className="bg-green-100 text-green-800 border-0"><CheckCircle className="w-3 h-3 mr-1" />Verified</Badge>;
      case 'PENDING':
        return <Badge className="bg-yellow-100 text-yellow-800 border-0"><AlertCircle className="w-3 h-3 mr-1" />Pending</Badge>;
      case 'REJECTED':
        return <Badge className="bg-red-100 text-red-800 border-0"><XCircle className="w-3 h-3 mr-1" />Rejected</Badge>;
      default:
        return <Badge className="bg-gray-100 text-gray-800 border-0">Not verified</Badge>;
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, setter: (file: File | null) => void) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        toast.error('File size must not exceed 5MB');
        return;
      }
      setter(file);
      toast.success(`${file.name} selected`);
    }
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
            04
          </div>

          <div className="relative">
            <div className="mb-6">
              <span className="text-sm text-gray-400 tracking-wider uppercase">Account settings</span>
            </div>
            <h1 className="text-8xl font-bold mb-6 tracking-tight text-gray-900">
              Profile<span className="text-green-500">.</span>
            </h1>
          </div>
        </div>

        {/* Profile Header Card */}
        <Card className="border border-gray-200 rounded-3xl mb-8">
          <CardContent className="p-8">
            <div className="flex items-center gap-6">
              <div className="w-20 h-20 rounded-full bg-gray-900 flex items-center justify-center text-white text-3xl font-bold">
                {user.fullName.charAt(0).toUpperCase()}
              </div>
              <div className="flex-1">
                <h2 className="text-2xl font-bold text-gray-900 mb-2">{user.fullName}</h2>
                <div className="flex items-center gap-4 text-sm text-gray-600">
                  <div className="flex items-center gap-2">
                    <Mail className="w-4 h-4" />
                    {user.email}
                  </div>
                  <div className="flex items-center gap-2">
                    <Phone className="w-4 h-4" />
                    {user.phone}
                  </div>
                </div>
              </div>
              {getStatusBadge()}
            </div>
          </CardContent>
        </Card>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-2 mb-8 bg-gray-100 p-1 rounded-2xl h-14">
            <TabsTrigger value="profile" className="rounded-xl data-[state=active]:bg-white data-[state=active]:shadow-sm">
              Personal Information
            </TabsTrigger>
            <TabsTrigger value="verification" className="rounded-xl data-[state=active]:bg-white data-[state=active]:shadow-sm">
              Verification
            </TabsTrigger>
          </TabsList>

          {/* Profile Tab */}
          <TabsContent value="profile">
            <Card className="border border-gray-200 rounded-3xl">
              <CardContent className="p-8 space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="fullName" className="text-sm text-gray-700">Full Name</Label>
                  <div className="relative">
                    <UserIcon className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                    <Input
                      id="fullName"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="pl-12 h-12 border-gray-200 rounded-xl focus:border-gray-900"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email" className="text-sm text-gray-700">Email</Label>
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                    <Input
                      id="email"
                      value={user.email}
                      disabled
                      className="pl-12 h-12 border-gray-200 rounded-xl bg-gray-50"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="phone" className="text-sm text-gray-700">Phone</Label>
                  <div className="relative">
                    <Phone className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                    <Input
                      id="phone"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="pl-12 h-12 border-gray-200 rounded-xl focus:border-gray-900"
                    />
                  </div>
                </div>

                <Button
                  onClick={handleUpdateProfile}
                  disabled={isUpdating}
                  className="w-full h-12 bg-gray-900 hover:bg-gray-800 text-white rounded-xl"
                >
                  {isUpdating ? 'Updating...' : 'Update Profile'}
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Verification Tab */}
          <TabsContent value="verification">
            <Card className="border border-gray-200 rounded-3xl">
              <CardContent className="p-8 space-y-8">
                {user.verificationStatus === 'APPROVED' ? (
                  <div className="text-center py-12">
                    <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <CheckCircle className="w-10 h-10 text-green-600" />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">Account Verified</h3>
                    <p className="text-gray-600">Your account has been verified successfully</p>
                  </div>
                ) : user.verificationStatus === 'PENDING' ? (
                  <div className="text-center py-12">
                    <div className="w-20 h-20 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <AlertCircle className="w-10 h-10 text-yellow-600" />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">Verification Pending</h3>
                    <p className="text-gray-600">Your documents are being reviewed</p>
                  </div>
                ) : (
                  <>
                    <div className="space-y-4">
                      <h3 className="text-xl font-bold text-gray-900">Xác minh tài khoản</h3>
                      <p className="text-gray-600">Vui lòng nhập số CCCD/GPLX và tải lên ảnh giấy tờ rõ ràng</p>
                    </div>

                    {/* ID Card Number */}
                    <div className="space-y-2">
                      <Label htmlFor="cccd" className="text-sm text-gray-700">Số CCCD/CMND <span className="text-red-600">*</span></Label>
                      <Input
                        id="cccd"
                        value={cccd}
                        onChange={(e) => setCccd(e.target.value)}
                        placeholder="Nhập 12 số CCCD"
                        maxLength={12}
                        className="h-12 border-gray-200 rounded-xl focus:border-gray-900"
                      />
                    </div>

                    {/* Driver License Number */}
                    <div className="space-y-2">
                      <Label htmlFor="gplx" className="text-sm text-gray-700">Số GPLX <span className="text-red-600">*</span></Label>
                      <Input
                        id="gplx"
                        value={gplx}
                        onChange={(e) => setGplx(e.target.value)}
                        placeholder="Nhập số GPLX"
                        maxLength={12}
                        className="h-12 border-gray-200 rounded-xl focus:border-gray-900"
                      />
                    </div>

                    <div className="border-t border-gray-200 pt-6 mt-6">
                      <p className="text-sm font-semibold text-gray-900 mb-4">Tải lên ảnh giấy tờ</p>

                      {/* ID Card Front */}
                      <div className="space-y-2 mb-4">
                        <Label className="text-sm text-gray-700">Ảnh CCCD (Mặt trước) <span className="text-red-600">*</span></Label>
                        <div className="flex items-center gap-3">
                          <Input
                            type="file"
                            accept="image/*"
                            onChange={(e) => handleFileChange(e, setCccdFile1)}
                            className="flex-1 border-gray-200 rounded-xl"
                          />
                          {cccdFile1 && <CheckCircle className="w-5 h-5 text-green-600" />}
                        </div>
                      </div>

                      {/* ID Card Back */}
                      <div className="space-y-2 mb-4">
                        <Label className="text-sm text-gray-700">Ảnh CCCD (Mặt sau) <span className="text-red-600">*</span></Label>
                        <div className="flex items-center gap-3">
                          <Input
                            type="file"
                            accept="image/*"
                            onChange={(e) => handleFileChange(e, setCccdFile2)}
                            className="flex-1 border-gray-200 rounded-xl"
                          />
                          {cccdFile2 && <CheckCircle className="w-5 h-5 text-green-600" />}
                        </div>
                      </div>

                      {/* Driver License Front */}
                      <div className="space-y-2 mb-4">
                        <Label className="text-sm text-gray-700">Ảnh GPLX (Mặt trước) <span className="text-red-600">*</span></Label>
                        <div className="flex items-center gap-3">
                          <Input
                            type="file"
                            accept="image/*"
                            onChange={(e) => handleFileChange(e, setGplxFile1)}
                            className="flex-1 border-gray-200 rounded-xl"
                          />
                          {gplxFile1 && <CheckCircle className="w-5 h-5 text-green-600" />}
                        </div>
                      </div>

                      {/* Driver License Back */}
                      <div className="space-y-2 mb-4">
                        <Label className="text-sm text-gray-700">Ảnh GPLX (Mặt sau) <span className="text-red-600">*</span></Label>
                        <div className="flex items-center gap-3">
                          <Input
                            type="file"
                            accept="image/*"
                            onChange={(e) => handleFileChange(e, setGplxFile2)}
                            className="flex-1 border-gray-200 rounded-xl"
                          />
                          {gplxFile2 && <CheckCircle className="w-5 h-5 text-green-600" />}
                        </div>
                      </div>

                      {/* Selfie */}
                      <div className="space-y-2">
                        <Label className="text-sm text-gray-700">Ảnh selfie với CCCD <span className="text-red-600">*</span></Label>
                        <div className="flex items-center gap-3">
                          <Input
                            type="file"
                            accept="image/*"
                            onChange={(e) => handleFileChange(e, setSelfieFile)}
                            className="flex-1 border-gray-200 rounded-xl"
                          />
                          {selfieFile && <CheckCircle className="w-5 h-5 text-green-600" />}
                        </div>
                      </div>
                    </div>

                    <Button
                      onClick={handleUploadVerification}
                      disabled={isUploading || !cccd || !gplx || !cccdFile1 || !cccdFile2 || !gplxFile1 || !gplxFile2 || !selfieFile}
                      className="w-full h-12 bg-gray-900 hover:bg-gray-800 text-white rounded-xl disabled:opacity-50"
                    >
                      {isUploading ? (
                        <div className="flex items-center gap-2">
                          <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                          Đang tải lên...
                        </div>
                      ) : (
                        <div className="flex items-center gap-2">
                          <Upload className="w-4 h-4" />
                          Gửi yêu cầu xác minh
                        </div>
                      )}
                    </Button>
                  </>
                )}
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
