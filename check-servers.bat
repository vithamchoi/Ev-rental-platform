@echo off
chcp 65001 >nul
echo ================================================
echo    KIỂM TRA TRẠNG THÁI SERVERS
echo ================================================
echo.

REM Kiểm tra Frontend
echo [Frontend - Port 3000]
netstat -ano | findstr :3000 >nul
if %errorlevel% equ 0 (
    echo ✅ ĐANG CHẠY
    for /f "tokens=5" %%a in ('netstat -ano ^| findstr :3000') do (
        echo    PID: %%a
    )
    powershell -Command "try { $response = Invoke-WebRequest -Uri 'http://localhost:3000' -Method GET -TimeoutSec 2; Write-Host '    HTTP Status:' $response.StatusCode } catch { Write-Host '    HTTP Status: Không thể kết nối' }"
) else (
    echo ❌ KHÔNG CHẠY
)

echo.
echo [Backend - Port 8080]
netstat -ano | findstr :8080 >nul
if %errorlevel% equ 0 (
    echo ✅ ĐANG CHẠY
    for /f "tokens=5" %%a in ('netstat -ano ^| findstr :8080') do (
        echo    PID: %%a
    )
    powershell -Command "try { $response = Invoke-WebRequest -Uri 'http://localhost:8080/api/stations' -Method GET -TimeoutSec 2; Write-Host '    HTTP Status:' $response.StatusCode } catch { Write-Host '    HTTP Status: Không thể kết nối' }"
) else (
    echo ❌ KHÔNG CHẠY
)

echo.
echo ================================================
pause
