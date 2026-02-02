import express from 'express';
import cors from 'cors';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import fs from 'fs';
import YAML from 'js-yaml';
import net from 'net';
import { execSync } from 'child_process';
import CacheManager from './cache.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app = express();
const WORKSPACE = '/Users/thibautrey/clawd';

// Initialize cache with 60 second TTL
const cache = new CacheManager(60);

app.use(cors({
  origin: ['http://localhost:5173', 'http://127.0.0.1:5173'],
  credentials: true
}));
app.use(express.json());

// ==================== Utilities ====================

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

// Parse YAML frontmatter from markdown
function parseFrontmatter(content) {
  if (!content) return null;
  
  const lines = content.split('\n');
  
  if (lines[0] !== '---') return null;
  
  let endIdx = 1;
  while (endIdx < lines.length && lines[endIdx] !== '---') {
    endIdx++;
  }
  
  if (endIdx >= lines.length) return null;
  
  const frontmatterStr = lines.slice(1, endIdx).join('\n');
  
  try {
    const data = YAML.load(frontmatterStr);
    return data || null;
  } catch (e) {
    return null;
  }
}

// ==================== API Routes ====================

// GET /api/stats - Dashboard stats with caching
app.get('/api/stats', (req, res) => {
  // Check cache first
  const cached = cache.get('stats');
  if (cached) {
    return res.json({ ...cached, cached: true });
  }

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
  
  // Cache it
  cache.set('stats', stats);
  
  res.json(stats);
});

// GET /api/memory - Long-term memory with caching
app.get('/api/memory', (req, res) => {
  const cached = cache.get('memory');
  if (cached) {
    return res.json({ ...cached, cached: true });
  }

  const memoryPath = join(WORKSPACE, 'MEMORY.md');
  const content = readFile(memoryPath);
  
  const result = {
    content: content || '',
    exists: !!content,
    path: memoryPath,
  };

  cache.set('memory', result);
  res.json(result);
});

// GET /api/daily-memory - Today's memory log with caching
app.get('/api/daily-memory', (req, res) => {
  const cacheKey = `daily-memory-${new Date().toISOString().split('T')[0]}`;
  const cached = cache.get(cacheKey);
  if (cached) {
    return res.json({ ...cached, cached: true });
  }

  const today = new Date();
  const dateStr = today.toISOString().split('T')[0];
  const dailyPath = join(WORKSPACE, 'memory', `${dateStr}.md`);
  const content = readFile(dailyPath);
  
  const result = {
    date: dateStr,
    content: content || '',
    exists: !!content,
    path: dailyPath,
  };

  cache.set(cacheKey, result);
  res.json(result);
});

// GET /api/tips - Tips carousel with caching
app.get('/api/tips', (req, res) => {
  const cached = cache.get('tips');
  if (cached) {
    return res.json(cached);
  }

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
  
  cache.set('tips', tips);
  res.json(tips);
});

// GET /api/crons - Cron jobs from Clawdbot
app.get('/api/crons', (req, res) => {
  try {
    const output = execSync('clawdbot cron list --json 2>/dev/null', { encoding: 'utf-8' });
    const parsed = JSON.parse(output);
    
    const crons = (parsed.jobs || []).map(job => ({
      id: job.id || job.jobId,
      name: job.name || job.text || 'Unnamed',
      schedule: job.schedule || job.cron || 'manual',
      lastRun: job.lastRun || job.updatedAt,
      nextRun: job.nextRun,
      enabled: job.enabled !== false,
    }));
    
    res.json({
      crons,
      source: 'clawdbot cron list',
      count: crons.length,
    });
  } catch (e) {
    // If clawdbot CLI not available, return empty
    res.json({
      crons: [],
      source: 'clawdbot cron list',
      count: 0,
      error: 'Could not read crons',
    });
  }
});

