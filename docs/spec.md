# myTaskHH — Specification

**Domain:** Heart health vitals tracking (HelloHeart context)  
**Stack:** Node.js + Express + SQLite | React (web) | React Native/Expo (mobile)  
**Auth:** None (single-user, no login)  
**DB:** SQLite via `better-sqlite3`, file at `server/db/heartdb.sqlite`

---

## Purpose

CRUD API for heart vitals (BPM, blood pressure, notes). Two clients — web and mobile — display a refreshable list with loading/error states and perform local array operations (filter, sort, search, stats).

---

## Data Model

### Table: `vitals`

| Field        | Type     | Constraints                        |
|--------------|----------|------------------------------------|
| id           | INTEGER  | PRIMARY KEY AUTOINCREMENT          |
| bpm          | INTEGER  | NOT NULL, 30–250                   |
| systolic     | INTEGER  | NOT NULL, 70–250                   |
| diastolic    | INTEGER  | NOT NULL, 40–150, < systolic       |
| notes        | TEXT     | nullable                           |
| recorded_at  | DATETIME | DEFAULT CURRENT_TIMESTAMP          |

---

## API Endpoints

Base: `http://localhost:3000/api`

| Method | Path               | Description                        |
|--------|--------------------|------------------------------------|
| GET    | /vitals            | List all records (supports `?sort=bpm|date&order=asc|desc&minBpm=&maxBpm=`) |
| POST   | /vitals            | Create new record                  |
| GET    | /vitals/:id        | Get single record                  |
| PUT    | /vitals/:id        | Update record                      |
| DELETE | /vitals/:id        | Delete record                      |
| GET    | /vitals/stats      | Computed stats: avg/min/max BPM, avg BP |

### Request body (POST / PUT)

```json
{
  "bpm": 72,
  "systolic": 120,
  "diastolic": 80,
  "notes": "After morning walk"
}
```

### Success responses

- `GET /yes` → `200 { data: [...], count: N }`
- `POST /vitals` → `201 { data: { id, ... } }`
- `GET /vitals/:id` → `200 { data: { ... } }`
- `PUT /vitals/:id` → `200 { data: { ... } }`
- `DELETE /vitals/:id` → `200 { message: "deleted" }`
- `GET /vitals/stats` → `200 { data: { avgBpm, minBpm, maxBpm, avgSystolic, avgDiastolic, count } }`

### Error responses

```json
{ "error": "human-readable message", "field": "bpm" }
```

| Code | Meaning                        |
|------|-------------------------------|
| 200  | Success                        |
| 201  | Created                        |
| 400  | Validation failure             |
| 404  | Record not found               |
| 500  | Internal server error          |

---

## Validation Rules (server-side)

- `bpm`: integer, 30–250, required
- `systolic`: integer, 70–250, required
- `diastolic`: integer, 40–150, required, must be < `systolic`
- `notes`: string or null, max 500 chars

---

## Client Behavior (web + mobile, same contract)

### List screen

- Fetch all vitals on mount
- Show loading spinner while fetching
- Show error message with retry button on failure
- Pull-to-refresh (mobile) / refresh button (web)
- Empty state when no records

### Array operations (client-side, on fetched data)

| Operation | Description |
|-----------|-------------|
| `.filter()` | Filter by BPM range or keyword in notes |
| `.sort()` | Sort by date or BPM ascending/descending |
| `.find()` | Find single record by id |
| `.map()` | Transform list for display (format dates, add labels) |
| `.reduce()` | Compute avg/min/max BPM locally for stats panel |

### CRUD forms

- Add / edit form with field validation mirroring server rules
- Delete with confirmation
- Optimistic UI not required — refetch after mutations

---

## Repo Structure

```
myTaskHH/
├── server/
│   ├── db/
│   │   └── heartdb.sqlite          (git-ignored)
│   ├── src/
│   │   ├── index.js                (Express entry)
│   │   ├── routes/vitals.js
│   │   ├── controllers/vitals.js
│   │   ├── middleware/validate.js
│   │   └── db/setup.js             (init schema)
│   └── package.json
├── web/
│   ├── src/
│   │   ├── api/vitals.js           (fetch helpers)
│   │   ├── hooks/useVitals.js      (loading/error/data state)
│   │   ├── components/
│   │   │   ├── VitalsList.jsx
│   │   │   ├── VitalsForm.jsx
│   │   │   └── StatsPanel.jsx
│   │   └── App.jsx
│   └── package.json
├── mobile/
│   ├── src/
│   │   ├── api/vitals.js
│   │   ├── hooks/useVitals.js
│   │   ├── screens/
│   │   │   ├── ListScreen.jsx
│   │   │   └── FormScreen.jsx
│   │   └── App.jsx
│   └── package.json
└── docs/
    ├── spec.md                     ← this file
    ├── design.md
    └── implementation-steps.md
```

---

## Non-Goals

- Authentication / user accounts
- Real-time updates (WebSocket)
- Offline support / sync
- Charts / graphs (stats numbers only)
- Unit tests (examples only, not full coverage)
