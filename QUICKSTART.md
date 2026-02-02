# 🎨 Clawdbot Dashboard — Visual Interface for Your Workspace

A native, **mono-user visual dashboard** for Clawdbot that reads directly from your workspace files. No auth, no databases — pure filesystem integration.

## 🚀 Quick Start

```bash
cd /Users/thibautrey/gitRepo/clawdbot-dashboard

# Install dependencies (first time only)
npm install
cd frontend && npm install && cd ..

# Start everything
npm run dev
```

**Dashboard** opens at: **http://localhost:5173**  
**Backend API** runs at: **http://localhost:5174**

## 📊 Features

### Dashboard
- **Stats Overview** — Memory size, daily logs, active skills, memory status
- **Tips Carousel** — Daily tips and insights (next/prev navigation)
- **Skills Preview** — Top 6 active skills from your workspace

### Tasks & Scheduling
- Reads from `HEARTBEAT.md` checklist format
- Shows completion progress
- Live sync with your heartbeat

### Goals & Achievements
- Track goals and progress
- Parses from MEMORY.md sections
- Visual progress bars

### Memory Browser
- **Long-term Memory** — Reads MEMORY.md
- **Daily Log** — Reads `memory/YYYY-MM-DD.md` for today
- Side-by-side view with navigation

## 🏗️ Architecture

```
Backend (Express.js, port 5174)
├── Reads from Clawdbot workspace (/Users/thibautrey/clawd/)
├── Parses MEMORY.md, HEARTBEAT.md, daily logs
├── Exposes REST API endpoints (/api/*)
└── Auto-detects available ports

Frontend (React + Vite, port 5173)
├── Proxies /api/* to backend
├── Responsive dark mode
├── Real-time data fetching
└── Tailwind CSS + Shadcn UI components
```

### API Endpoints

| Endpoint | Data |
|----------|------|
| `GET /api/health` | Server status & workspace path |
| `GET /api/stats` | Dashboard stats (memory, logs, skills) |
| `GET /api/memory` | Long-term memory (MEMORY.md) |
| `GET /api/daily-memory` | Today's memory log |
| `GET /api/tips` | Tips carousel |
| `GET /api/tasks` | Tasks from HEARTBEAT.md |
| `GET /api/goals` | Goals (from MEMORY.md) |
| `GET /api/skills` | Installed skills metadata |

## 🎯 Data Sources

Everything reads from your Clawdbot workspace (`/Users/thibautrey/clawd/`):

- `MEMORY.md` — Long-term memory & goals
- `HEARTBEAT.md` — Daily tasks/reminders
- `memory/YYYY-MM-DD.md` — Daily logs
- `skills/` — Installed skills metadata
- File system stats (file counts, sizes)

**Zero database.** Pure filesystem sync.

## 🌙 Dark Mode

Toggle in the bottom-left corner. Preference saved to browser localStorage.

## 🛠️ Development

### Backend Only
```bash
node backend/index.js
# Runs on auto-detected port (5174+)
```

### Frontend Only
```bash
cd frontend
npm run dev
# Runs on http://localhost:5173 (proxies /api to port 5174)
```

### Build for Production
```bash
npm run build
# Frontend builds to frontend/dist/
```

## 📝 Next Steps

1. **Extend API** — Add more endpoints (projects, interactions, custom sections)
2. **Auto-refresh** — Add WebSocket or polling for live updates
3. **Sync tips** — Parse tips from MEMORY.md instead of hardcoded
4. **Goals parsing** — Extract goals section from MEMORY.md with progress tracking
5. **Interactions page** — List and search captured interactions

## 🤖 Integration with Clawdbot

This dashboard is designed as if it were built **natively for Clawdbot**:
- Reads Clawdbot's own files (MEMORY.md, HEARTBEAT.md, daily logs)
- Understands Clawdbot's workspace structure
- Syncs with your actual memory and tasks
- No separate data model — just visualizes what Clawdbot already knows

It's a **read-mostly interface** to your workflow, not a separate system.

---

**Start it now:**
```bash
npm run dev
```

Then navigate to http://localhost:5173 🎉
