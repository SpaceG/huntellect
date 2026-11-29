const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('desk', {
  loadLogs: () => ipcRenderer.invoke('logs:load'),
  login: (email, password) => ipcRenderer.invoke('auth:login', { email, password }),
  forget: () => ipcRenderer.invoke('auth:forget'),
  logout: () => ipcRenderer.invoke('auth:logout'),
  save: (document, mode) => ipcRenderer.invoke('logs:save', { document, mode }),
  openExternal: url => ipcRenderer.invoke('open:external', url),
  mutate: (mutateUrl, action) => ipcRenderer.invoke('logs:mutate', { mutateUrl, action }),
  setLocale: lang => ipcRenderer.invoke('app:locale', lang),
  authImage: url => ipcRenderer.invoke('image:fetch', url),
});
