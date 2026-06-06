#!/bin/bash

echo ""
echo "╔════════════════════════════════════════════════════════════════╗"
echo "║                  JARVIS - Setup Automation                     ║"
echo "║            AI Personal Assistant Desktop Application           ║"
echo "╚════════════════════════════════════════════════════════════════╝"
echo ""

# Check Node.js
echo "[1/5] Checking Node.js installation..."
if ! command -v node &> /dev/null; then
    echo "ERROR: Node.js not found. Please install from https://nodejs.org/"
    exit 1
fi
echo "✓ Node.js found: $(node --version)"

# Check Python
echo ""
echo "[2/5] Checking Python installation..."
if ! command -v python3 &> /dev/null; then
    echo "ERROR: Python 3 not found. Please install from https://www.python.org/"
    exit 1
fi
echo "✓ Python found: $(python3 --version)"

# Install Node.js dependencies
echo ""
echo "[3/5] Installing Node.js dependencies..."
npm install
if [ $? -ne 0 ]; then
    echo "ERROR: npm install failed"
    exit 1
fi
echo "✓ Node.js dependencies installed"

# Install Python dependencies
echo ""
echo "[4/5] Installing Python dependencies..."
pip3 install -r backend/requirements.txt
if [ $? -ne 0 ]; then
    echo "ERROR: pip install failed"
    exit 1
fi
echo "✓ Python dependencies installed"

# Create .env file if it doesn't exist
echo ""
echo "[5/5] Setting up configuration..."
if [ ! -f ".env" ]; then
    cp .env.example .env
    echo "✓ Created .env file"
else
    echo "✓ .env file already exists"
fi

# Check for API key
echo ""
echo "╔════════════════════════════════════════════════════════════════╗"
echo "║              IMPORTANT: Add Your Anthropic API Key             ║"
echo "╚════════════════════════════════════════════════════════════════╝"
echo ""
echo "1. Get your API key from: https://console.anthropic.com/"
echo "2. Open the file: .env"
echo "3. Replace 'your_anthropic_api_key_here' with your actual key"
echo "4. Save the file"
echo ""
echo "Example:"
echo "  ANTHROPIC_API_KEY=sk_ant_abc123xyz..."
echo ""

read -p "Would you like to edit the .env file now? (y/n): " EDIT_ENV
if [[ "$EDIT_ENV" == "y" || "$EDIT_ENV" == "Y" ]]; then
    if command -v nano &> /dev/null; then
        nano .env
    elif command -v vim &> /dev/null; then
        vim .env
    else
        open .env  # macOS
    fi
fi

echo ""
echo "╔════════════════════════════════════════════════════════════════╗"
echo "║                      Setup Complete! ✓                         ║"
echo "╚════════════════════════════════════════════════════════════════╝"
echo ""
echo "TO START JARVIS, RUN:"
echo "  npm start"
echo ""
echo "The app will automatically:"
echo "  1. Start the Python backend (FastAPI server on port 8765)"
echo "  2. Open the Electron window with the JARVIS interface"
echo "  3. Connect voice input/output and AI processing"
echo ""
echo "TIP: Press SPACE to speak, or type commands directly"
echo ""
