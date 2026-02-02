import express from 'express';
import cors from 'cors';
import { spawn } from 'child_process';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app = express();
app.use(cors());

// Backend API
const backendPort = 5173;
let backendProcess;

// Frontend proxy
app.use(express.static('frontend/dist'));

// API routes - proxy to backend
app.use('/api', (req, res) => {
  const url = `http://localhost:${backendPort}${req.url}`;
  fetch(url, {
    method: req.method,
    headers: req.headers,
    body: req.method !== 'GET' ? JSON.stringify(req.body) : undefined,
  })
    .then(r => r.json())
    .then(data => res.json(data))
    .catch(e => res.status(500).json({ error: e.message }));
});

// Find available port
async function findAvailablePort(startPort) {
  for (let port = startPort; port < startPort + 100; port++) {
    try {
      const server = require('net').createServer()
        .listen(port);
      await new Promise(resolve => server.on('listening', resolve));
      server.close();
      return port;
    } catch {}
  }
  return startPort;
}

// Start
async function start() {
  const port = await findAvailablePort(3000);
  
  app.listen(port, () => {
    console.log(`🎨 Clawdbot Dashboard on http://localhost:${port}`);
    console.log(`📡 Backend API on port ${backendPort}`);
  });
}

start();
