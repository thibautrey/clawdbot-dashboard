# 🚀 Clawdbot Dashboard — Quick Start

Get the dashboard running in **5 minutes**.

## Option 1: Install via ClawdHub (Easiest)

```bash
clawdbot skills install clawdbot-dashboard
```

Then navigate to the installed skill directory and run:

```bash
npm start
```

Open **http://localhost:5173** — you're done! 🎉

## Option 2: Manual Installation

### Prerequisites
- Node.js 18+
- npm or yarn
- Active Clawdbot installation

### Steps

1. **Clone the repository**
   ```bash
   git clone https://github.com/thibautrey/clawdbot-dashboard.git
   cd clawdbot-dashboard
   ```

2. **Install dependencies**
   ```bash
   npm install
   cd frontend && npm install && cd ..
   ```

3. **Start the dashboard**
   ```bash
   npm start
   ```

4. **Open in browser**
   ```
   http://localhost:5173
   ```

## 🏃 Development Mode

For active development:

```bash
# Start both backend and frontend with hot reload
npm run dev

# Or run separately in two terminals:
# Terminal 1:
node backend/index.js

# Terminal 2:
cd frontend && npm run dev
```

## 📊 What You See

Once running, you'll see:

- **Dashboard** — Workspace stats, tips, memory size
- **Analytics** — Charts and workspace health
- **Skills Browser** — Browse all installed skills
- **Tasks** — Heartbeat checklist + cron jobs
- **Goals** — Your achievements
- **Memory** — Your MEMORY.md file

## 🎨 Customize

Edit colors/layout in `frontend/src/App.tsx`:

```tsx
// Change sidebar colors, add pages, adjust themes
```

## 🔧 Troubleshooting

**Port already in use?**
```bash
# Check what's using port 5174 or 5173
lsof -i :5174
lsof -i :5173

# Kill process or change ports in backend/index.js and frontend/vite.config.ts
```

**Dashboard not connecting?**
- Ensure backend is running on port 5174
- Check `http://localhost:5174/api/stats` returns data
- Check browser console for errors

**Memory/HEARTBEAT files not showing?**
- Ensure they exist in your Clawdbot workspace
- Check workspace path in backend logs

## 📱 Mobile Access

The dashboard is responsive. Access from phone/tablet:

```
http://[your-computer-ip]:5173
```

Where `[your-computer-ip]` is your machine's local IP (e.g., `192.168.1.100`).

## 🚀 Next Steps

- Explore each page
- Click skills to view details
- Check Analytics for trends
- Customize colors & layout
- Review ROADMAP.md for upcoming features

## 💬 Help

- **Issues?** Open a GitHub issue
- **Feature requests?** Discussion on GitHub
- **Docs?** See README.md and FEATURES.md

---

**Ready to visualize your Clawdbot workspace? Let's go!** 🚀
