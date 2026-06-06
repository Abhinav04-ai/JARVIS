const { contextBridge, ipcMain } = require('electron');

// Expose a limited API to the renderer process
contextBridge.exposeInMainWorld('electronAPI', {
  sendCommand: async (command) => {
    try {
      const response = await fetch('http://localhost:8765/command', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: command })
      });
      return await response.json();
    } catch (error) {
      console.error('Error sending command:', error);
      return { response: 'Connection error. Is the backend running?' };
    }
  }
});
