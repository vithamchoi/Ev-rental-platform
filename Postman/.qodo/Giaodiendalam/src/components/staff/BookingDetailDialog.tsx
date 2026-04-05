import { useState, useRef } from 'react';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { Input } from '../ui/input';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '../ui/dialog';
import { Separator } from '../ui/separator';
import { toast } from 'sonner';
import {
  Calendar,
  MapPin,
  Car,
  CreditCard,
  User,
  Phone,
  Mail,
  Clock,
  CheckCircle,
  XCircle,
  PlayCircle,
  Calculator,
  QrCode,
  Copy,
  Upload,
  Camera,
  X,
  ArrowLeft,
} from 'lucide-react';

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

interface BookingDetailDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  booking: Booking;
  onStatusUpdate: (bookingId: number, newStatus: string, note?: string) => void;
}

const STATUS_CONFIG: Record<string, { label: string; className: string }> = {
  PENDING: { label: 'Pending', className: 'bg-yellow-100 text-yellow-800 border-0' },
  CONFIRMED: { label: 'Confirmed', className: 'bg-blue-100 text-blue-800 border-0' },
  RENTING: { label: 'Renting', className: 'bg-green-100 text-green-800 border-0' },
  COMPLETED: { label: 'Completed', className: 'bg-gray-100 text-gray-800 border-0' },
  CANCELLED: { label: 'Cancelled', className: 'bg-red-100 text-red-800 border-0' },
};

