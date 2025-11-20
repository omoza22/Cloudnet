@echo off
echo Building CloudNet Solutions website for cPanel deployment...
echo.

echo [1/3] Cleaning previous builds...
if exist dist rmdir /s /q dist

echo [2/3] Building project for cPanel...
npm run build:cpanel

echo [3/3] Build complete!
echo.
echo Your cPanel-ready files are in the 'dist' folder.
echo Upload ALL CONTENTS of 'dist' folder to your cPanel public_html directory.
echo.
echo IMPORTANT: Copy everything INSIDE dist folder, not the dist folder itself.
echo Your .htaccess file is already included for proper routing.
echo.
echo For deployment instructions, see DEPLOYMENT.md
pause