// GET /api/tasks - Tasks from HEARTBEAT.md + crons with caching
app.get('/api/tasks', (req, res) => {
  const cached = cache.get('tasks');
  if (cached) {
    return res.json({ ...cached, cached: true });
  }

  const heartbeatPath = join(WORKSPACE, 'HEARTBEAT.md');
  const heartbeat = readFile(heartbeatPath);
  
  const tasks = [];
  const crons = [];
  
  // Parse heartbeat tasks
  if (heartbeat) {
    const lines = heartbeat.split('\n');
    
    for (const line of lines) {
      if (line.startsWith('- [ ] ')) {
        tasks.push({
          id: `heartbeat-${tasks.length}`,
          title: line.slice(6).trim(),
          completed: false,
          source: 'heartbeat',
        });
      } else if (line.startsWith('- [x] ')) {
        tasks.push({
          id: `heartbeat-${tasks.length}`,
          title: line.slice(6).trim(),
          completed: true,
          source: 'heartbeat',
        });
      }
    }
  }
  
  // Parse cron jobs
  try {
    const output = execSync('clawdbot cron list --json 2>/dev/null', { encoding: 'utf-8' });
    const parsed = JSON.parse(output);
    
    (parsed.jobs || []).forEach(job => {
      let scheduleStr = 'manual';
      if (job.schedule?.expr) {
        scheduleStr = job.schedule.expr;
      } else if (job.cron) {
        scheduleStr = job.cron;
      }
      
      crons.push({
        id: job.id || job.jobId,
        title: job.name || job.text || 'Unnamed cron',
        schedule: scheduleStr,
        enabled: job.enabled !== false,
        source: 'cron',
      });
    });
  } catch (e) {
    // Silently fail if clawdbot CLI not available
  }
  
  // Combine all
  const allTasks = [...tasks, ...crons];
  
  const result = {
    tasks: allTasks,
    heartbeatTasks: tasks.length,
    cronTasks: crons.length,
    total: allTasks.length,
  };

  cache.set('tasks', result);
  res.json(result);
});

// GET /api/goals - Goals from memory with caching
app.get('/api/goals', (req, res) => {
  const cached = cache.get('goals');
  if (cached) {
    return res.json(cached);
  }

  const memoryPath = join(WORKSPACE, 'MEMORY.md');
  const memory = readFile(memoryPath);
  
  // For now, return empty. Can parse from memory sections
  const goals = [];
  
  const result = {
    goals,
    source: 'MEMORY.md',
    count: goals.length,
  };

  cache.set('goals', result);
  res.json(result);
});

// GET /api/skills - Installed skills metadata with full details
app.get('/api/skills', (req, res) => {
  const cached = cache.get('skills');
  if (cached) {
    return res.json(cached);
  }

  const skillsDir = join(WORKSPACE, 'skills');
  const skills = [];
  
  if (fs.existsSync(skillsDir)) {
    const entries = fs.readdirSync(skillsDir).sort();
    for (const entry of entries) {
      if (entry.startsWith('.')) continue;
      
      const skillPath = join(skillsDir, entry);
      const skillMdPath = join(skillPath, 'SKILL.md');
      
      if (fs.existsSync(skillMdPath)) {
        const content = readFile(skillMdPath);
        
        let metadata = parseFrontmatter(content);
        
        if (metadata && metadata.name) {
          skills.push({
            id: entry,
            name: metadata.name,
            description: metadata.description || 'No description',
            category: metadata.category || 'other',
            path: skillPath,
          });
        } else {
          // Fallback if no metadata
          skills.push({
            id: entry,
            name: entry,
            description: 'No description available',
            category: 'other',
            path: skillPath,
          });
        }
      }
    }
  }
  
  const result = {
    skills: skills,
    total: skills.length,
  };

  cache.set('skills', result);
  res.json(result);
});

