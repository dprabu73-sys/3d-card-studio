@echo off
title 3D Celebration Card ^& Video Studio
cd /d "%~dp0"
echo Starting 3D Celebration Card ^& Video Studio...
start /min "" python -m http.server 8787 --bind 127.0.0.1
timeout /t 2 /nobreak >nul
where msedge >nul 2>&1
if %errorlevel%==0 (
  start "" msedge --app=http://127.0.0.1:8787/ --window-size=1400,860
) else (
  start "" http://127.0.0.1:8787/
)
echo Studio launched! Keep the minimized Python server open while using offline export.
