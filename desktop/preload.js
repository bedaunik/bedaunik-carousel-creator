const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('bccDesktop', { done: () => ipcRenderer.send('rec-done') });
