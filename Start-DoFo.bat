@echo off
title DoFo Pet Adoption & Marketplace
echo ========================================================
echo   Starting DoFo Pet Adoption & Marketplace...
echo   Please wait 3 seconds, browser will open!
echo ========================================================

cd /d "%~dp0"
if not exist "run-dev.js" (
  cd /d "%~dp0\DoFO ADOTION & MARKET"
)

start "" cmd /c "timeout /t 4 /nobreak >nul && start http://localhost:3000"

node run-dev.js
