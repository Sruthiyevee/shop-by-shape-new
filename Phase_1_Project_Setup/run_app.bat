@echo off
title Shop by Shape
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
start cmd /k "cd backend && %PYTHON_CMD% -m pip install -r requirements.txt && %PYTHON_CMD% -m uvicorn main:app --reload"

echo Launching Next.js Frontend (Port 3000)...
start cmd /k "cd frontend && npm install && npm run dev"

echo.
echo Both servers are starting up in separate windows!
echo.
echo Frontend will be available at: http://localhost:3000
echo Backend API docs will be at: http://localhost:8000/docs
echo.
pause
