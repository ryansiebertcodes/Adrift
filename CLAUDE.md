# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Adrift — word puzzle game. 14 words, 4 cascading groups (5→4→3→2). React frontend + Node/Express/SQLite backend.

## Build Commands

```bash
# Run both client and server in dev mode (from project root)
npm run dev

# Client only (Vite on port 5173)
npm run dev --prefix client

# Server only (Express on port 3001, node --watch)
npm run dev --prefix server
```

## Architecture

```
/client   Vite 5 + React 19 + Tailwind CSS 3
/server   Node.js + Express + better-sqlite3
  data/adrift.db        SQLite file (auto-created, seeded with example puzzle on first run)
  routes/puzzles.js     REST API: GET/POST/PUT/DELETE /api/puzzles
  db.js                 Schema init + seed
```

## Key Files

- `client/src/utils/unionFind.js` — Union-Find used for group validation
- `client/src/utils/puzzle.js` — hardcoded EXAMPLE_PUZZLE (fallback if server is down)
- `client/src/components/GameView.jsx` — full game state via useReducer
- `client/src/components/AdminView.jsx` + `PuzzleEditor.jsx` — puzzle authoring UI at /admin

## Notes

- Vite pinned to v5 (v6+ requires Node 20.19+; current env is Node 20.14.0)
- Dev server proxies `/api/*` → `http://localhost:3001` (vite.config.js)
- No localStorage used anywhere

# ADrift — Game Spec

## Concept
A word puzzle game with 14 words split into 4 cascading groups (5→4→3→2).
Groups connect thematically via implicit bridge concepts that the player
must feel rather than be told. Difficulty increases as groups get smaller.
The game is named "Adrift" — as in semantic adrift, being adrift searching
for the current, and "get my drift?" — do you understand the hidden meaning.

## Structure
- 14 words total, 4 groups: 5 words → 4 words → 3 words → 2 words
- Groups cascade thematically via implicit bridge concepts
- Player sees all 14 words at once, no forced solve order
- After each correct solve, a vague 1-2 word label hints at the next theme
- Label misdirects as often as it guides — ambiguity is intentional
- No bridge word ever explicitly revealed
- Difficulty increases as groups get smaller — the 2-word finale is the payoff

## Puzzle Design Rules
- Bridge between groups is a conceptual leap, not a shared word
- Build puzzles backwards from the 2-word punchline outward
- Each group contains one genuinely hard or deceptive word
- Decoy words should feel like they belong to an earlier group
- The 5-word group is the accessible on-ramp, the 2-word group is the knife-edge conclusion

## Validation
- Use Union-Find for group membership validation
- Groups are clean and non-overlapping — no word belongs to more than one group
- Union-Find is rebuilt from scratch on wrong guesses or undo

## Scoring
- Group 1 (5 words): 100 points
- Group 2 (4 words): 200 points
- Group 3 (3 words): 300 points
- Group 4 (2 words): 500 points
- Penalty per wrong guess: -50 points

## UI
- Minimal, clean
- Words displayed as selectable tiles
- Tiles highlight on selection
- Label reveal appears after each correct solve as a subtle visual cue
- Show current score and wrong guess count

## Tech Stack
- React frontend with Node.js
- No external dependencies unless necessary
- Clean component structure, one component per file
- Do not use localStorage
- Free or open source database needed if necessary

## Build Order
1. Hardcoded puzzle with working Union-Find validation
2. UI with tile selection and group submission
3. Label reveal mechanic after correct solve
4. Scoring system with wrong guess penalty
5. Puzzle generation (later)

## Constraints
- Keep the first build to a single hardcoded puzzle
- Do not add a backend unless asked
- Do not use localStorage
- Do not generate multiple puzzles until the core mechanic is solid

## Open Questions (decide during build)
- Wrong guess limit vs unlimited with score penalty
- AI-generated puzzles vs hand-crafted daily format
- Whether solve order is free or locked 5→4→3→2

## Example Puzzle
**Group 1 (5 words):** Things in a courtroom
Words: JUDGE, WITNESS, BENCH, BAR, BRIEF
Label after solve: "ORDER"

**Group 2 (4 words):** Types of order
Words: TALL, STANDING, EXECUTIVE, LAST
Label after solve: "COMMANDS"

**Group 3 (3 words):** Things you command
Words: RESPECT, ATTENTION, PRICE
Label after solve: "WORTH"

**Group 4 (2 words):** Ways to measure worth
Words: MERIT, WEIGHT

## Design Inspiration
The cascade should feel like a river current — the player is adrift in the
word space, feeling a pull they can't quite name until the final 2-word
group snaps everything into focus. The label hints are signposts that could
point multiple directions. Getting to the end should feel like a revelation,
not a completion.
