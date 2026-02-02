# Clawdbot Dashboard - Feature Integration Strategy

## Design Principle: "Native to Clawdbot"

Every feature should:
1. **Read from Clawdbot's native files/API** (not store separate data)
2. **Work for any Clawdbot user** (standard workspace structure)
3. **Mirror Second Brain UX** when possible, but stay lightweight

## Feature Roadmap

### Phase 1: Core Dashboard (DONE ✅)
- [x] Dashboard with stats
- [x] Tasks + Crons
- [x] Goals/Achievements
- [x] Memory browser (Markdown)
- [x] Tips carousel
- [x] Skills preview
- [x] Cache system

### Phase 2: Rich Features (TO DO)
- [ ] **Analytics Page** — Chart stats from HEARTBEAT.md and daily logs
- [ ] **Interactions Page** — Search/browse session logs (from gateway)
- [ ] **Channels Config** — View configured notification channels
- [ ] **Skills Browser** — Rich cards for each skill with descriptions
- [ ] **Settings Page** — Dashboard theme, cache refresh rate, etc.

### Phase 3: Advanced (OPTIONAL)
- [ ] **Interactions Timeline** — Graph of interactions over time
- [ ] **Memory Timeline** — Visual timeline of memory entries
- [ ] **Goals Dashboard** — Visual goal tracking with milestones
- [ ] **Project Integration** — Read from Linear/Notion if user has it

## Data Sources (All Clawdbot-native)

```
Workspace (/Users/thibautrey/clawd/)
├── MEMORY.md                    → Long-term memory, goals
├── HEARTBEAT.md                 → Daily checklist, reminders
├── SOUL.md / USER.md            → Identity, preferences
├── memory/
│   └── YYYY-MM-DD.md           → Daily interaction logs
├── skills/
│   └── */SKILL.md              → Skill metadata
├── .clawdbot/
│   └── sessions/*.log          → Session history (if available)
└── Cron jobs                    → From `clawdbot cron list`
```

## UI/UX Approach

**Keep it simple but rich:**
- Sidebar navigation (like Second Brain)
- Large stat cards with icons
- Rich tip cards with actions
- Memory browser with better formatting
- Skills gallery with descriptions
- Analytics charts (if data permits)

**No auth** — Mono-user, read local files only

## Implementation Priority

1. **Analytics** — Easy wins with existing data (stats charts)
2. **Interactions** — Search through memory/daily logs
3. **Skills Browser** — Gallery of installed skills
4. **Channels** — Show Clawdbot's notification config
5. **Settings** — Dashboard preferences

---

Each feature must answer: **"Where does this data come from in a standard Clawdbot install?"**
If no clear answer → it's out of scope for this dashboard.
