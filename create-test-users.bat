@echo off
chcp 65001 >nul
echo ================================================
echo    TẠO 3 TÀI KHOẢN MẪU (USER/STAFF/ADMIN)
echo ================================================
echo.

REM Kiểm tra backend có chạy không
echo [1/4] Kiểm tra Backend...
curl -s -o nul -w "%%{http_code}" http://localhost:8080/api/stations >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Backend không chạy! Vui lòng start backend trước.
    echo    Chạy: start-dev-servers.bat
    pause
    exit /b 1
)
echo ✅ Backend đang chạy

REM Tạo 3 accounts qua API
echo.
echo [2/4] Đang tạo 3 accounts qua API...

powershell -Command "$body1 = @{ email='user@example.com'; password='User@123456'; fullName='Nguyen Van User'; phone='0901234567' } | ConvertTo-Json; try { $response = Invoke-WebRequest -Uri 'http://localhost:8080/api/auth/register' -Method POST -Body $body1 -ContentType 'application/json' -TimeoutSec 5; Write-Host '✅ User (EV_RENTER) created' } catch { Write-Host '⚠️  User might already exist or error:' $_.Exception.Message }"

powershell -Command "$body2 = @{ email='staff@example.com'; password='Staff@123456'; fullName='Tran Thi Staff'; phone='0902345678' } | ConvertTo-Json; try { $response = Invoke-WebRequest -Uri 'http://localhost:8080/api/auth/register' -Method POST -Body $body2 -ContentType 'application/json' -TimeoutSec 5; Write-Host '✅ Staff (STATION_STAFF) created' } catch { Write-Host '⚠️  Staff might already exist or error:' $_.Exception.Message }"

powershell -Command "$body3 = @{ email='admin@example.com'; password='Admin@123456'; fullName='Le Van Admin'; phone='0903456789' } | ConvertTo-Json; try { $response = Invoke-WebRequest -Uri 'http://localhost:8080/api/auth/register' -Method POST -Body $body3 -ContentType 'application/json' -TimeoutSec 5; Write-Host '✅ Admin created' } catch { Write-Host '⚠️  Admin might already exist or error:' $_.Exception.Message }"

echo.
echo [3/4] ⚠️  CẦN UPDATE ROLES TRONG DATABASE
echo.
echo Mặc định tất cả users đăng ký đều có role_id = 1 (EV_RENTER)
echo Bạn cần mở SQL Server Management Studio và chạy:
echo.
echo ---- SQL SCRIPT ----
echo -- Update Staff role
echo UPDATE users SET role_id = 2, station_id = 1 WHERE email = 'staff@example.com';
echo.
echo -- Update Admin role  
echo UPDATE users SET role_id = 3 WHERE email = 'admin@example.com';
echo.
echo -- Verify
echo SELECT u.user_id, u.email, u.full_name, r.role_name, u.station_id
echo FROM users u LEFT JOIN roles r ON u.role_id = r.role_id
echo WHERE u.email IN ('user@example.com', 'staff@example.com', 'admin@example.com');
echo ---- END ----
echo.

echo [4/4] THÔNG TIN ĐĂNG NHẬP
echo.
echo ┌─────────────────────────────────────────────────────┐
echo │ 1. EV_RENTER (User)                                 │
echo │    Email: user@example.com                          │
echo │    Password: User@123456                            │
echo │    ✅ Có thể dùng ngay sau khi chạy script          │
echo └─────────────────────────────────────────────────────┘
echo.
echo ┌─────────────────────────────────────────────────────┐
echo │ 2. STATION_STAFF (Nhân viên trạm)                   │
echo │    Email: staff@example.com                         │
echo │    Password: Staff@123456                           │
echo │    ⚠️  CẦN update role_id=2 và station_id trong DB │
echo └─────────────────────────────────────────────────────┘
echo.
echo ┌─────────────────────────────────────────────────────┐
echo │ 3. ADMIN (Quản trị viên)                            │
echo │    Email: admin@example.com                         │
echo │    Password: Admin@123456                           │
echo │    ⚠️  CẦN update role_id=3 trong DB               │
echo └─────────────────────────────────────────────────────┘
echo.
echo ================================================
echo Chi tiết xem file: DATABASE-ROLES-INFO.md
echo ================================================
pause
