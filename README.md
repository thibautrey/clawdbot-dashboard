# 📊 Clawdbot Dashboard

A beautiful, feature-rich web dashboard for **Clawdbot** that visualizes your AI agent workspace — stats, memory, tasks, goals, analytics, and installed skills.

**Works with any Clawdbot installation. No database needed. All data from workspace files.**

![Dashboard Preview](https://img.shields.io/badge/Status-Active-green) ![License](https://img.shields.io/badge/License-MIT-blue) ![Node](https://img.shields.io/badge/Node-18+-green) ![React](https://img.shields.io/badge/React-18+-blue)

## ✨ Features

### 📊 Dashboard
- Real-time workspace statistics
- Memory metrics & growth
- Installed skills overview
- Interactive tips carousel

### 📈 Analytics
- Memory growth charts
- Daily logs analytics
- Workspace health status
- Data source overview

### 🛠️ Skills Browser
- **Browse all installed skills** with metadata
- **Filter by category**
- **View full SKILL.md content** for each skill
- Rich skill cards with descriptions

### ✅ Tasks & Crons
- Heartbeat checklist display
- All cron jobs listed
- Schedule & status info
- Last run times

### 🎯 Goals & Achievements
- Track your progress
- Milestone visualization
- Goal status updates

### 💭 Memory Viewer
- Browse full MEMORY.md
- Rich Markdown rendering
- Formatted text & lists

## 🚀 Quick Start

### Installation (via ClawdHub)
```bash
clawdbot skills install clawdbot-dashboard
```

### Manual Installation
```bash
# Clone repo
git clone https://github.com/thibautrey/clawdbot-dashboard.git
cd clawdbot-dashboard

# Install dependencies
npm install
cd frontend && npm install && cd ..

# Start dashboard
npm start
```

Then open **http://localhost:5173** in your browser.

## 🏗️ Architecture

### Backend (Node.js + Express)
- **Port:** 5174
- **Reads from:** Clawdbot workspace files
- **Features:**
  - REST API for all data
  - Intelligent caching (20-60s per endpoint)
  - Auto-refresh every X seconds
  - Zero external dependencies

### Frontend (React + Vite)
- **Port:** 5173
- **Stack:** React 18, TypeScript, Tailwind CSS
- **Features:**
  - Modern UI with gradient accents
  - Dark mode (toggle in sidebar)
  - Responsive design
  - Real-time updates

### Data Sources (Clawd-native)
All data comes directly from your Clawdbot workspace:
- `MEMORY.md` — Long-term memory
- `HEARTBEAT.md` — Daily checklist
- `memory/YYYY-MM-DD.md` — Daily logs
- `skills/*/SKILL.md` — Skill metadata
- Cron jobs via `clawdbot cron list`

## 📚 Pages

| Page | Features |
|------|----------|
| **Dashboard** | Stats, tips, skills preview, cache status |
| **Analytics** | Memory charts, daily logs, workspace health |
| **Skills Browser** | Browse all skills, view SKILL.md, filter by category |
| **Tasks** | Heartbeat checklist + all cron jobs |
| **Goals** | Achievements and milestones |
| **Memory** | Full MEMORY.md with Markdown rendering |

## 🎨 UI Highlights

- **Sidebar Navigation** with gradient logo
- **Dark Mode** (auto-saves preference)
- **Cards & Charts** for data visualization
- **Responsive Design** (desktop, tablet, mobile)
- **Real-time Stats** with cache indicators
- **Color-coded Badges** for quick scanning

## ⚙️ Configuration

**Zero configuration needed!** The dashboard auto-detects your Clawdbot workspace.

Optional customizations in `frontend/src/App.tsx`:
- Change colors & theme
- Add new pages
- Adjust refresh rates
- Modify layouts

## 🔧 Development

```bash
# Install
npm install
cd frontend && npm install && cd ..

# Start both servers (backend + frontend)
npm run dev

# Or run separately:
# Terminal 1: node backend/index.js
# Terminal 2: cd frontend && npm run dev
```

Visit:
- Backend: http://localhost:5174
- Frontend: http://localhost:5173

## 📊 API Endpoints

```
GET /api/stats              # Workspace statistics
GET /api/memory             # MEMORY.md content
GET /api/tasks              # Heartbeat + crons
GET /api/goals              # Goals data
GET /api/skills             # All installed skills
GET /api/skills/:id/content # Full SKILL.md content
GET /api/tips               # Tips carousel
```

## 📁 Project Structure

```
clawdbot-dashboard/
├── backend/
│   ├── index.js             # Express server + all API routes
│   └── cache.js             # Cache system with auto-refresh
├── frontend/
│   ├── src/
│   │   ├── App.tsx          # Main layout, sidebar, navigation
│   │   ├── pages/
│   │   │   ├── Dashboard.tsx
│   │   │   ├── Analytics.tsx
│   │   │   ├── Skills.tsx
│   │   │   ├── Tasks.tsx
│   │   │   ├── Goals.tsx
│   │   │   └── Memory.tsx
│   │   ├── services/
│   │   │   └── api.ts       # API client
│   │   └── index.css        # Tailwind + dark mode
│   ├── package.json
│   ├── tsconfig.json
│   ├── vite.config.ts
│   └── tailwind.config.js
├── package.json
├── SKILL.md                 # Clawdhub skill definition
├── README.md                # This file
├── QUICKSTART.md
├── ROADMAP.md
└── FEATURES.md
```

## 🌙 Theme Toggle

Click the **☀️/🌙 Theme** button in the sidebar footer to switch between light and dark modes. Your preference is saved to browser storage.

## 💾 Performance

- **Smart Caching:** Endpoints cache for 20-60 seconds
- **Auto-Refresh:** Background refresh every X seconds
- **Lazy Loading:** Pages load on demand
- **Minimal Dependencies:** Only React, Express, Tailwind
- **Zero External API Calls:** Pure workspace data

## 🔒 Privacy

100% local. All data stays on your machine:
- No cloud storage
- No external APIs
- No telemetry
- No sign-up needed
- Self-hosted only

## 📦 What's Included

✅ Full-featured dashboard  
✅ Skills browser with SKILL.md viewer  
✅ Analytics & statistics  
✅ Memory & notes viewer  
✅ Dark mode  
✅ Responsive design  
✅ Tailwind CSS styling  
✅ TypeScript source  
✅ Development scripts  
✅ This documentation  

## 🛣️ Roadmap

### Done ✅
- [x] Dashboard with stats
- [x] Analytics page
- [x] Skills Browser
- [x] Tasks page
- [x] Memory viewer
- [x] Dark mode
- [x] Cache system

### Coming 🔄
- [ ] Interactions browser (search daily logs)
- [ ] Memory timeline (visual timeline)
- [ ] Settings page
- [ ] Export data
- [ ] Custom widgets

See **ROADMAP.md** for details.

## 🤝 Contributing

Found a bug? Have an idea? Open an issue or PR!

**What to work on:**
- Fix bugs (submit issues)
- Add missing features
- Improve UI/UX
- Optimize performance
- Improve docs

## 📄 License

MIT License — See LICENSE for details.

## 🙏 Credits

- Built for **Clawdbot** — AI agent framework
- Uses **React 18**, **Vite**, **Tailwind CSS**
- Icons from **Lucide React**

---

## 🚀 Ready?

1. **Install:** `clawdbot skills install clawdbot-dashboard`
2. **Start:** `npm start` (in the dashboard directory)
3. **Open:** http://localhost:5173
4. **Explore:** Click through pages and enjoy your workspace! 🎉

---

**Made with ❤️ for Clawdbot users who want to visualize their AI agent workspace.**
