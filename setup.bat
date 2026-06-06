@echo off
setlocal enabledelayedexpansion

echo.
echo ╔════════════════════════════════════════════════════════════════╗
echo ║                  JARVIS - Setup Automation                     ║
echo ║            AI Personal Assistant Desktop Application           ║
echo ╚════════════════════════════════════════════════════════════════╝
echo.

REM Check Node.js
echo [1/5] Checking Node.js installation...
node --version >nul 2>&1
if errorlevel 1 (
    echo ERROR: Node.js not found. Please install from https://nodejs.org/
    pause
    exit /b 1
) else (
    echo ✓ Node.js found: 
    node --version
)

REM Check Python
echo.
echo [2/5] Checking Python installation...
python --version >nul 2>&1
if errorlevel 1 (
    echo ERROR: Python not found. Please install from https://www.python.org/
    pause
    exit /b 1
) else (
    echo ✓ Python found: 
    python --version
)

REM Install Node.js dependencies
echo.
echo [3/5] Installing Node.js dependencies...
call npm install
if errorlevel 1 (
    echo ERROR: npm install failed
    pause
    exit /b 1
)
echo ✓ Node.js dependencies installed

REM Install Python dependencies
echo.
echo [4/5] Installing Python dependencies...
pip install -r backend\requirements.txt
if errorlevel 1 (
    echo ERROR: pip install failed
    pause
    exit /b 1
)
echo ✓ Python dependencies installed

REM Create .env file if it doesn't exist
echo.
echo [5/5] Setting up configuration...
if not exist ".env" (
    copy .env.example .env
    echo ✓ Created .env file
) else (
    echo ✓ .env file already exists
)

REM Check for API key
echo.
echo ╔════════════════════════════════════════════════════════════════╗
echo ║              IMPORTANT: Add Your Anthropic API Key             ║
echo ╚════════════════════════════════════════════════════════════════╝
echo.
echo 1. Get your API key from: https://console.anthropic.com/
echo 2. Open the file: .env
echo 3. Replace 'your_anthropic_api_key_here' with your actual key
echo 4. Save the file
echo.
echo Example:
echo   ANTHROPIC_API_KEY=sk_ant_abc123xyz...
echo.

REM Ask if user wants to edit .env
set /p EDIT_ENV="Would you like to edit the .env file now? (y/n): "
if /i "%EDIT_ENV%"=="y" (
    start notepad .env
    timeout /t 3 /nobreak
)

echo.
echo ╔════════════════════════════════════════════════════════════════╗
echo ║                      Setup Complete! ✓                         ║
echo ╚════════════════════════════════════════════════════════════════╝
echo.
echo TO START JARVIS, RUN:
echo   npm start
echo.
echo The app will automatically:
echo   1. Start the Python backend (FastAPI server on port 8765)
echo   2. Open the Electron window with the JARVIS interface
echo   3. Connect voice input/output and AI processing
echo.
echo TIP: Press SPACE to speak, or type commands directly
echo.
pause
