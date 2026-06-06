// Renderer process - Frontend logic
const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
const speechRecognition = new SpeechRecognition();
const speechSynthesis = window.speechSynthesis;

let isListening = false;
let isProcessing = false;

// DOM Elements
const commandInput = document.getElementById('command-input');
const voiceBtn = document.getElementById('voice-btn');
const sendBtn = document.getElementById('send-btn');
const chatLog = document.getElementById('chat-log');
const listeningIndicator = document.getElementById('listening-indicator');
const waveBars = document.querySelectorAll('.wave-bar');

// Speech Recognition Setup
speechRecognition.continuous = false;
speechRecognition.interimResults = true;
speechRecognition.lang = 'en-US';

// Get current time
function updateTime() {
  const now = new Date();
  const hours = String(now.getHours()).padStart(2, '0');
  const minutes = String(now.getMinutes()).padStart(2, '0');
  document.getElementById('current-time').textContent = `${hours}:${minutes}`;
}

// Update system stats (poll backend)
async function updateSystemStats() {
  try {
    const response = await fetch('http://localhost:8765/stats');
    const data = await response.json();
    document.getElementById('cpu-usage').textContent = `${Math.round(data.cpu)}%`;
    document.getElementById('ram-usage').textContent = `${Math.round(data.ram)}%`;
  } catch (error) {
    console.log('Stats fetch error (backend may be starting)');
  }
}

// Waveform animation
function animateWaveform() {
  waveBars.forEach((bar, index) => {
    const height = Math.random() * 40 + 10;
    const newY1 = 50 - height / 2;
    const newY2 = 50 + height / 2;
    bar.setAttribute('y1', newY1);
    bar.setAttribute('y2', newY2);
  });
}

// Start listening
function startListening() {
  if (isListening || isProcessing) return;

  isListening = true;
  commandInput.value = '';
  voiceBtn.classList.add('listening');
  listeningIndicator.classList.remove('hidden');
  
  const waveformAnimation = setInterval(animateWaveform, 100);
  
  speechRecognition.start();

  setTimeout(() => {
    if (isListening) {
      clearInterval(waveformAnimation);
      stopListening();
    }
  }, 10000); // 10 second timeout
}

// Stop listening
function stopListening() {
  isListening = false;
  voiceBtn.classList.remove('listening');
  listeningIndicator.classList.add('hidden');
  
  // Reset waveform
  waveBars.forEach(bar => {
    bar.setAttribute('y1', 50);
    bar.setAttribute('y2', 50);
  });
  
  speechRecognition.stop();
}

// Send command to backend
async function sendCommand(command) {
  if (!command.trim() || isProcessing) return;

  isProcessing = true;
  
  // Add user message to chat
  addMessage(command, 'user');
  commandInput.value = '';

  try {
    const response = await fetch('http://localhost:8765/command', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text: command })
    });

    const data = await response.json();
    const jarvisResponse = data.response || 'I did not understand that command, sir.';
    
    // Add Jarvis response to chat
    addMessage(jarvisResponse, 'jarvis');
    
    // Speak response aloud
    speakText(jarvisResponse);
  } catch (error) {
    const errorMsg = 'I\'m afraid the connection is unavailable, sir.';
    addMessage(errorMsg, 'jarvis');
    speakText(errorMsg);
  } finally {
    isProcessing = false;
  }
}

// Text-to-speech
function speakText(text) {
  if (speechSynthesis.speaking) {
    speechSynthesis.cancel();
  }

  const utterance = new SpeechSynthesisUtterance(text);
  utterance.rate = 0.9;
  utterance.pitch = 1;
  utterance.volume = 1;
  
  speechSynthesis.speak(utterance);
}

// Add message to chat
function addMessage(text, type) {
  const messageDiv = document.createElement('div');
  messageDiv.className = `message ${type}-message`;
  
  const now = new Date();
  const time = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}:${String(now.getSeconds()).padStart(2, '0')}`;
  
  messageDiv.innerHTML = `<span class="timestamp">[${time}]</span> ${escapeHtml(text)}`;
  chatLog.appendChild(messageDiv);
  chatLog.scrollTop = chatLog.scrollHeight;
}

// Escape HTML
function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

// Event Listeners
voiceBtn.addEventListener('click', () => {
  if (isListening) {
    stopListening();
  } else {
    startListening();
  }
});

sendBtn.addEventListener('click', () => {
  sendCommand(commandInput.value);
});

commandInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') {
    sendCommand(commandInput.value);
  }
});

// Space bar to start listening, ESC to stop
document.addEventListener('keydown', (e) => {
  if (e.code === 'Space' && !commandInput.focused && !isListening) {
    e.preventDefault();
    startListening();
  }
  if (e.code === 'Escape' && isListening) {
    stopListening();
  }
});

// Speech Recognition Events
speechRecognition.onresult = (event) => {
  let interimTranscript = '';

  for (let i = event.resultIndex; i < event.results.length; i++) {
    const transcript = event.results[i][0].transcript;

    if (event.results[i].isFinal) {
      commandInput.value = transcript;
      stopListening();
      // Auto-send after recognition
      setTimeout(() => sendCommand(transcript), 300);
    } else {
      interimTranscript += transcript;
      commandInput.value = interimTranscript;
    }
  }
};

speechRecognition.onerror = (event) => {
  console.error('Speech recognition error:', event.error);
  if (event.error !== 'no-speech') {
    addMessage(`Speech error: ${event.error}`, 'jarvis');
  }
  stopListening();
};

speechRecognition.onend = () => {
  isListening = false;
};

// Initialize
document.addEventListener('DOMContentLoaded', () => {
  updateTime();
  updateSystemStats();
  
  // Update time every second
  setInterval(updateTime, 1000);
  
  // Update stats every 2 seconds
  setInterval(updateSystemStats, 2000);
  
  // Greeting message
  setTimeout(() => {
    const greeting = 'Good morning, sir. All systems operational. Ready for your commands.';
    addMessage(greeting, 'jarvis');
  }, 500);
});
