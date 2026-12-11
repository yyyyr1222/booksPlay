@echo off
chcp 65001 >nul
setlocal enabledelayedexpansion

echo ========================================================================
echo   Lab2-bookPlay : Equipments, Menus ^& Bookings API (NestJS v1)
echo   Windows 10 / 11 Compatibility Check (Edition 2026)
echo ========================================================================
echo.

echo [CHECK 1/2] กำลังตรวจสอบระบบปฏิบัติการ (Windows 10 / 11)...
for /f "usebackq tokens=1,2,3 delims=|" %%a in (`powershell -NoProfile -Command "$os = Get-CimInstance Win32_OperatingSystem; Write-Output ($os.Caption + '|' + $os.Version + '|' + $os.BuildNumber)"`) do (
    set "OS_NAME=%%a"
    set "OS_VER=%%b"
    set "OS_BUILD=%%c"
)

if not defined OS_BUILD (
    echo [WARN] ไม่สามารถอ่านค่าผ่าน PowerShell ได้ กำลังตรวจสอบจาก Registry...
    for /f "tokens=3" %%b in ('reg query "HKLM\SOFTWARE\Microsoft\Windows NT\CurrentVersion" /v CurrentBuildNumber 2^>nul ^| findstr /i CurrentBuildNumber') do set "OS_BUILD=%%b"
    set "OS_NAME=Microsoft Windows"
    set "OS_VER=Unknown"
)

echo   - OS Name     : !OS_NAME!
echo   - OS Version  : !OS_VER!
echo   - Build Number: !OS_BUILD!

set /a BUILD_NUM=!OS_BUILD! 2>nul
if !BUILD_NUM! LSS 10240 (
    echo [ERROR] ระบบปฏิบัติการนี้ต่ำกว่า Windows 10 - Build !BUILD_NUM! ไม่รองรับการทำงาน
    pause
    exit /b 1
) else if !BUILD_NUM! GEQ 22000 (
    echo [OK] ตรวจพบ Windows 11 - Build !BUILD_NUM! รองรับการทำงาน [2026 Ready]
) else (
    echo [OK] ตรวจพบ Windows 10 - Build !BUILD_NUM! รองรับการทำงาน [2026 Ready]
)
echo.

echo [CHECK 2/2] กำลังตรวจสอบ Node.js และ npm...
where node >nul 2>&1
if %errorlevel% neq 0 (
    echo [ERROR] ไม่พบ Node.js ในเครื่อง กรุณาติดตั้ง Node.js LTS แนะนำ v20 หรือ v22+
    echo ดาวน์โหลดได้ที่: https://nodejs.org/
    pause
    exit /b 1
)

for /f "tokens=*" %%v in ('node -v') do set "NODE_VER=%%v"
for /f "tokens=*" %%v in ('call npm -v') do set "NPM_VER=%%v"
echo   - Node.js     : !NODE_VER!
echo   - npm         : v!NPM_VER!
echo.

echo [STEP 1/4] กำลังติดตั้ง Dependencies (npm install)...
call npm install
if %errorlevel% neq 0 (
    echo [ERROR] ติดตั้ง Dependencies ไม่สำเร็จ
    pause
    exit /b 1
)
echo.

echo [STEP 2/4] กำลัง Build โปรเจกต์ (npm run build)...
call npm run build
if %errorlevel% neq 0 (
    echo [ERROR] Build โปรเจกต์ไม่สำเร็จ
    pause
    exit /b 1
)
echo.

echo [STEP 3/4] กำลังรัน Unit Tests ทั้ง 3 โมดูล (npm test)...
call npm test
if %errorlevel% neq 0 (
    echo [ERROR] Unit Tests มีข้อผิดพลาด
    pause
    exit /b 1
)
echo.

echo [STEP 4/4] กำลังรัน E2E Tests ครบทุกเส้นทาง (npm run test:e2e)...
call npm run test:e2e
if %errorlevel% neq 0 (
    echo [ERROR] E2E Tests มีข้อผิดพลาด
    pause
    exit /b 1
)
echo.

echo ========================================================================
echo   สำเร็จทั้งหมด! equipments, menus, bookings ผ่านการทดสอบครบทุกกรณี
echo   - API Base URL : http://localhost:3000/v1
echo   - ไฟล์ทดสอบ    : http/equipments.http, http/menus.http, http/bookings.http
echo ========================================================================
echo.
set /p RUN_DEV="ต้องการเปิดเซิร์ฟเวอร์พัฒนา (npm run start:dev) ตอนนี้เลยหรือไม่? (Y/N): "
if /i "%RUN_DEV%"=="Y" (
    echo.
    echo [INFO] กำลังเริ่มเซิร์ฟเวอร์ที่ http://localhost:3000 ... กด Ctrl+C เพื่อหยุด
    call npm run start:dev
)

pause