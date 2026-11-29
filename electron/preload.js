const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('appBridge', {
  onNewTask(callback) {
    ipcRenderer.on('menu:new-task', () => callback());
  },
  action(name) {
    return ipcRenderer.invoke('win:action', name);
  },
  getVersion() {
    return ipcRenderer.invoke('app:version');
  },
  getWindowState() {
    return ipcRenderer.invoke('win:state');
  },
  onWindowState(callback) {
    ipcRenderer.on('win:state', (_event, payload) => callback(payload));
  },
  onAbout(callback) {
    ipcRenderer.on('about:open', (_event, payload) => callback(payload));
  },
  copyText(text) {
    return ipcRenderer.invoke('clipboard:write', text);
  },
  readStore() {
    return ipcRenderer.invoke('store:read');
  },
  writeStore(payload) {
    return ipcRenderer.invoke('store:write', payload);
  },
  onStoreChange(callback) {
    ipcRenderer.on('store:changed', (_event, payload) => callback(payload));
  },
  initialSettings: (() => {
    try {
      return ipcRenderer.sendSync('settings:sync');
    } catch (error) {
      return {};
    }
  })(),
  getSettings() {
    return ipcRenderer.invoke('settings:get');
  },
  setSettings(patch) {
    return ipcRenderer.invoke('settings:set', patch);
  },
  onSettingsChange(callback) {
    ipcRenderer.on('settings:changed', (_event, payload) => callback(payload));
  },
  onSystemResume(callback) {
    ipcRenderer.on('power:resume', () => callback());
  },
  checkUpdate() {
    return ipcRenderer.invoke('update:check');
  },
  downloadUpdate() {
    return ipcRenderer.invoke('update:download');
  },
  installUpdate() {
    return ipcRenderer.invoke('update:install');
  },
  onUpdateStatus(callback) {
    ipcRenderer.on('update:status', (_event, payload) => callback(payload));
  }
});
