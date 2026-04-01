@echo off
echo ================================================
echo    SHAKEEL TRADERS ERP SYSTEM v1.2
echo    Starting Server...
echo ================================================
echo.

REM Check if node_modules exists
if not exist "node_modules\" (
    echo [INFO] Installing dependencies...
    call npm install
    echo.
)

echo [INFO] Starting server on port 3000...
echo [INFO] Access the application at: http://localhost:3000
echo [INFO] Login credentials:
echo        Username: admin
echo        Password: admin123
echo.
echo [INFO] Press Ctrl+C to stop the server
echo ================================================
echo.

node server-complete.js

pause
