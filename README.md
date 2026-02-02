# Clawdbot Dashboard

A native visual dashboard for Clawdbot that reads directly from your workspace — stats, interactions, tips, tasks, goals, all in one place.

## Features

- 📊 **Dashboard Stats** — Total interactions, memory, skills overview
- 💡 **Tips Carousel** — Daily tips and insights
- ✅ **Tasks & Scheduling** — View and manage tasks
- 🎯 **Goals & Achievements** — Track your goals
- 🧠 **Memory Integration** — Reads MEMORY.md, daily logs, structured data
- 🎨 **Native UI** — Shadcn/Tailwind, responsive, dark mode

## Tech Stack

- **Backend**: Express.js (data formatter & file reader)
- **Frontend**: React + Vite + TypeScript + Tailwind CSS + Shadcn UI
- **Data**: Direct file system reads from Clawdbot workspace

## Quick Start

```bash
npm install
npm run dev
```

Opens on auto-detected available port (5173+).

## Architecture

```
backend/
  ├── index.js           # Production server
  ├── dev-server.js      # Dev server with proxy
  └── api/
      ├── stats.js       # Dashboard stats
      ├── tips.js        # Tips carousel
      ├── tasks.js       # Tasks & scheduling
      └── goals.js       # Goals & achievements

frontend/
  ├── src/
      ├── pages/
      │   ├── Dashboard.tsx
      │   ├── Tasks.tsx
      │   ├── Goals.tsx
      │   └── Memory.tsx
      ├── components/
      │   ├── StatsCard.tsx
      │   ├── TipsCarousel.tsx
      │   └── ...
      └── services/
          └── api.ts     # Calls backend
```

## Data Flow

1. **Backend** reads from Clawdbot workspace (`/Users/thibautrey/clawd/`)
   - MEMORY.md
   - memory/YYYY-MM-DD.md
   - HEARTBEAT.md
   - Skills manifests
   - Task files (if present)
   
2. **API** formats and exposes as JSON endpoints
   
3. **Frontend** fetches and renders

No database, no auth, mono-user. Pure filesystem sync.
