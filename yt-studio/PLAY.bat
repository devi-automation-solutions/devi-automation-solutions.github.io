@echo off
title Devi Automation Solutions - YouTube Content Studio
cd /d "%~dp0"
where python >nul 2>nul
if %ERRORLEVEL%==0 (
  echo Starting local server on http://127.0.0.1:8085 ...
  start "" http://127.0.0.1:8085/
  python -m http.server 8085
  goto :eof
)
where node >nul 2>nul
if %ERRORLEVEL%==0 (
  echo Starting local server using npx serve ...
  start "" http://127.0.0.1:8085/
  npx -y serve -l 8085 .
  goto :eof
)
echo Opening index.html directly in your default browser...
start "" "index.html"
