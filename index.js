const express = require("express");
const app = express();
__path = process.cwd();
const bodyParser = require("body-parser");
const PORT = process.env.PORT || 8000;
let code = require("./pair");
const { exec } = require('child_process');
require("events").EventEmitter.defaultMaxListeners = 500;
app.use("/code", code);

app.use("/", async (req, res, next) => {
  res.sendFile(__path + "/pair.html");
});

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.listen(PORT, () => {
  console.log(`⏩ Server running on http://localhost:` + PORT);
  
  // Abrir el navegador automáticamente (solución compatible)
  const url = `http://localhost:${PORT}`;
  const start = (process.platform == 'darwin' ? 'open' : process.platform == 'win32' ? 'start' : 'xdg-open');
  exec(`${start} ${url}`);
});

module.exports = app;