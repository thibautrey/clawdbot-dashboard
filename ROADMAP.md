# Clawdbot Dashboard - Implementation Roadmap

## Done ✅

- [x] **Dashboard** — Stats, tips carousel, skills preview, cache badge
- [x] **Tasks** — Heartbeat + Cron jobs display
- [x] **Goals** — Structure ready
- [x] **Memory** — Markdown rendering with full formatting
- [x] **Analytics** — Workspace stats, growth charts, health status
- [x] **Cache System** — Auto-refresh every 20-60s per endpoint
- [x] **UI Polish** — Gradient sidebar, badge styling, dark mode

## Next: Phase 2 Features

### 1. **Skills Browser** (Medium - 1 hour)
**Goal:** Rich gallery of installed skills

**Data Source:** 
```
/Users/thibautrey/clawd/skills/*/SKILL.md
```

**Pages to Build:**
- `Skills.tsx` — Grid view of all skills
  - Skill card with description (first 2 lines of SKILL.md)
  - Category badges
  - Install size
  - Last updated date

**Backend:**
- Enhance `/api/skills` to return full content + metadata
- Cache for 60s

**Why Clawd-native:**
- Every Clawd user has `skills/` directory
- SKILL.md is standard format
- No external data needed

---

### 2. **Interactions Browser** (Hard - 2-3 hours)
**Goal:** Search and view captured interactions/messages

**Data Source:**
```
/Users/thibautrey/clawd/memory/YYYY-MM-DD.md  (daily logs)
.clawdbot/sessions/*.log  (session logs, if available)
```

**Pages to Build:**
- `Interactions.tsx` — Timeline/list of interactions
  - Date-based grouping
  - Search/filter by keywords
  - Source badge (memory log, session, etc.)
  - Expandable cards

**Backend:**
- New endpoint `/api/interactions` to:
  - List daily memory files
  - Parse interaction entries (if structured)
  - Support date range queries
- Cache for 45s

**Challenges:**
- Daily logs might be free-form text
- Need smart parsing to extract interactions
- Consider summarizing with AI if available

---

### 3. **Channels Integration** (Easy - 45 min)
**Goal:** Show configured notification channels

**Data Source:**
```
Clawdbot config (if exposed via API/CLI)
or hardcode: Telegram, Discord, Email, etc.
```

**Pages to Build:**
- `Channels.tsx` — List of active channels
  - Channel type (Telegram, Discord, Email, etc.)
  - Status (active/inactive)
  - Test button to send notification
  - Configuration summary

**Backend:**
- New endpoint `/api/channels` to:
  - Query Clawdbot config (may need `clawdbot config get`)
  - Return list of configured channels

**Why Clawd-native:**
- Clawdbot manages notification channels
- User can see what's configured
- Send test messages via Clawdbot CLI

---

### 4. **Settings Page** (Easy - 45 min)
**Goal:** Dashboard preferences

**Pages to Build:**
- `Settings.tsx` 
  - Cache refresh rates (stats, tasks, memory, skills)
  - Dashboard update frequency
  - Theme (already implemented)
  - Timezone (read from USER.md)

**Backend:**
- No new endpoints needed
- Store settings in localStorage (client-only)

---

### 5. **Memory Timeline** (Medium - 1.5 hours)
**Goal:** Visual timeline of important memory entries

**Data Source:**
```
/Users/thibautrey/clawd/MEMORY.md (parse sections)
/Users/thibautrey/clawd/memory/YYYY-MM-DD.md (daily logs)
```

**Pages to Build:**
- `Timeline.tsx` — Interactive timeline
  - Month-by-month view
  - Key milestones from MEMORY.md
  - Daily log indicators
  - Click to expand entries

**Backend:**
- Enhance `/api/memory` to:
  - Parse sections from MEMORY.md
  - Extract dates and titles
  - Combine with daily logs timeline

---

## Implementation Principles

### ✅ Always Ask: "Where does this come from in Clawd?"

| Feature | Source | Status |
|---------|--------|--------|
| Stats | File counts, sizes | ✅ Files |
| Tasks | HEARTBEAT.md + crons | ✅ Files + CLI |
| Memory | MEMORY.md, daily logs | ✅ Files |
| Skills | skills/ directory | ✅ Files |
| Analytics | Above data | ✅ Derived |
| Interactions | Daily logs, sessions | 🔄 Needs parsing |
| Channels | Clawdbot config | 🔄 Needs CLI/API |
| Timeline | MEMORY.md + daily logs | 🔄 Needs extraction |

### Architecture Decisions

**No Database:**
- All data from Clawdbot workspace
- No separate sync needed
- User controls their data

**Cache-First:**
- File reads cached for 20-60s
- Auto-refresh in background
- 10x faster UI

**CLI Integration:**
- Use `clawdbot cron list` for crons
- Could use `clawdbot config get` for channels
- Fallback gracefully if unavailable

---

## Priority Order

1. **Skills Browser** ← Easy win, high value
2. **Settings** ← User controls dashboard
3. **Interactions** ← Requires smart parsing
4. **Channels** ← Needs Clawdbot API research
5. **Memory Timeline** ← Nice-to-have visual

---

## Testing Strategy

For each new feature:

1. Test with YOUR workspace (`/Users/thibautrey/clawd/`)
2. Ensure cache works (check `/api/cache-status`)
3. Verify graceful degradation if data missing
4. Dark mode test
5. Mobile responsiveness check

---

## Questions to Ask

Before implementing each feature:

- **Where's the data?** (File path or CLI command)
- **Is it standard?** (Works for any Clawd user)
- **What if missing?** (Show "not found" gracefully)
- **Can it be cached?** (How often does it change?)
- **Does it scale?** (Works with 100 daily logs? 1000 skills?)

---

## Success Criteria

Dashboard is "feature-complete" when:

- ✅ Shows all key Clawdbot workspace data
- ✅ Searches through memories and interactions
- ✅ Displays all active scheduled jobs
- ✅ Proves "native to Clawdbot" principle
- ✅ Works for new Clawdbot users with default setup
- ✅ Never requires custom configuration

---

**Keep: Simple + Clawd-native**
**Avoid: Database, external APIs, custom formats**
