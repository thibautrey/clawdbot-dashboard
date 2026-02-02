import express from 'express';
import cors from 'cors';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import fs from 'fs';
import YAML from 'js-yaml';
import net from 'net';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app = express();
const WORKSPACE = '/Users/thibautrey/clawd';

app.use(cors({
  origin: ['http://localhost:5173', 'http://127.0.0.1:5173'],
  credentials: true
}));
app.use(express.json());

// ==================== Utilities ====================

function readFile(path) {
  try {
    return fs.readFileSync(path, 'utf-8');
  } catch {
    return null;
  }
}

function parseYAML(content) {
  try {
    return YAML.load(content);
  } catch {
    return null;
  }
}

function parseMarkdown(content) {
  // Simple markdown parser for stats extraction
  const lines = content.split('\n');
  const data = {};
  
  let currentSection = null;
  for (const line of lines) {
    if (line.startsWith('# ')) {
      currentSection = line.slice(2).trim();
      data[currentSection] = [];
    } else if (currentSection && line.trim()) {
      data[currentSection].push(line);
    }
  }
  
  return data;
}

// ==================== API Routes ====================

// GET /api/stats - Dashboard stats
app.get('/api/stats', (req, res) => {
  const memoryPath = join(WORKSPACE, 'MEMORY.md');
  const memory = readFile(memoryPath);
  
  // Count daily memory files
  const memoryDir = join(WORKSPACE, 'memory');
  let dailyLogsCount = 0;
  if (fs.existsSync(memoryDir)) {
    dailyLogsCount = fs.readdirSync(memoryDir).filter(f => f.endsWith('.md')).length;
  }
  
  // Count skills
  const skillsDir = join(WORKSPACE, 'skills');
  let skillsCount = 0;
  if (fs.existsSync(skillsDir)) {
    skillsCount = fs.readdirSync(skillsDir).filter(f => !f.startsWith('.')).length;
  }
  
  const stats = {
    timestamp: new Date().toISOString(),
    workspace: WORKSPACE,
    memorySize: memory ? memory.length : 0,
    dailyLogs: dailyLogsCount,
    skills: skillsCount,
    hasMemory: !!memory,
    lastMemoryUpdate: memory ? new Date(fs.statSync(memoryPath).mtime).toISOString() : null,
  };
  
  res.json(stats);
});

// GET /api/memory - Long-term memory
app.get('/api/memory', (req, res) => {
  const memoryPath = join(WORKSPACE, 'MEMORY.md');
  const content = readFile(memoryPath);
  
  res.json({
    content: content || '',
    exists: !!content,
    path: memoryPath,
  });
});

// GET /api/daily-memory - Today's memory log
app.get('/api/daily-memory', (req, res) => {
  const today = new Date();
  const dateStr = today.toISOString().split('T')[0];
  const dailyPath = join(WORKSPACE, 'memory', `${dateStr}.md`);
  const content = readFile(dailyPath);
  
  res.json({
    date: dateStr,
    content: content || '',
    exists: !!content,
    path: dailyPath,
  });
});

// GET /api/tips - Tips carousel (from memory or hardcoded)
app.get('/api/tips', (req, res) => {
  // For now, hardcoded tips. Can be extended to read from memory
  const tips = [
    {
      id: 1,
      title: 'Remember to save your work',
      content: 'Update MEMORY.md with important decisions and learnings.',
      icon: '💾',
    },
    {
      id: 2,
      title: 'Check your calendar',
      content: 'Review upcoming events in the next 24-48 hours.',
      icon: '📅',
    },
    {
      id: 3,
      title: 'Read SOUL.md',
      content: 'Stay aligned with your core values and principles.',
      icon: '🧭',
    },
    {
      id: 4,
      title: 'Review your skills',
      content: 'Explore new skills on ClawdHub to extend capabilities.',
      icon: '🛠️',
    },
  ];
  
  res.json(tips);
});

// GET /api/tasks - Tasks from HEARTBEAT.md or task files
app.get('/api/tasks', (req, res) => {
  const heartbeatPath = join(WORKSPACE, 'HEARTBEAT.md');
  const heartbeat = readFile(heartbeatPath);
  
  const tasks = [];
  if (heartbeat) {
    // Extract checklist items from HEARTBEAT.md
    const lines = heartbeat.split('\n');
    let inChecklist = false;
    
    for (const line of lines) {
      if (line.includes('checklist') || line.startsWith('- ')) {
        inChecklist = true;
        if (line.startsWith('- [ ] ')) {
          tasks.push({
            id: line,
            title: line.slice(6).trim(),
            completed: false,
          });
        } else if (line.startsWith('- [x] ')) {
          tasks.push({
            id: line,
            title: line.slice(6).trim(),
            completed: true,
          });
        }
      }
    }
  }
  
  res.json({
    tasks,
    source: 'HEARTBEAT.md',
    count: tasks.length,
  });
});

// GET /api/goals - Goals from memory
app.get('/api/goals', (req, res) => {
  const memoryPath = join(WORKSPACE, 'MEMORY.md');
  const memory = readFile(memoryPath);
  
  // For now, return empty. Can parse from memory sections
  const goals = [];
  
  res.json({
    goals,
    source: 'MEMORY.md',
    count: goals.length,
  });
});

// GET /api/skills - Installed skills metadata
app.get('/api/skills', (req, res) => {
  const skillsDir = join(WORKSPACE, 'skills');
  const skills = [];
  
  if (fs.existsSync(skillsDir)) {
    const entries = fs.readdirSync(skillsDir);
    for (const entry of entries) {
      if (entry.startsWith('.')) continue;
      
      const skillPath = join(skillsDir, entry);
      const skillMdPath = join(skillPath, 'SKILL.md');
      
      if (fs.existsSync(skillMdPath)) {
        const content = readFile(skillMdPath);
        const firstLine = content?.split('\n')[0] || '';
        
        skills.push({
          id: entry,
          name: entry,
          title: firstLine.replace(/^#+\s*/, ''),
          path: skillPath,
        });
      }
    }
  }
  
  res.json({
    skills: skills.slice(0, 6), // Top 6
    total: skills.length,
  });
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    workspace: WORKSPACE,
    workspaceExists: fs.existsSync(WORKSPACE),
  });
});

// ==================== Start Server ====================

async function findAvailablePort(startPort = 5174) {
  return new Promise((resolve) => {
    const server = net.createServer();
    server.listen(startPort, () => {
      server.once('close', () => resolve(startPort));
      server.close();
    });
    server.on('error', () => {
      resolve(findAvailablePort(startPort + 1));
    });
  });
}

const PORT = process.env.PORT || await findAvailablePort();
app.listen(PORT, () => {
  console.log(`🚀 Clawdbot Dashboard Backend running on http://localhost:${PORT}`);
  console.log(`📁 Workspace: ${WORKSPACE}`);
});
