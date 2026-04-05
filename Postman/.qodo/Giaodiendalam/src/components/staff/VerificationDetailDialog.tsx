import { useState } from 'react';
import { Button } from '../ui/button';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '../ui/dialog';
import { toast } from 'sonner';
import { CheckCircle, XCircle, FileText, Image as ImageIcon } from 'lucide-react';

interface PendingUser {
  userId: number;
  fullName: string;
  email: string;
  phone: string;
  cccd: string;
  gplx: string;
  cccdPath1: string;
  cccdPath2: string;
  gplxPath1: string;
  gplxPath2: string;
  selfiePath: string;
}

interface VerificationDetailDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  user: PendingUser;
  authToken: string;
  onVerificationComplete: () => void;
}

export function VerificationDetailDialog({
  open,
  onOpenChange,
  user,
  authToken,
  onVerificationComplete,
}: VerificationDetailDialogProps) {
  const [rejectionReason, setRejectionReason] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  const handleApprove = async () => {
    setIsProcessing(true);
    try {
      // Simulate approval with mock data
      setTimeout(() => {
        toast.success('Đã duyệt xác minh thành công!');
        setIsProcessing(false);
        onVerificationComplete();
      }, 1000);
    } catch (error: any) {
      toast.error(error.message || 'Xác minh thất bại');
      setIsProcessing(false);
    }
  };

  const handleReject = async () => {
    if (!rejectionReason.trim()) {
      toast.error('Vui lòng nhập lý do từ chối');
      return;
    }

    setIsProcessing(true);
    try {
      // Simulate rejection with mock data
      setTimeout(() => {
        toast.success('Đã từ chối xác minh');
        setIsProcessing(false);
        onVerificationComplete();
      }, 1000);
    } catch (error: any) {
      toast.error(error.message || 'Từ chối thất bại');
      setIsProcessing(false);
    }
  };

  const getImageUrl = (path: string) => {
    if (!path) return null;
    // For demo, images are already full URLs
    if (path.startsWith('http')) return path;
    // In production with backend, prepend backend URL
    return `http://localhost:8080${path}`;
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Xác minh tài khoản</DialogTitle>
          <DialogDescription>
            Kiểm tra thông tin và giấy tờ của khách hàng
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* User Info */}
          <div className="p-4 bg-gray-50 rounded-lg space-y-2">
            <h4 className="mb-3 flex items-center gap-2">
              <FileText className="w-4 h-4" />
              Thông tin cá nhân
            </h4>
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div>
                <span className="text-gray-600">Họ tên:</span>
                <p className="font-semibold">{user.fullName}</p>
              </div>
              <div>
                <span className="text-gray-600">Email:</span>
                <p className="font-semibold">{user.email}</p>
              </div>
              <div>
                <span className="text-gray-600">Số điện thoại:</span>
                <p className="font-semibold">{user.phone}</p>
              </div>
              <div>
                <span className="text-gray-600">Số CCCD:</span>
                <p className="font-semibold">{user.cccd || 'Chưa có'}</p>
              </div>
              <div>
                <span className="text-gray-600">Số GPLX:</span>
                <p className="font-semibold">{user.gplx || 'Chưa có'}</p>
              </div>
            </div>
          </div>

          {/* Document Images */}
          <div>
            <h4 className="mb-3 flex items-center gap-2">
              <ImageIcon className="w-4 h-4" />
              Hình ảnh giấy tờ
            </h4>
            
            <div className="grid grid-cols-2 gap-4">
              {/* CCCD Front */}
              {user.cccdPath1 && (
                <div>
                  <Label className="text-xs text-gray-600 mb-2 block">CCCD mặt trước</Label>
                  <div className="border-2 rounded-lg overflow-hidden aspect-[3/2] bg-gray-100">
                    <img
                      src={getImageUrl(user.cccdPath1) || ''}
                      alt="CCCD mặt trước"
                      className="w-full h-full object-contain"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iI2VlZSIvPjx0ZXh0IHg9IjUwJSIgeT0iNTAlIiBmb250LXNpemU9IjE0IiBmaWxsPSIjOTk5IiBkb21pbmFudC1iYXNlbGluZT0ibWlkZGxlIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIj5ObyBJbWFnZTwvdGV4dD48L3N2Zz4=';
                      }}
                    />
                  </div>
                </div>
              )}

              {/* CCCD Back */}
              {user.cccdPath2 && (
                <div>
                  <Label className="text-xs text-gray-600 mb-2 block">CCCD mặt sau</Label>
                  <div className="border-2 rounded-lg overflow-hidden aspect-[3/2] bg-gray-100">
                    <img
                      src={getImageUrl(user.cccdPath2) || ''}
                      alt="CCCD mặt sau"
                      className="w-full h-full object-contain"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iI2VlZSIvPjx0ZXh0IHg9IjUwJSIgeT0iNTAlIiBmb250LXNpemU9IjE0IiBmaWxsPSIjOTk5IiBkb21pbmFudC1iYXNlbGluZT0ibWlkZGxlIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIj5ObyBJbWFnZTwvdGV4dD48L3N2Zz4=';
                      }}
                    />
                  </div>
                </div>
              )}

              {/* GPLX Front */}
              {user.gplxPath1 && (
                <div>
                  <Label className="text-xs text-gray-600 mb-2 block">GPLX mặt trước</Label>
                  <div className="border-2 rounded-lg overflow-hidden aspect-[3/2] bg-gray-100">
                    <img
                      src={getImageUrl(user.gplxPath1) || ''}
                      alt="GPLX mặt trước"
                      className="w-full h-full object-contain"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iI2VlZSIvPjx0ZXh0IHg9IjUwJSIgeT0iNTAlIiBmb250LXNpemU9IjE0IiBmaWxsPSIjOTk5IiBkb21pbmFudC1iYXNlbGluZT0ibWlkZGxlIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIj5ObyBJbWFnZTwvdGV4dD48L3N2Zz4=';
                      }}
                    />
                  </div>
                </div>
              )}

              {/* GPLX Back */}
              {user.gplxPath2 && (
                <div>
                  <Label className="text-xs text-gray-600 mb-2 block">GPLX mặt sau</Label>
                  <div className="border-2 rounded-lg overflow-hidden aspect-[3/2] bg-gray-100">
                    <img
                      src={getImageUrl(user.gplxPath2) || ''}
                      alt="GPLX mặt sau"
                      className="w-full h-full object-contain"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iI2VlZSIvPjx0ZXh0IHg9IjUwJSIgeT0iNTAlIiBmb250LXNpemU9IjE0IiBmaWxsPSIjOTk5IiBkb21pbmFudC1iYXNlbGluZT0ibWlkZGxlIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIj5ObyBJbWFnZTwvdGV4dD48L3N2Zz4=';
                      }}
                    />
                  </div>
                </div>
              )}

              {/* Selfie */}
              {user.selfiePath && (
                <div className="col-span-2">
                  <Label className="text-xs text-gray-600 mb-2 block">Ảnh selfie cầm CCCD</Label>
                  <div className="border-2 rounded-lg overflow-hidden aspect-[3/2] bg-gray-100 max-w-md mx-auto">
                    <img
                      src={getImageUrl(user.selfiePath) || ''}
                      alt="Selfie"
                      className="w-full h-full object-contain"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iI2VlZSIvPjx0ZXh0IHg9IjUwJSIgeT0iNTAlIiBmb250LXNpemU9IjE0IiBmaWxsPSIjOTk5IiBkb21pbmFudC1iYXNlbGluZT0ibWlkZGxlIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIj5ObyBJbWFnZTwvdGV4dD48L3N2Zz4=';
                      }}
                    />
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Rejection Reason */}
          <div className="space-y-2">
            <Label htmlFor="reason">Lý do từ chối (nếu có)</Label>
            <Textarea
              id="reason"
              placeholder="Nhập lý do từ chối xác minh..."
              value={rejectionReason}
              onChange={(e) => setRejectionReason(e.target.value)}
              rows={3}
            />
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3 pt-4 border-t">
            <Button
              onClick={handleReject}
              disabled={isProcessing}
              variant="destructive"
              className="flex-1"
            >
              <XCircle className="w-4 h-4 mr-2" />
              Từ chối
            </Button>
            <Button
              onClick={handleApprove}
              disabled={isProcessing}
              className="flex-1 bg-green-600 hover:bg-green-700"
            >
              <CheckCircle className="w-4 h-4 mr-2" />
              Duyệt
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
