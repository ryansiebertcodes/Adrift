# Adrift

A word puzzle game. 14 words, four cascading groups. Feel the current — don't fight it.

---

## How to play

You're given 14 words. They belong to four groups of **5, 4, 3, and 2** words each.

Select a group of words you think belong together and hit **Submit**. Get it right and a vague label appears — a hint (or a misdirection) pointing toward the next group. Get it wrong and lose 50 points.

The groups cascade thematically. Each correct solve narrows the field. The 2-word finale is the payoff.

**Scoring**
| Group | Words | Points |
|-------|-------|--------|
| 1     | 5     | 100    |
| 2     | 4     | 200    |
| 3     | 3     | 300    |
| 4     | 2     | 500    |
| Wrong guess | — | −50 |

---

## Running locally

Requires Node 18+.

```bash
# Install dependencies
npm install
npm install --prefix client
npm install --prefix server

# Start both client and server
npm run dev
```

- Game: `http://localhost:5173`
- Admin: `http://localhost:5173/admin`
- API: `http://localhost:3001/api/puzzles`

The SQLite database is created automatically at `server/data/adrift.db` and seeded with an example puzzle on first run.

---

## Creating puzzles

Open `/admin` to author new puzzles. Each puzzle has four groups:

- **Group 1** — 5 words, 100 pts. The accessible on-ramp.
- **Group 2** — 4 words, 200 pts.
- **Group 3** — 3 words, 300 pts.
- **Group 4** — 2 words, 500 pts. The knife-edge conclusion.

Each group (except the last) has a **hint label** — a 1–2 word clue revealed after solving that group. It should point toward the next group's theme, but ambiguity is intentional.

**Design tip:** Build backwards from the 2-word punchline. The bridge between groups is a conceptual leap, not a shared word.

---

## Tech stack

| Layer    | Tech |
|----------|------|
| Frontend | React 19 + Vite 5 + Tailwind CSS 3 |
| Backend  | Node.js + Express |
| Database | SQLite via `better-sqlite3` |

Group validation uses a **Union-Find** (disjoint set) structure, rebuilt from the remaining unsolved words on every submission.

---

## Project structure

```
/client       Vite + React frontend
/server       Express API + SQLite
  data/       adrift.db (gitignored, auto-created)
  routes/     puzzles.js — CRUD API
  db.js       Schema init + seed
```

---

*The name plays on semantic drift, being adrift in a word space, and "get my drift?" — do you understand the hidden meaning?*