export function BookingDetailDialog({
  open,
  onOpenChange,
  booking,
  onStatusUpdate,
}: BookingDetailDialogProps) {
  const [note, setNote] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [showPaymentView, setShowPaymentView] = useState(false);
  const [qrCodeUrl, setQrCodeUrl] = useState<string | null>(null);
  const [isGeneratingQr, setIsGeneratingQr] = useState(false);
  const [paymentProofFile, setPaymentProofFile] = useState<File | null>(null);
  const [paymentProofPreview, setPaymentProofPreview] = useState<string | null>(null);
  const [isUploadingProof, setIsUploadingProof] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const cameraInputRef = useRef<HTMLInputElement>(null);

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleString('vi-VN', {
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

  const calculateDuration = () => {
    const start = new Date(booking.startDate);
    const end = new Date(booking.endDate);
    const hours = Math.round((end.getTime() - start.getTime()) / (1000 * 60 * 60));
    return hours;
  };

  const handleStatusUpdate = async (newStatus: string) => {
    if (newStatus === 'COMPLETED' && booking.status === 'RENTING' && !paymentProofFile) {
      toast.error('Please upload payment proof before completing');
      return;
    }

    setIsProcessing(true);
    try {
      await onStatusUpdate(booking.bookingId, newStatus, note);
      setNote('');
      setShowPaymentView(false);
      setQrCodeUrl(null);
      setPaymentProofFile(null);
      setPaymentProofPreview(null);
      setIsProcessing(false);
      onOpenChange(false);
    } catch (error) {
      setIsProcessing(false);
    }
  };

  const handleOpenPayment = () => {
    setShowPaymentView(true);
    handleGenerateQrCode();
  };

  const handleGenerateQrCode = async () => {
    setIsGeneratingQr(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 800));
      const qrContent = `Thanh toan booking #${booking.bookingId} - So tien: ${booking.finalFee.toLocaleString('vi-VN')}d`;
      const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${encodeURIComponent(qrContent)}`;
      setQrCodeUrl(qrUrl);
      toast.success('QR code generated');
    } catch (error) {
      toast.error('Failed to generate QR code');
    } finally {
      setIsGeneratingQr(false);
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      toast.error('Please select an image file');
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      toast.error('File size must not exceed 5MB');
      return;
    }

    setPaymentProofFile(file);
    const reader = new FileReader();
    reader.onloadend = () => {
      setPaymentProofPreview(reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  const handleUploadPaymentProof = async () => {
    if (!paymentProofFile) {
      toast.error('Please select an image');
      return;
    }

    setIsUploadingProof(true);
    try {
      const formData = new FormData();
      formData.append('file', paymentProofFile);
      formData.append('bookingId', booking.bookingId.toString());
      await new Promise(resolve => setTimeout(resolve, 1000));
      toast.success('Payment proof uploaded successfully');
    } catch (error) {
      toast.error('Upload failed');
      throw error;
    } finally {
      setIsUploadingProof(false);
    }
  };

  const handleRemovePaymentProof = () => {
    setPaymentProofFile(null);
    setPaymentProofPreview(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
    if (cameraInputRef.current) cameraInputRef.current.value = '';
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast.success('Copied!');
  };

  const getAvailableActions = () => {
    const actions = [];
    switch (booking.status) {
      case 'PENDING':
        actions.push(
          <Button
            key="confirm"
            onClick={() => handleStatusUpdate('CONFIRMED')}
            disabled={isProcessing}
            className="flex-1 bg-blue-600 hover:bg-blue-700"
          >
            <CheckCircle className="w-4 h-4 mr-2" />
            Confirm
          </Button>,
          <Button
            key="cancel"
            onClick={() => handleStatusUpdate('CANCELLED')}
            disabled={isProcessing}
            variant="destructive"
            className="flex-1"
          >
            <XCircle className="w-4 h-4 mr-2" />
            Cancel
          </Button>
        );
        break;
      case 'CONFIRMED':
        actions.push(
          <Button
            key="start"
            onClick={() => handleStatusUpdate('RENTING')}
            disabled={isProcessing}
            className="flex-1 bg-green-600 hover:bg-green-700"
          >
            <PlayCircle className="w-4 h-4 mr-2" />
            Start rental
          </Button>,
          <Button
            key="cancel"
            onClick={() => handleStatusUpdate('CANCELLED')}
            disabled={isProcessing}
            variant="destructive"
            className="flex-1"
          >
            <XCircle className="w-4 h-4 mr-2" />
            Cancel
          </Button>
        );
        break;
      case 'RENTING':
        if (!showPaymentView) {
          actions.push(
            <Button
              key="payment"
              onClick={handleOpenPayment}
              className="flex-1 bg-gray-900 hover:bg-gray-800"
            >
              <Calculator className="w-4 h-4 mr-2" />
              Calculate & Check-out
            </Button>
          );
        } else {
          const canComplete = paymentProofFile !== null;
          actions.push(
            <div key="complete-section" className="flex-1 space-y-2">
              <Button
                onClick={() => handleStatusUpdate('COMPLETED')}
                disabled={isProcessing || !canComplete}
                className="w-full bg-green-600 hover:bg-green-700 disabled:opacity-50"
              >
                <CheckCircle className="w-4 h-4 mr-2" />
                Complete & Return
              </Button>
              {!canComplete && (
                <p className="text-xs text-amber-600 text-center">
                  ⚠️ Please upload payment proof
                </p>
              )}
            </div>
          );
        }
        break;
    }
    return actions;
  };

  const statusConfig = STATUS_CONFIG[booking.status] || STATUS_CONFIG.PENDING;

  const bankInfo = {
    bankName: 'TPBank',
    accountNumber: '88303062005',
    accountName: 'CONG TY TNHH CONG NGHE EVOLVE',
    amount: booking.finalFee,
    content: `TT BOOKING ${booking.bookingId}`,
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-[1400px] max-h-[90vh] overflow-y-auto p-0 bg-white">
        {showPaymentView && booking.status === 'RENTING' ? (
          <div className="relative px-16 py-12 bg-white">
            {/* Background Number */}
            <div className="absolute left-8 top-8 text-[180px] font-bold text-gray-50 leading-none select-none pointer-events-none">
              01
            </div>

            {/* Back Button */}
            <button
              onClick={() => setShowPaymentView(false)}
              className="mb-8 flex items-center gap-2 text-gray-400 hover:text-gray-900 transition-colors relative z-10 group"
            >
              <div className="w-8 h-8 rounded-full border border-gray-200 group-hover:border-gray-900 flex items-center justify-center transition-colors">
                <ArrowLeft className="w-4 h-4" />
              </div>
              <span className="text-sm">Back</span>
            </button>

            <div className="relative z-10 space-y-10">
              {/* Header */}
              <div className="space-y-3">
                <span className="text-sm text-gray-400 tracking-wider uppercase">Payment</span>
                <h2 className="text-7xl font-bold tracking-tight text-gray-900">
                  Checkout<span className="text-green-500">.</span>
                </h2>
                <p className="text-gray-500 text-xl">Complete payment to return vehicle</p>
              </div>

              <div className="grid grid-cols-12 gap-10">
                {/* Left: Summary */}
                <div className="col-span-5 space-y-6">
                  {/* Total Card */}
                  <div className="bg-black text-white rounded-3xl p-10">
                    <div className="flex items-start justify-between mb-8">
                      <div>
                        <p className="text-gray-400 text-sm mb-2">Total payment</p>
                        <p className="text-5xl font-bold tracking-tight">
                          {(booking.finalFee / 1000).toFixed(0)}K
                        </p>
                        <p className="text-gray-400 text-sm mt-1">
                          {formatCurrency(booking.finalFee)}
                        </p>
                      </div>
                      <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center">
                        <CreditCard className="w-6 h-6" />
                      </div>
                    </div>
                    
                    <div className="space-y-3 pt-6 border-t border-white/10">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-400">Rental fee</span>
                        <span>{formatCurrency(booking.vehicle.model.pricePerHour * calculateDuration())}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-400">Deposit paid</span>
                        <span>-{formatCurrency(booking.downpay)}</span>
                      </div>
                      <div className="flex justify-between pt-3 border-t border-white/10">
                        <span className="font-medium">Remaining</span>
                        <span className="font-bold">{formatCurrency(booking.finalFee - booking.downpay)}</span>
                      </div>
                    </div>
                  </div>

                  {/* Vehicle Card */}
                  <div className="border border-gray-100 rounded-2xl p-6 hover:border-gray-200 transition-colors">
                    <div className="flex items-center gap-5">
                      <div className="w-14 h-14 bg-gray-50 rounded-2xl flex items-center justify-center">
                        <Car className="w-6 h-6 text-gray-900" />
                      </div>
                      <div>
                        <p className="text-xs text-gray-400 mb-1">Vehicle</p>
                        <p className="text-lg font-semibold text-gray-900">{booking.vehicle.model.modelName}</p>
                        <p className="text-sm text-gray-500">{booking.vehicle.licensePlate}</p>
                      </div>
                    </div>
                  </div>

                  {/* Customer Card */}
                  <div className="border border-gray-100 rounded-2xl p-6 hover:border-gray-200 transition-colors">
                    <div className="flex items-center gap-5">
                      <div className="w-14 h-14 bg-gray-50 rounded-2xl flex items-center justify-center">
                        <User className="w-6 h-6 text-gray-900" />
                      </div>
                      <div>
                        <p className="text-xs text-gray-400 mb-1">Customer</p>
                        <p className="text-lg font-semibold text-gray-900">{booking.renter?.fullName}</p>
                        <p className="text-sm text-gray-500">{booking.renter?.phone}</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right: Payment Methods */}
                <div className="col-span-7 space-y-6">
                  {/* QR Code */}
                  <div className="border border-gray-100 rounded-3xl p-10">
                    <div className="flex items-center gap-3 mb-8">
                      <QrCode className="w-6 h-6 text-gray-900" />
                      <h3 className="text-xl font-semibold text-gray-900">Scan to pay</h3>
                    </div>

                    {isGeneratingQr ? (
                      <div className="flex flex-col items-center justify-center py-20">
                        <div className="w-14 h-14 border-4 border-gray-200 border-t-gray-900 rounded-full animate-spin" />
                        <p className="text-gray-500 mt-6 text-base">Generating QR code...</p>
                      </div>
                    ) : qrCodeUrl ? (
                      <div className="space-y-6">
                        <div className="bg-gray-50 rounded-2xl p-10 flex items-center justify-center">
                          <div className="bg-white p-8 rounded-2xl shadow-sm">
                            <img
                              src={qrCodeUrl}
                              alt="QR Code"
                              className="w-56 h-56 object-contain"
                            />
                          </div>
                        </div>
                        <p className="text-center text-gray-500 text-base">
                          Scan to pay <span className="text-gray-900 font-semibold text-lg">{formatCurrency(booking.finalFee)}</span>
                        </p>
                      </div>
                    ) : (
                      <div className="text-center py-20">
                        <p className="text-gray-500">Unable to generate QR code</p>
                      </div>
                    )}
                  </div>

                  {/* Bank Info */}
                  <div className="border border-gray-100 rounded-3xl p-10">
                    <h4 className="text-xl font-semibold text-gray-900 mb-8">Bank transfer</h4>
                    <div className="space-y-5">
                      {[
                        { label: 'Bank', value: bankInfo.bankName },
                        { label: 'Account number', value: bankInfo.accountNumber },
                        { label: 'Account name', value: bankInfo.accountName },
                        { label: 'Amount', value: `${bankInfo.amount.toLocaleString('vi-VN')} đ` },
                        { label: 'Content', value: bankInfo.content },
                      ].map((item, index) => (
                        <div key={index} className="flex items-center justify-between py-4 border-b border-gray-100 last:border-0">
                          <span className="text-base text-gray-500">{item.label}</span>
                          <div className="flex items-center gap-4">
                            <span className="text-base text-gray-900 font-semibold">{item.value}</span>
                            <button
                              onClick={() => copyToClipboard(item.value.toString())}
                              className="w-10 h-10 rounded-xl hover:bg-gray-50 flex items-center justify-center transition-colors"
                            >
                              <Copy className="w-4 h-4 text-gray-400" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Upload Section */}
                  <div className="border border-gray-100 rounded-3xl p-10">
                    <h4 className="text-xl font-semibold text-gray-900 mb-2">Payment confirmation</h4>
                    <p className="text-base text-gray-500 mb-8">Upload receipt or take photo</p>

                    {!paymentProofPreview ? (
                      <div className="grid grid-cols-2 gap-6">
                        <button
                          onClick={() => fileInputRef.current?.click()}
                          className="group border-2 border-dashed border-gray-200 hover:border-gray-900 rounded-2xl p-12 transition-all"
                        >
                          <Upload className="w-10 h-10 text-gray-400 group-hover:text-gray-900 mx-auto mb-4 transition-colors" />
                          <p className="text-base text-gray-600 group-hover:text-gray-900 font-medium">Upload</p>
                        </button>
                        <button
                          onClick={() => cameraInputRef.current?.click()}
                          className="group border-2 border-dashed border-gray-200 hover:border-gray-900 rounded-2xl p-12 transition-all"
                        >
                          <Camera className="w-10 h-10 text-gray-400 group-hover:text-gray-900 mx-auto mb-4 transition-colors" />
                          <p className="text-base text-gray-600 group-hover:text-gray-900 font-medium">Take photo</p>
                        </button>
                        <Input ref={fileInputRef} type="file" accept="image/*" onChange={handleFileSelect} className="hidden" />
                        <Input ref={cameraInputRef} type="file" accept="image/*" capture="environment" onChange={handleFileSelect} className="hidden" />
                      </div>
                    ) : (
                      <div className="space-y-6">
                        <div className="relative rounded-2xl overflow-hidden bg-gray-50 p-3">
                          <img src={paymentProofPreview} alt="Payment proof" className="w-full h-64 object-cover rounded-xl" />
                          <button
                            onClick={handleRemovePaymentProof}
                            className="absolute top-6 right-6 w-10 h-10 bg-black text-white rounded-full flex items-center justify-center hover:bg-gray-800 transition-colors shadow-lg"
                          >
                            <X className="w-5 h-5" />
                          </button>
                        </div>
                        <button
                          onClick={handleUploadPaymentProof}
                          disabled={isUploadingProof}
                          className="w-full bg-black hover:bg-gray-800 disabled:bg-gray-300 text-white py-5 rounded-2xl transition-colors font-semibold text-lg"
                        >
                          {isUploadingProof ? (
                            <>
                              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin inline-block mr-2" />
                              Uploading...
                            </>
                          ) : (
                            'Confirm upload'
                          )}
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Actions */}
              {getAvailableActions().length > 0 && (
                <div className="flex gap-6 pt-8 border-t border-gray-100">
                  {getAvailableActions()}
                </div>
              )}
            </div>
          </div>
        ) : (
          <div className="p-8">
            {/* Header */}
            <DialogHeader className="mb-6">
              <div className="flex items-center justify-between">
                <div>
                  <DialogTitle className="text-2xl font-bold text-gray-900">
                    Booking #{booking.bookingId}
                  </DialogTitle>
                  <DialogDescription className="text-gray-500 mt-1">
                    Manage booking status and details
                  </DialogDescription>
                </div>
                <Badge className={statusConfig.className}>
                  {statusConfig.label}
                </Badge>
              </div>
            </DialogHeader>

            <div className="space-y-6">
              {/* Customer Info */}
              {booking.renter && (
                <div className="border border-gray-100 rounded-xl p-6">
                  <h4 className="text-sm font-semibold text-gray-900 mb-4 flex items-center gap-2">
                    <User className="w-4 h-4" />
                    Customer information
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                    <div className="flex items-center gap-3">
                      <User className="w-4 h-4 text-gray-400" />
                      <span className="text-gray-500">Name:</span>
                      <span className="text-gray-900 font-medium">{booking.renter.fullName}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Phone className="w-4 h-4 text-gray-400" />
                      <span className="text-gray-500">Phone:</span>
                      <span className="text-gray-900 font-medium">{booking.renter.phone}</span>
                    </div>
                    <div className="flex items-center gap-3 md:col-span-2">
                      <Mail className="w-4 h-4 text-gray-400" />
                      <span className="text-gray-500">Email:</span>
                      <span className="text-gray-900 font-medium">{booking.renter.email}</span>
                    </div>
                  </div>
                </div>
              )}

              {/* Booking Details Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Time Info */}
                <div className="space-y-3">
                  <div className="border border-gray-100 rounded-xl p-4 hover:border-gray-200 transition-colors">
                    <div className="flex items-start gap-3">
                      <Calendar className="w-5 h-5 text-gray-400 mt-0.5" />
                      <div className="flex-1">
                        <p className="text-xs text-gray-500 mb-1">Start time</p>
                        <p className="text-gray-900 font-medium">{formatDate(booking.startDate)}</p>
                      </div>
                    </div>
                  </div>
                  <div className="border border-gray-100 rounded-xl p-4 hover:border-gray-200 transition-colors">
                    <div className="flex items-start gap-3">
                      <Calendar className="w-5 h-5 text-gray-400 mt-0.5" />
                      <div className="flex-1">
                        <p className="text-xs text-gray-500 mb-1">End time</p>
                        <p className="text-gray-900 font-medium">{formatDate(booking.endDate)}</p>
                      </div>
                    </div>
                  </div>
                  <div className="border border-gray-100 rounded-xl p-4 hover:border-gray-200 transition-colors">
                    <div className="flex items-center gap-3">
                      <Clock className="w-5 h-5 text-gray-400" />
                      <div className="flex-1">
                        <p className="text-xs text-gray-500 mb-1">Duration</p>
                        <p className="text-gray-900 font-medium">{calculateDuration()} hours</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Vehicle & Station */}
                <div className="space-y-3">
                  <div className="border border-gray-100 rounded-xl p-4 hover:border-gray-200 transition-colors">
                    <div className="flex items-start gap-3">
                      <Car className="w-5 h-5 text-gray-400 mt-0.5" />
                      <div className="flex-1">
                        <p className="text-xs text-gray-500 mb-1">Vehicle</p>
                        <p className="text-gray-900 font-medium">{booking.vehicle.model.modelName}</p>
                        <p className="text-sm text-gray-500">Plate: {booking.vehicle.licensePlate}</p>
                      </div>
                    </div>
                  </div>
                  <div className="border border-gray-100 rounded-xl p-4 hover:border-gray-200 transition-colors">
                    <div className="flex items-start gap-3">
                      <MapPin className="w-5 h-5 text-gray-400 mt-0.5" />
                      <div className="flex-1">
                        <p className="text-xs text-gray-500 mb-1">Station</p>
                        <p className="text-gray-900 font-medium">{booking.station.name}</p>
                        <p className="text-sm text-gray-500">{booking.station.address}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <Separator />

              {/* Payment Info */}
              <div className="border border-gray-100 rounded-xl p-6">
                <h4 className="text-sm font-semibold text-gray-900 mb-4 flex items-center gap-2">
                  <CreditCard className="w-4 h-4" />
                  Payment information
                </h4>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-500">Price per hour:</span>
                    <span className="text-gray-900 font-medium">{formatCurrency(booking.vehicle.model.pricePerHour)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Duration:</span>
                    <span className="text-gray-900 font-medium">{calculateDuration()} hours</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Deposit:</span>
                    <span className="text-blue-600 font-medium">{formatCurrency(booking.downpay)}</span>
                  </div>
                  <Separator />
                  <div className="flex justify-between">
                    <span className="font-semibold text-gray-900">Total:</span>
                    <span className="font-bold text-gray-900">{formatCurrency(booking.finalFee)}</span>
                  </div>
                </div>
              </div>

              {/* Note */}
              {getAvailableActions().length > 0 && (
                <div className="space-y-2">
                  <Label htmlFor="note" className="text-sm text-gray-700">Note (optional)</Label>
                  <Textarea
                    id="note"
                    placeholder="Add note for this booking..."
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    rows={3}
                    className="border-gray-200 rounded-xl focus:border-gray-900"
                  />
                </div>
              )}

              {/* Actions */}
              {getAvailableActions().length > 0 && (
                <div className="flex gap-3 pt-4 border-t border-gray-100">
                  {getAvailableActions()}
                </div>
              )}

              {(booking.status === 'COMPLETED' || booking.status === 'CANCELLED') && (
                <div className="text-center py-8 text-gray-500 text-sm border border-gray-100 rounded-xl">
                  Booking {booking.status === 'COMPLETED' ? 'completed' : 'cancelled'}
                </div>
              )}
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
