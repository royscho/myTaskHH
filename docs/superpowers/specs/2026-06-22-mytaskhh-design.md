# myTaskHH — Design Document

**Date:** 2026-06-22  
**Context:** Interview prep for HelloHeart (Sviat) — React/Node.js, fetch/transport, array operations  
**Approach:** Layered architecture with explicit utility layer (Option B)  
**Language:** TypeScript throughout — server (ts-node), web (Vite + TS), mobile (Expo + TS)

---

## Goals

- Demonstrate React/Node.js application structure
- Show fetch/transport layer clearly (interviewable)
- Expose array operations explicitly via named utility functions
- Build both web (manual hooks) and mobile (React Query) — same problem, two approaches

---

## Folder Structure

```
server/src/
├── routes/vitals.js          # Express route bindings only
├── controllers/vitals.js     # Request handlers, DB calls
├── middleware/validate.js    # Input validation, returns { error, field }
└── db/setup.js               # Schema init, exports db instance

web/src/
├── api/vitals.js             # fetch() wrappers — transport layer
├── hooks/useVitals.js        # Manual: useState + useEffect
├── utils/vitalsOps.js        # Pure array ops: filter/sort/find/map/reduce
├── components/
│   ├── VitalsList.jsx
│   ├── VitalsForm.jsx
│   └── StatsPanel.jsx
└── pages/
    ├── ListPage.jsx          # Orchestrates only — no fetch/array logic
    └── FormPage.jsx

mobile/src/
├── api/vitals.js             # Same contract as web/api/vitals.js
├── hooks/useVitals.js        # React Query: useQuery + useMutation
├── utils/vitalsOps.js        # Same pure functions as web (duplicated, not shared package)
├── components/
│   ├── VitalsList.jsx
│   ├── VitalsForm.jsx
│   └── StatsPanel.jsx        # Shows computeStats() output
└── screens/
    ├── ListScreen.jsx        # Renders VitalsList + StatsPanel
    └── FormScreen.jsx
```

**Rule:** `pages/screens` orchestrate only. No `fetch`, no array logic inside components or pages.

---

## Data Flow

```
User action
  → page/screen (calls hook method)
    → hook (calls api/, updates state)
      → api/vitals.js (fetch() to Express)
        → server: route → controller → validate → SQLite
        ← server: JSON { data: [...] }
      ← api/ (returns parsed data or throws)
    ← hook (sets data/loading/error)
  → utils/vitalsOps.js (filter/sort/map/reduce on hook.data)
    → component (renders)
```

Mutations (POST/PUT/DELETE) refetch full list after success — no optimistic UI.

---

## Server Data Layer

SQLite via `better-sqlite3` (synchronous — no async/await in DB calls).  
File: `server/db/heartdb.sqlite` — auto-created on first run, git-ignored.  
No Docker required. `node src/index.js` → DB ready.

`db/setup.js` runs on boot:

```sql
CREATE TABLE IF NOT EXISTS vitals (
  id           INTEGER PRIMARY KEY AUTOINCREMENT,
  bpm          INTEGER NOT NULL,
  systolic     INTEGER NOT NULL,
  diastolic    INTEGER NOT NULL,
  notes        TEXT,
  recorded_at  DATETIME DEFAULT CURRENT_TIMESTAMP
)
```

Controller pattern — raw prepared statements, no ORM:

```js
db.prepare('SELECT * FROM vitals').all()
db.prepare('SELECT * FROM vitals WHERE id = ?').get(id)
db.prepare('INSERT INTO vitals (bpm, systolic, diastolic, notes) VALUES (?,?,?,?)').run(...)
db.prepare('UPDATE vitals SET bpm=?, systolic=?, diastolic=?, notes=? WHERE id=?').run(...)
db.prepare('DELETE FROM vitals WHERE id = ?').run(id)
db.prepare('SELECT AVG(bpm) avgBpm, MIN(bpm) minBpm, MAX(bpm) maxBpm, AVG(systolic) avgSystolic, AVG(diastolic) avgDiastolic, COUNT(*) count FROM vitals').get()
```

---

## Fetch / Transport Layer

`api/vitals.js` — single file, all fetch logic. Nothing else calls `fetch` directly.

```js
const BASE = 'http://localhost:3000/api'

async function request(path, options = {}) {
  const res = await fetch(`${BASE}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  })
  if (!res.ok) {
    const err = await res.json()
    throw new Error(err.error ?? `HTTP ${res.status}`)
  }
  return res.json()
}

