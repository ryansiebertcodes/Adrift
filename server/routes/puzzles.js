import { Router } from 'express';
import db from '../db.js';

const router = Router();

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function assemblePuzzle(puzzleRow) {
  if (!puzzleRow) return null;
  const groups = db
    .prepare('SELECT * FROM groups WHERE puzzle_id = ? ORDER BY position')
    .all(puzzleRow.id);

  const assembled = groups.map(g => {
    const words = db
      .prepare('SELECT word FROM words WHERE group_id = ?')
      .all(g.id)
      .map(r => r.word);
    return {
      position: g.position,
      size: g.size,
      hintLabel: g.hint_label,
      points: g.points,
      words: shuffle(words),
    };
  });

  return { id: puzzleRow.id, title: puzzleRow.title, createdAt: puzzleRow.created_at, groups: assembled };
}

router.get('/', (req, res) => {
  const rows = db.prepare('SELECT id, title, created_at FROM puzzles ORDER BY created_at DESC').all();
  res.json(rows);
});

router.get('/latest', (req, res) => {
  const row = db.prepare('SELECT * FROM puzzles ORDER BY created_at DESC LIMIT 1').get();
  const puzzle = assemblePuzzle(row);
  if (!puzzle) return res.status(404).json({ error: 'No puzzles found' });
  res.json(puzzle);
});

router.get('/:id', (req, res) => {
  const row = db.prepare('SELECT * FROM puzzles WHERE id = ?').get(req.params.id);
  const puzzle = assemblePuzzle(row);
  if (!puzzle) return res.status(404).json({ error: 'Puzzle not found' });
  res.json(puzzle);
});

router.post('/', (req, res) => {
  const { title, groups } = req.body;
  if (!title || !Array.isArray(groups) || groups.length !== 4) {
    return res.status(400).json({ error: 'title and exactly 4 groups required' });
  }

  const create = db.transaction(() => {
    const puzzleId = db.prepare('INSERT INTO puzzles (title) VALUES (?)').run(title).lastInsertRowid;
    const insertGroup = db.prepare(
      'INSERT INTO groups (puzzle_id, position, size, hint_label, points) VALUES (?,?,?,?,?)'
    );
    const insertWord = db.prepare('INSERT INTO words (group_id, word) VALUES (?,?)');

    for (const g of groups) {
      const groupId = insertGroup.run(puzzleId, g.position, g.words.length, g.hintLabel ?? null, g.points).lastInsertRowid;
      for (const w of g.words) insertWord.run(groupId, w.trim().toUpperCase());
    }

    return puzzleId;
  });

  const id = create();
  res.status(201).json({ id });
});

router.put('/:id', (req, res) => {
  const { title, groups } = req.body;
  const puzzleId = Number(req.params.id);

  const existing = db.prepare('SELECT id FROM puzzles WHERE id = ?').get(puzzleId);
  if (!existing) return res.status(404).json({ error: 'Puzzle not found' });

  const update = db.transaction(() => {
    if (title) db.prepare('UPDATE puzzles SET title = ? WHERE id = ?').run(title, puzzleId);
    if (Array.isArray(groups)) {
      db.prepare('DELETE FROM groups WHERE puzzle_id = ?').run(puzzleId);
      const insertGroup = db.prepare(
        'INSERT INTO groups (puzzle_id, position, size, hint_label, points) VALUES (?,?,?,?,?)'
      );
      const insertWord = db.prepare('INSERT INTO words (group_id, word) VALUES (?,?)');
      for (const g of groups) {
        const groupId = insertGroup.run(puzzleId, g.position, g.words.length, g.hintLabel ?? null, g.points).lastInsertRowid;
        for (const w of g.words) insertWord.run(groupId, w.trim().toUpperCase());
      }
    }
  });

  update();
  res.json({ ok: true });
});

router.delete('/:id', (req, res) => {
  db.prepare('DELETE FROM puzzles WHERE id = ?').run(req.params.id);
  res.json({ ok: true });
});

export default router;
