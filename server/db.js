import Database from 'better-sqlite3';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const db = new Database(join(__dirname, 'data', 'adrift.db'));

db.pragma('journal_mode = WAL');
db.pragma('foreign_keys = ON');

db.exec(`
  CREATE TABLE IF NOT EXISTS puzzles (
    id         INTEGER PRIMARY KEY AUTOINCREMENT,
    title      TEXT NOT NULL,
    created_at TEXT DEFAULT (datetime('now'))
  );

  CREATE TABLE IF NOT EXISTS groups (
    id         INTEGER PRIMARY KEY AUTOINCREMENT,
    puzzle_id  INTEGER NOT NULL REFERENCES puzzles(id) ON DELETE CASCADE,
    position   INTEGER NOT NULL CHECK(position BETWEEN 1 AND 4),
    size       INTEGER NOT NULL,
    hint_label TEXT,
    points     INTEGER NOT NULL,
    UNIQUE(puzzle_id, position)
  );

  CREATE TABLE IF NOT EXISTS words (
    id       INTEGER PRIMARY KEY AUTOINCREMENT,
    group_id INTEGER NOT NULL REFERENCES groups(id) ON DELETE CASCADE,
    word     TEXT NOT NULL
  );
`);

function seedIfEmpty() {
  const count = db.prepare('SELECT COUNT(*) as n FROM puzzles').get().n;
  if (count > 0) return;

  const insertPuzzle = db.prepare('INSERT INTO puzzles (title) VALUES (?)');
  const insertGroup = db.prepare(
    'INSERT INTO groups (puzzle_id, position, size, hint_label, points) VALUES (?,?,?,?,?)'
  );
  const insertWord = db.prepare('INSERT INTO words (group_id, word) VALUES (?,?)');

  const seed = db.transaction(() => {
    const puzzleId = insertPuzzle.run('Example Puzzle').lastInsertRowid;
    const groupDefs = [
      { position: 1, size: 5, hint: 'ORDER',    points: 100, words: ['JUDGE','WITNESS','BENCH','BAR','BRIEF'] },
      { position: 2, size: 4, hint: 'COMMANDS', points: 200, words: ['TALL','STANDING','EXECUTIVE','LAST'] },
      { position: 3, size: 3, hint: 'WORTH',    points: 300, words: ['RESPECT','ATTENTION','PRICE'] },
      { position: 4, size: 2, hint: null,        points: 500, words: ['MERIT','WEIGHT'] },
    ];
    for (const g of groupDefs) {
      const groupId = insertGroup.run(puzzleId, g.position, g.size, g.hint, g.points).lastInsertRowid;
      for (const w of g.words) insertWord.run(groupId, w);
    }
  });

  seed();
}

seedIfEmpty();

export default db;
