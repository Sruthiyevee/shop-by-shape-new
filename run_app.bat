@echo off
title Shop by Shape Launcher
echo ===================================================
echo   Shop by Shape (Decoupled Architecture)
echo ===================================================
echo.

rem Check for python
where py >nul 2>nul
if %ERRORLEVEL% equ 0 (
    set PYTHON_CMD=py
) else (
    where python >nul 2>nul
    if %ERRORLEVEL% equ 0 (
        set PYTHON_CMD=python
    ) else (
        echo [ERROR] Python is not installed or not in your PATH. Please install Python from https://python.org/
        pause
        exit /b 1
    )
)

rem Check for npm
where npm >nul 2>nul
if %ERRORLEVEL% neq 0 (
    echo [ERROR] npm is not installed or not in your PATH. 
    echo Please install Node.js from https://nodejs.org/ to run the Next.js frontend.
    pause
    exit /b 1
)

echo Launching FastAPI Backend (Port 8000)...
start "Shop by Shape - Backend" cmd /k "cd backend && %PYTHON_CMD% -m pip install -r requirements.txt && %PYTHON_CMD% -m uvicorn main:app --reload"

echo Launching Next.js Frontend (Port 3000)...
start "Shop by Shape - Frontend" cmd /k "cd frontend && if not exist node_modules (call npm install && call npm run dev) else (call npm run dev)"

echo.
echo Waiting a few moments for servers to initialize...
timeout /t 5 /nobreak >nul

echo Opening app in your default browser...
start http://localhost:3000

echo.
echo ===================================================
echo   App successfully launched!
echo ===================================================
echo - Web App: http://localhost:3000
echo - Backend API Docs: http://localhost:8000/docs
echo - Admin Dataset Dashboard: http://localhost:3000/admin/dataset
echo.
echo Both servers are actively running in their respective windows.
echo You can keep this launcher open or press any key to close this launcher window.
pause
