const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electronAPI', {
  onStartRecording: (callback) => ipcRenderer.on('start-recording', callback),
  onStopRecording: (callback) => ipcRenderer.on('stop-recording', callback),
  onOpenSettings: (callback) => ipcRenderer.on('open-settings', callback),
  transcribeAudio: (buffer) => ipcRenderer.invoke('transcribe-audio', buffer),
  reviseText: (text) => ipcRenderer.invoke('revise-text', text),
  pasteText: (text) => ipcRenderer.invoke('paste-text', text),
  getConfig: () => ipcRenderer.invoke('get-config'),
  saveConfig: (config) => ipcRenderer.invoke('save-config', config),
  hasApiKeys: () => ipcRenderer.invoke('has-api-keys'),
  getHistory: () => ipcRenderer.invoke('get-history'),
  addHistory: (entry) => ipcRenderer.invoke('add-history', entry),
  clearHistory: () => ipcRenderer.invoke('clear-history'),
  copyHistoryItem: (text) => ipcRenderer.invoke('copy-history-item', text),
  setTrayState: (state) => ipcRenderer.invoke('set-tray-state', state),
  quitApp: () => ipcRenderer.invoke('quit-app'),
  updateShortcut: (shortcut) => ipcRenderer.invoke('update-shortcut', shortcut),
  getShortcut: () => ipcRenderer.invoke('get-shortcut'),
  getVersion: () => ipcRenderer.invoke('get-version'),
});
