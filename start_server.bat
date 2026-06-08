@echo off
title AgriPulse-360 Soil Health Backend Server
echo ========================================================
echo   AGRIPULSE-360: SOIL HEALTH ANALYSIS SYSTEM
echo ========================================================
echo.
echo Starting Backend API Server...
echo Opening http://localhost:3000 in default browser...
echo.
start http://localhost:3000
"C:\Program Files\nodejs\node.exe" server.js
if %errorlevel% neq 0 (
  echo.
  echo [ERROR] Failed to start server. Make sure you ran 'npm install' first.
  pause
)
