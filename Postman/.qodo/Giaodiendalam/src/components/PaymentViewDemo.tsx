import { useState, useRef } from 'react';
import { CreditCard, Car, User, QrCode, Copy, Upload, Camera, X, ArrowLeft, Check } from 'lucide-react';
import { Input } from './ui/input';

const mockBooking = {
  id: 'B001',
  finalFee: 450000,
  downpay: 100000,
  vehicle: {
    licensePlate: '51F-12345',
    model: {
      modelName: 'VinFast VF e34',
      pricePerHour: 50000,
    }
  },
  renter: {
    fullName: 'Nguyễn Văn A',
    phone: '0901234567',
  },
  startTime: new Date(Date.now() - 9 * 60 * 60 * 1000).toISOString(),
};

const bankInfo = {
  bankName: 'Vietcombank',
  accountNumber: '1234567890',
  accountName: 'CONG TY EV RENTAL',
  amount: 350000,
  content: 'THANHTOAN B001',
};

export default function PaymentViewDemo() {
  const [qrCodeUrl] = useState('https://api.vietqr.io/image/970436-1234567890-compact.jpg');
  const [paymentProofPreview, setPaymentProofPreview] = useState<string | null>(null);
  const [isUploadingProof, setIsUploadingProof] = useState(false);
  const [copiedField, setCopiedField] = useState<string | null>(null);
  
  const fileInputRef = useRef<HTMLInputElement>(null);
  const cameraInputRef = useRef<HTMLInputElement>(null);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND',
    }).format(amount);
  };

  const calculateDuration = () => {
    const start = new Date(mockBooking.startTime);
    const end = new Date();
    const hours = Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60));
    return hours;
  };

  const copyToClipboard = (text: string, field: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2000);
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        setPaymentProofPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRemovePaymentProof = () => {
    setPaymentProofPreview(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
    if (cameraInputRef.current) cameraInputRef.current.value = '';
  };

  const handleUploadPaymentProof = async () => {
    setIsUploadingProof(true);
    await new Promise(resolve => setTimeout(resolve, 2000));
    setIsUploadingProof(false);
    alert('Upload thành công!');
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="border-b border-gray-100">
        <div className="max-w-[1400px] mx-auto px-8 py-6 flex items-center justify-between">
          <div className="flex items-center gap-8">
            <h1 className="text-xl">
              EV<span className="font-bold">Rental</span><span className="text-green-500">.</span>
            </h1>
            <div className="hidden md:flex items-center gap-6 text-sm">
              <button className="text-green-500 font-medium">Payment</button>
              <button className="text-gray-400 hover:text-gray-900 transition-colors">Bookings</button>
              <button className="text-gray-400 hover:text-gray-900 transition-colors">History</button>
            </div>
          </div>
          <button className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center">
            <User className="w-5 h-5 text-gray-600" />
          </button>
        </div>
      </nav>

      {/* Main Content */}
      <div className="max-w-[1400px] mx-auto px-8 py-12">
        {/* Back Button */}
        <button
          onClick={() => window.history.back()}
          className="flex items-center gap-2 text-gray-400 hover:text-gray-900 transition-colors mb-12 group"
        >
          <div className="w-8 h-8 rounded-full border border-gray-200 group-hover:border-gray-900 flex items-center justify-center transition-colors">
            <ArrowLeft className="w-4 h-4" />
          </div>
          <span className="text-sm">Back</span>
        </button>

        {/* Hero Section */}
        <div className="relative mb-16">
          {/* Background Number */}
          <div className="absolute -left-4 -top-8 text-[180px] font-bold text-gray-50 leading-none select-none">
            01
          </div>
          
          <div className="relative">
            <div className="mb-4">
              <span className="text-sm text-gray-400 tracking-wider uppercase">Payment</span>
            </div>
            <h1 className="text-7xl font-bold mb-4 tracking-tight">
              Checkout<span className="text-green-500">.</span>
            </h1>
            <p className="text-xl text-gray-400 max-w-xl">
              Complete your payment to finalize the vehicle return process
            </p>
          </div>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left Column - Payment Summary */}
          <div className="lg:col-span-5 space-y-8">
            {/* Total Card */}
            <div className="bg-black text-white rounded-2xl p-8">
              <div className="flex items-start justify-between mb-8">
                <div>
                  <p className="text-gray-400 text-sm mb-2">Total Amount</p>
                  <p className="text-5xl font-bold tracking-tight">
                    {(mockBooking.finalFee / 1000).toFixed(0)}K
                  </p>
                  <p className="text-gray-400 text-sm mt-1">
                    {formatCurrency(mockBooking.finalFee)}
                  </p>
                </div>
                <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center">
                  <CreditCard className="w-6 h-6" />
                </div>
              </div>
              
              <div className="space-y-3 pt-6 border-t border-white/10">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">Rental fee</span>
                  <span>{formatCurrency(mockBooking.vehicle.model.pricePerHour * calculateDuration())}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">Deposit paid</span>
                  <span>-{formatCurrency(mockBooking.downpay)}</span>
                </div>
                <div className="flex justify-between pt-3 border-t border-white/10">
                  <span className="font-medium">Remaining</span>
                  <span className="font-bold">{formatCurrency(mockBooking.finalFee - mockBooking.downpay)}</span>
                </div>
              </div>
            </div>

            {/* Info Cards */}
            <div className="space-y-4">
              <div className="border border-gray-100 rounded-xl p-6 hover:border-gray-200 transition-colors">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-gray-50 rounded-xl flex items-center justify-center">
                    <Car className="w-5 h-5 text-gray-900" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-400 mb-1">Vehicle</p>
                    <p className="font-semibold text-gray-900">{mockBooking.vehicle.model.modelName}</p>
                    <p className="text-sm text-gray-500">{mockBooking.vehicle.licensePlate}</p>
                  </div>
                </div>
              </div>

              <div className="border border-gray-100 rounded-xl p-6 hover:border-gray-200 transition-colors">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-gray-50 rounded-xl flex items-center justify-center">
                    <User className="w-5 h-5 text-gray-900" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-400 mb-1">Customer</p>
                    <p className="font-semibold text-gray-900">{mockBooking.renter?.fullName}</p>
                    <p className="text-sm text-gray-500">{mockBooking.renter?.phone}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Payment Methods */}
          <div className="lg:col-span-7 space-y-8">
            {/* QR Code */}
            <div className="border border-gray-100 rounded-2xl p-8">
              <div className="flex items-center gap-3 mb-6">
                <QrCode className="w-5 h-5 text-gray-900" />
                <h3 className="font-semibold text-gray-900">Scan to pay</h3>
              </div>
              
              <div className="bg-gray-50 rounded-xl p-8 flex items-center justify-center">
                <div className="bg-white p-6 rounded-xl">
                  <img
                    src={qrCodeUrl}
                    alt="QR Code"
                    className="w-48 h-48 object-contain"
                  />
                </div>
              </div>
              
              <p className="text-center text-gray-500 text-sm mt-6">
                Scan QR code to pay <span className="text-gray-900 font-medium">{formatCurrency(mockBooking.finalFee)}</span>
              </p>
            </div>

            {/* Bank Transfer */}
            <div className="border border-gray-100 rounded-2xl p-8">
              <h4 className="font-semibold text-gray-900 mb-6">Bank transfer</h4>
              <div className="space-y-4">
                {[
                  { label: 'Bank', value: bankInfo.bankName, field: 'bank' },
                  { label: 'Account number', value: bankInfo.accountNumber, field: 'account' },
                  { label: 'Account name', value: bankInfo.accountName, field: 'name' },
                  { label: 'Amount', value: `${bankInfo.amount.toLocaleString('vi-VN')} đ`, field: 'amount' },
                  { label: 'Content', value: bankInfo.content, field: 'content' },
                ].map((item) => (
                  <div key={item.field} className="flex items-center justify-between py-3 border-b border-gray-50 last:border-0 group">
                    <span className="text-sm text-gray-500">{item.label}</span>
                    <div className="flex items-center gap-3">
                      <span className="text-sm text-gray-900 font-medium">{item.value}</span>
                      <button
                        onClick={() => copyToClipboard(item.value, item.field)}
                        className="w-8 h-8 rounded-lg hover:bg-gray-50 flex items-center justify-center transition-colors"
                      >
                        {copiedField === item.field ? (
                          <Check className="w-4 h-4 text-green-500" />
                        ) : (
                          <Copy className="w-4 h-4 text-gray-400" />
                        )}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Upload Proof */}
            <div className="border border-gray-100 rounded-2xl p-8">
              <h4 className="font-semibold text-gray-900 mb-2">Payment confirmation</h4>
              <p className="text-sm text-gray-500 mb-6">Upload payment receipt or take a photo</p>

              {!paymentProofPreview ? (
                <div className="grid grid-cols-2 gap-4">
                  <button
                    onClick={() => fileInputRef.current?.click()}
                    className="group border-2 border-dashed border-gray-200 hover:border-gray-900 rounded-xl p-8 transition-all"
                  >
                    <Upload className="w-8 h-8 text-gray-400 group-hover:text-gray-900 mx-auto mb-3 transition-colors" />
                    <p className="text-sm text-gray-600 group-hover:text-gray-900">Upload</p>
                  </button>
                  <button
                    onClick={() => cameraInputRef.current?.click()}
                    className="group border-2 border-dashed border-gray-200 hover:border-gray-900 rounded-xl p-8 transition-all"
                  >
                    <Camera className="w-8 h-8 text-gray-400 group-hover:text-gray-900 mx-auto mb-3 transition-colors" />
                    <p className="text-sm text-gray-600 group-hover:text-gray-900">Camera</p>
                  </button>
                  <Input ref={fileInputRef} type="file" accept="image/*" onChange={handleFileSelect} className="hidden" />
                  <Input ref={cameraInputRef} type="file" accept="image/*" capture="environment" onChange={handleFileSelect} className="hidden" />
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="relative rounded-xl overflow-hidden bg-gray-50 p-2">
                    <img src={paymentProofPreview} alt="Payment proof" className="w-full h-48 object-cover rounded-lg" />
                    <button
                      onClick={handleRemovePaymentProof}
                      className="absolute top-4 right-4 w-8 h-8 bg-black text-white rounded-full flex items-center justify-center hover:bg-gray-800 transition-colors"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                  <button
                    onClick={handleUploadPaymentProof}
                    disabled={isUploadingProof}
                    className="w-full bg-black hover:bg-gray-800 disabled:bg-gray-300 text-white py-4 rounded-xl transition-colors font-medium"
                  >
                    {isUploadingProof ? (
                      <span className="flex items-center justify-center gap-2">
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        Uploading...
                      </span>
                    ) : (
                      'Confirm upload'
                    )}
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
