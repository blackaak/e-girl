const { app, BrowserWindow } = require("electron");
const path = require("path");

function createWindow() {
  const win = new BrowserWindow({
    width: 420,
    height: 720,

    transparent: true,
    frame: false,

    alwaysOnTop: true,

    webPreferences: {
      preload: path.join(__dirname, "../preload/preload.js"),
    },
  });

  win.loadURL("http://localhost:5173");
}

app.whenReady().then(createWindow);