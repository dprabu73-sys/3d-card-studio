@echo off
title 3D Celebration Card ^& 4K Video Studio
cd /d "%~dp0"
echo Starting Standalone 3D Celebration Card ^& 4K/8K Video Studio...
start /min "" node server.js
timeout /t 2 /nobreak >nul
where msedge >nul 2>&1
if %errorlevel%==0 (
  start "" msedge --app=http://127.0.0.1:8787/ --window-size=1420,880
) else (
  start "" http://127.0.0.1:8787/
)
echo Studio launched with True 4K/8K FFmpeg Master Video Engine!
