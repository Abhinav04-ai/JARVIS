# JARVIS - AI Personal Assistant Desktop Application

[![Node.js](https://img.shields.io/badge/Node.js-18%2B-green?logo=node.js&logoColor=white)](https://nodejs.org/)
[![Python](https://img.shields.io/badge/Python-3.8%2B-blue?logo=python&logoColor=white)](https://www.python.org/)
[![Electron](https://img.shields.io/badge/Electron-Latest-47848F?logo=electron&logoColor=white)](https://www.electronjs.org/)
[![Claude AI](https://img.shields.io/badge/Claude%20AI-Powered-purple)](https://www.anthropic.com/)
[![MIT License](https://img.shields.io/badge/License-MIT-yellow)](LICENSE)

> A futuristic AI-powered personal assistant desktop application inspired by Tony Stark's JARVIS. Control your computer with natural voice commands and interact with an Iron Man HUD interface.

![JARVIS Interface Preview](preview.png)

## ✨ Features

### 🎙️ Voice Control
- **Voice Input** - Speak commands naturally using Web Speech API
- **Voice Output** - Listen to JARVIS responses with text-to-speech synthesis
- **Smart Recognition** - Understands context and intent behind commands
- **Real-time Waveform** - Visual feedback while listening

### 💻 System Control
- ✅ Launch/close applications (Chrome, Spotify, VSCode, etc.)
- ✅ Take screenshots and save to Desktop
- ✅ Control system volume (up, down, mute)
- ✅ Power management (shutdown, restart, sleep, lock screen)
- ✅ Real-time CPU/RAM/Disk monitoring

### 📁 File Management
- ✅ Create files and folders on Desktop
- ✅ List directory contents
- ✅ Open folders in explorer (Downloads, Desktop, Documents)
- ✅ Delete files with confirmation

### 🌐 Web & Search
- ✅ Google search integration
- ✅ YouTube search and video playback
- ✅ Open websites directly
- ✅ Browse GitHub, Google, YouTube

### 🧠 AI Conversations
- ✅ Ask JARVIS general questions
- ✅ Get jokes, translations, summaries
- ✅ Draft emails and documents
- ✅ Get instant answers using Claude AI
- ✅ Full conversation memory and context

### 🎨 UI/UX
- **Futuristic HUD Design** - Iron Man arc reactor aesthetic
- **Animated Waveforms** - Visual feedback during listening
- **Hexagon Grid Background** - Dynamic animated grid
- **Glowing Cyan/Blue Colors** - Cyberpunk neon aesthetic
- **Responsive Design** - Works on desktop and laptop screens
- **Real-time Stats** - CPU, RAM, and time display

## 🛠 Tech Stack

| Component | Technology | Purpose |
|-----------|-----------|---------|
| **Frontend** | Electron.js + HTML5/CSS3/JS | Desktop application framework |
| **UI Framework** | Vanilla JS + CSS Grid | Responsive interface |
| **Fonts** | Google Fonts (Orbitron, Rajdhani) | Futuristic typography |
| **Backend** | Python FastAPI | REST API server |
| **AI Engine** | Anthropic Claude API | Natural language processing |
| **Voice Input** | Web Speech API | Speech recognition |
| **Voice Output** | Web Speech Synthesis API | Text-to-speech |
| **System Access** | Python subprocess, psutil, pyautogui | OS operations |
| **Database** | In-memory conversation history | Context preservation |

## 🚀 Quick Start

### Prerequisites
- **Node.js** 18+ ([Download](https://nodejs.org/))
- **Python** 3.8+ ([Download](https://www.python.org/))
- **Anthropic API Key** ([Get here](https://console.anthropic.com/))

### Installation (3 Simple Steps)

```bash
# 1. Clone and navigate
git clone <repo-url>
cd jarvis-ai

# 2. Run setup (automated)
setup.bat  # Windows
# OR
chmod +x setup.sh && ./setup.sh  # Mac/Linux

# 3. Add your API key to .env file
# (The setup script will prompt you)
```

### ▶️ Run JARVIS

**First Terminal** (Start the app):
```bash
npm start
```

**That's it!** The app will automatically start the Python backend and launch the Electron window.

## 🎯 Usage Examples

### Voice Commands
- *"Open Chrome"* → Launches Google Chrome
- *"What time is it?"* → Responds with current time
- *"Take a screenshot"* → Captures screen and saves to Desktop
- *"Search for machine learning"* → Opens Google search
- *"Tell me a joke"* → JARVIS tells a witty joke
- *"How much RAM am I using?"* → Shows system stats
- *"Open my Downloads"* → Opens Downloads folder
- *"Create a file called notes.txt"* → Creates file on Desktop
- *"Play Bohemian Rhapsody on YouTube"* → Searches YouTube

### Text Commands
- Type in the command box instead of speaking
- Press ENTER or click the send button
- Get instant responses with text-to-speech

## 📋 Supported Commands

### System
```
- Open [app name]
- Close [app name]
- Take a screenshot
- What time is it?
- What's the date?
- Shutdown / Restart / Sleep
- Lock screen
- Volume up / down / mute
```

### Files
```
- Create a file called [name]
- Create a folder called [name]
- Open Downloads / Desktop
- List files in [folder]
- Delete file [name]
```

### Web
```
- Search for [query]
- Open YouTube / Google / GitHub
- Play [song] on YouTube
```

### AI
```
- Tell me a joke
- What is [question]?
- Translate [text] to [language]
- Summarize [text]
- Write an email about [topic]
```

## 🎮 Keyboard Shortcuts

| Shortcut | Action |
|----------|--------|
| `SPACE` | Start listening (if not already listening) |
| `ESC` | Stop listening |
| `ENTER` | Send text command |
| `CTRL+R` | Reload app |
| `CTRL+I` | Toggle Developer Tools |

## 📁 Project Structure

```
jarvis-ai/
├── package.json                 # Electron dependencies
├── main.js                      # Electron main process
├── preload.js                   # Electron security context
├── index.html                   # UI markup
├── renderer.js                  # Frontend logic & voice
├── style.css                    # Futuristic HUD styling
├── favicon.ico                  # App icon
├── backend/
│   ├── server.py               # FastAPI REST server
│   ├── jarvis_brain.py         # Claude AI integration
│   ├── system_control.py       # OS operations
│   └── requirements.txt         # Python dependencies
├── assets/
│   └── sounds/                 # (Future) Audio files
├── .env.example                # API key template
└── README.md                   # This file
```

## ⚙️ Configuration

### Add Your API Key

1. **Get API Key**: Sign up at [Anthropic Console](https://console.anthropic.com/)
2. **Copy `.env.example` to `.env`**:
   ```bash
   cp .env.example .env
   ```
3. **Add your key**:
   ```
   ANTHROPIC_API_KEY=sk_your_actual_key_here
   ```

### Environment Variables
```env
ANTHROPIC_API_KEY=sk_YOUR_KEY_HERE    # Required
```

## 🔧 Troubleshooting

### "Backend connection failed"
- Ensure Python is installed: `python --version`
- Check if port 8765 is available
- Wait 3-5 seconds for backend to start

### "Speech recognition not working"
- Use Chrome, Edge, or Safari (best support)
- Check microphone permissions in browser
- Reload the app (Ctrl+R)

### "API key error"
- Verify API key in `.env` file
- Check if key starts with `sk_`
- Restart the app after updating .env

### "Can't open applications"
- Use the full app name: "Google Chrome" not just "Chrome"
- Or use exact executable name on Windows
- Some apps may have different paths

### Python dependency errors
- Run: `pip install -r backend/requirements.txt`
- Or re-run: `setup.bat` (Windows) or `setup.sh` (Mac/Linux)

## 🌟 Advanced Features

### System Monitoring
JARVIS displays real-time statistics:
- **CPU Usage** - Processor utilization percentage
- **RAM Usage** - Memory consumption percentage
- **Time** - Current system time with seconds
- **Statistics** - Updates every 2 seconds

### Conversation Memory
- JARVIS remembers recent conversation context
- Maintains up to 10 recent exchanges
- Provides intelligent responses based on history

### Cross-Platform Support
- **Windows** - Full support with .bat setup script
- **macOS** - Support with .sh setup script
- **Linux** - Support with .sh setup script
- Auto-detects OS and uses correct commands

## 📊 Performance

- **Startup Time**: ~3-5 seconds
- **Command Response**: <1 second (varies with Claude API)
- **Voice Recognition**: Real-time (varies with audio quality)
- **Memory Usage**: ~150-250 MB
- **Backend Port**: 8765 (configurable)

## 🎨 Customization

### Change Colors
Edit `style.css`:
```css
--primary-color: #00d4ff;     /* Cyan */
--secondary-color: #0066ff;   /* Blue */
--background: #0a0e1a;        /* Dark */
```

### Change AI Personality
Edit `backend/jarvis_brain.py` - `SYSTEM_PROMPT` variable

### Change App Name/Icon
Edit `main.js` and replace `favicon.ico`

## 🚀 Deployment

### Build Executable
```bash
npm run dist
```

Creates installers for Windows/Mac/Linux in `dist/` folder.

### Development Mode
```bash
npm run dev
```

Runs with DevTools open for debugging.

## 📝 License

MIT License - Feel free to use this project for personal and commercial use.

## 🙏 Credits

Built with:
- **Electron** - Desktop application framework
- **FastAPI** - Modern Python web framework
- **Claude AI** - Powered by Anthropic
- **Web Speech API** - Browser voice recognition

## 📧 Support

For issues, feature requests, or questions:
1. Check the troubleshooting section above
2. Review the examples in this README
3. Check environment variables and API keys
4. Review browser console (DevTools) for errors

## 🎯 Future Enhancements

- [ ] Custom voice profiles and wake words
- [ ] Multi-language support
- [ ] Cloud sync for commands history
- [ ] Mobile companion app
- [ ] Advanced automation routines
- [ ] Smart home integration
- [ ] Calendar and reminders
- [ ] Email integration
- [ ] Advanced natural language understanding
- [ ] Offline mode with local AI

---

**Built as a portfolio project to showcase AI integration, Electron development, and Python backend engineering.**

*"Good morning, sir. All systems operational."* - JARVIS