export const getVitals   = (params = {}) => request(`/vitals?${new URLSearchParams(params)}`)
export const getVital    = (id)           => request(`/vitals/${id}`)
export const createVital = (data)         => request('/vitals', { method: 'POST', body: JSON.stringify(data) })
export const updateVital = (id, data)     => request(`/vitals/${id}`, { method: 'PUT', body: JSON.stringify(data) })
export const deleteVital = (id)           => request(`/vitals/${id}`, { method: 'DELETE' })
export const getStats    = ()             => request('/vitals/stats')
```

**Interview talking points:**
- Single `request()` wrapper — one error handling path
- `URLSearchParams` for sort/filter query strings
- `res.ok` check before parsing — distinguishes transport errors from app errors
- `Content-Type` header on all write requests
- Identical contract used by both web and mobile

---

## Array Operations (`utils/vitalsOps.js`)

Pure functions — take array, return array/value, no side effects. Web and mobile each have their own copy of this file (not a shared package) — same code, duplicated intentionally to keep each client self-contained.

```js
// .filter() — BPM range
export const filterByBpm = (vitals, min, max) =>
  vitals.filter(v => v.bpm >= min && v.bpm <= max)

// .filter() — notes keyword search
export const filterByNotes = (vitals, keyword) =>
  vitals.filter(v => v.notes?.toLowerCase().includes(keyword.toLowerCase()))

// .sort() — by date or BPM, asc or desc
export const sortVitals = (vitals, by = 'date', order = 'desc') =>
  [...vitals].sort((a, b) => {
    const val = by === 'bpm'
      ? a.bpm - b.bpm
      : new Date(a.recorded_at) - new Date(b.recorded_at)
    return order === 'desc' ? -val : val
  })

// .find() — single record by id
export const findById = (vitals, id) =>
  vitals.find(v => v.id === id)

// .map() — format for display
export const formatVitals = (vitals) =>
  vitals.map(v => ({
    ...v,
    label: `${v.bpm} BPM — ${new Date(v.recorded_at).toLocaleDateString()}`,
  }))

// .reduce() — local stats (independent of server /stats endpoint)
export const computeStats = (vitals) =>
  vitals.reduce(
    (acc, v) => ({
      count:    acc.count + 1,
      totalBpm: acc.totalBpm + v.bpm,
      minBpm:   Math.min(acc.minBpm, v.bpm),
      maxBpm:   Math.max(acc.maxBpm, v.bpm),
    }),
    { count: 0, totalBpm: 0, minBpm: Infinity, maxBpm: -Infinity }
  )
```

`[...vitals]` spread before sort — never mutate input. Every spec array method covered.

---

## Hooks

### Web — Manual (`hooks/useVitals.js`)

```js
export function useVitals() {
  const [data, setData]       = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError]     = useState(null)

  const fetchAll = async () => {
    setLoading(true); setError(null)
    try {
      const res = await getVitals()
      setData(res.data)
    } catch (e) {
      setError(e.message)
    } finally {
      setLoading(false)
    }
  }

  const create = async (body) => { await createVital(body); await fetchAll() }
  const update = async (id, body) => { await updateVital(id, body); await fetchAll() }
  const remove = async (id) => { await deleteVital(id); await fetchAll() }

  useEffect(() => { fetchAll() }, [])

  return { data, loading, error, fetchAll, create, update, remove }
}
```

### Mobile — React Query (`hooks/useVitals.js`)

```js
export function useVitals() {
  const qc = useQueryClient()

  const { data, isLoading, isError, error, refetch } = useQuery({
    queryKey: ['vitals'],
    queryFn:  () => getVitals().then(r => r.data),
  })

  const create = useMutation({
    mutationFn: createVital,
    onSuccess:  () => qc.invalidateQueries(['vitals']),
  })

  const update = useMutation({
    mutationFn: ({ id, data }) => updateVital(id, data),
    onSuccess:  () => qc.invalidateQueries(['vitals']),
  })

  const remove = useMutation({
    mutationFn: deleteVital,
    onSuccess:  () => qc.invalidateQueries(['vitals']),
  })

  return { data: data ?? [], isLoading, isError, error, refetch, create, update, remove }
}
```

**Comparison (interview talking point):**

| | Web (manual) | Mobile (React Query) |
|---|---|---|
| Cache | none | automatic |
| Refetch after mutation | manual `fetchAll()` | `invalidateQueries` |
| Loading states | `useState` booleans | built-in flags |
| Boilerplate | more | less |
| Shows understanding of | React primitives | modern data-fetching patterns |

Both use identical `api/vitals.js` — transport layer is unchanged.

---

## Error Handling

Three layers, no silent failures:

**Server** — `middleware/validate.js` returns `{ error, field }` + correct HTTP code. Controllers wrap DB in try/catch → 500 on unexpected errors.

**API layer** — `request()` throws on `!res.ok`. Single throw path, message from server JSON.

**Hook** — catches throw, sets `error` state. Component renders error banner + retry button.

```
{ data: [], loading: false, error: null }  →  initial
loading: true                              →  spinner
error: "message"                           →  error banner + retry button
data: []                                   →  empty state
data: [...]                                →  list
```

---

## Form / CRUD

Secondary priority — keep simple. Field-level validation mirrors server rules (30–250 bpm, etc). No optimistic UI — refetch after every mutation.

Validation runs twice: client catches typos fast, server catches anything that bypasses client.

---

## Non-Goals (from spec)

- Authentication / user accounts
- Real-time updates (WebSocket)
- Offline support / sync
- Charts / graphs
- Docker / containerization
- Full test coverage (examples only)