// GET /api/cache-status - Cache status and stats
app.get('/api/cache-status', (req, res) => {
  res.json({
    cacheSize: cache.cache.size,
    cachedKeys: Array.from(cache.cache.keys()),
    ttl: `${cache.ttlSeconds}s`,
    autoRefreshIntervals: {
      stats: '30s',
      tasks: '20s',
      memory: '45s',
      skills: '60s',
    },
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

// ==================== Cache Auto-Refresh ====================

// Start auto-refresh timers for key endpoints
const cacheIntervals = [];

// Refresh stats every 30 seconds
cacheIntervals.push(
  cache.autoRefresh('stats', async () => {
    const memoryPath = join(WORKSPACE, 'MEMORY.md');
    const memory = readFile(memoryPath);
    const memoryDir = join(WORKSPACE, 'memory');
    let dailyLogsCount = 0;
    if (fs.existsSync(memoryDir)) {
      dailyLogsCount = fs.readdirSync(memoryDir).filter(f => f.endsWith('.md')).length;
    }
    const skillsDir = join(WORKSPACE, 'skills');
    let skillsCount = 0;
    if (fs.existsSync(skillsDir)) {
      skillsCount = fs.readdirSync(skillsDir).filter(f => !f.startsWith('.')).length;
    }
    return {
      timestamp: new Date().toISOString(),
      workspace: WORKSPACE,
      memorySize: memory ? memory.length : 0,
      dailyLogs: dailyLogsCount,
      skills: skillsCount,
      hasMemory: !!memory,
      lastMemoryUpdate: memory ? new Date(fs.statSync(memoryPath).mtime).toISOString() : null,
    };
  }, 30)
);

// Refresh tasks every 20 seconds (to catch new crons)
cacheIntervals.push(
  cache.autoRefresh('tasks', async () => {
    const heartbeatPath = join(WORKSPACE, 'HEARTBEAT.md');
    const heartbeat = readFile(heartbeatPath);
    const tasks = [];
    const crons = [];
    
    if (heartbeat) {
      const lines = heartbeat.split('\n');
      for (const line of lines) {
        if (line.startsWith('- [ ] ')) {
          tasks.push({
            id: `heartbeat-${tasks.length}`,
            title: line.slice(6).trim(),
            completed: false,
            source: 'heartbeat',
          });
        } else if (line.startsWith('- [x] ')) {
          tasks.push({
            id: `heartbeat-${tasks.length}`,
            title: line.slice(6).trim(),
            completed: true,
            source: 'heartbeat',
          });
        }
      }
    }
    
    try {
      const output = execSync('clawdbot cron list --json 2>/dev/null', { encoding: 'utf-8' });
      const parsed = JSON.parse(output);
      (parsed.jobs || []).forEach(job => {
        let scheduleStr = 'manual';
        if (job.schedule?.expr) scheduleStr = job.schedule.expr;
        else if (job.cron) scheduleStr = job.cron;
        crons.push({
          id: job.id || job.jobId,
          title: job.name || job.text || 'Unnamed cron',
          schedule: scheduleStr,
          enabled: job.enabled !== false,
          source: 'cron',
        });
      });
    } catch (e) {}
    
    const allTasks = [...tasks, ...crons];
    return {
      tasks: allTasks,
      heartbeatTasks: tasks.length,
      cronTasks: crons.length,
      total: allTasks.length,
    };
  }, 20)
);

// Refresh memory every 45 seconds
cacheIntervals.push(
  cache.autoRefresh('memory', async () => {
    const memoryPath = join(WORKSPACE, 'MEMORY.md');
    const content = readFile(memoryPath);
    return {
      content: content || '',
      exists: !!content,
      path: memoryPath,
    };
  }, 45)
);

// Refresh skills every 60 seconds
cacheIntervals.push(
  cache.autoRefresh('skills', async () => {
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
    return {
      skills: skills.slice(0, 6),
      total: skills.length,
    };
  }, 60)
);

// Cleanup on exit
process.on('exit', () => {
  cacheIntervals.forEach(interval => clearInterval(interval));
});

console.log('⚡ Cache auto-refresh enabled');
console.log('  • Stats: 30s');
console.log('  • Tasks/Crons: 20s');
console.log('  • Memory: 45s');
console.log('  • Skills: 60s');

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
