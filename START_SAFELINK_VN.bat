@echo off
chcp 65001 >nul
title SafeLink VN — Kỷ Nguyên Vươn Mình
echo.
echo ================================================================
echo   SafeLink VN — Phiên bản Kỷ Nguyên Vươn Mình (Ngoại tuyến)
echo ================================================================
echo.

cd /d "%~dp0"

where node >nul 2>nul
if %ERRORLEVEL%==0 (
    if exist "node_modules\express" (
        echo [OK] Đang khởi động máy chủ Node.js cục bộ tại http://localhost:3000 ...
        start "" http://localhost:3000
        node server.js
        goto :end
    )
)

echo [OK] Mở trực tiếp giao diện web ngoại tuyến (docs\index.html)...
start "" "%~dp0docs\index.html"
echo.
echo Đã mở SafeLink VN trong trình duyệt mặc định!
echo Mẹo: Toàn bộ mô hình AI chạy trực tiếp trên máy bạn, không cần Internet.
echo.
pause

:end
