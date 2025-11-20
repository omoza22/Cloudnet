@echo off
echo Verifying CloudNet Solutions build for cPanel...
echo.

echo Checking required files:
echo.

if exist "dist\index.html" (
    echo ✅ index.html found
) else (
    echo ❌ index.html missing - run build:cpanel first
    goto :error
)

if exist "dist\.htaccess" (
    echo ✅ .htaccess found
) else (
    echo ❌ .htaccess missing - check public\.htaccess
    goto :error
)

if exist "dist\assets" (
    echo ✅ assets folder found
) else (
    echo ❌ assets folder missing - build may have failed
    goto :error
)

if exist "dist\src\assets\cloudnet-logo.png" (
    echo ✅ CloudNet logo found
) else (
    echo ❌ CloudNet logo missing
    goto :error
)

echo.
echo ✅ All required files present!
echo ✅ Your build is ready for cPanel upload!
echo.
echo Next steps:
echo 1. Login to your cPanel
echo 2. Open File Manager
echo 3. Go to public_html folder
echo 4. Upload ALL contents from 'dist' folder
echo 5. Your site will be live!
echo.
goto :end

:error
echo.
echo ❌ Build verification failed!
echo Please run: npm run build:cpanel
echo Then try verification again.
echo.

:end
pause