import { useEffect, useState } from 'react';

const GROUP_CONFIG = [
  { position: 1, size: 5, label: 'Group 1', points: 100 },
  { position: 2, size: 4, label: 'Group 2', points: 200 },
  { position: 3, size: 3, label: 'Group 3', points: 300 },
  { position: 4, size: 2, label: 'Group 4 (finale)', points: 500 },
];

function emptyGroups() {
  return GROUP_CONFIG.map(cfg => ({
    position: cfg.position,
    size: cfg.size,
    points: cfg.points,
    hintLabel: '',
    words: Array(cfg.size).fill(''),
  }));
}

export default function PuzzleEditor({ puzzleId, onSave, onCancel }) {
  const [title, setTitle] = useState('');
  const [groups, setGroups] = useState(emptyGroups);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!puzzleId) return;
    fetch(`/api/puzzles/${puzzleId}`)
      .then(r => r.json())
      .then(data => {
        setTitle(data.title);
        setGroups(
          GROUP_CONFIG.map(cfg => {
            const g = data.groups.find(x => x.position === cfg.position) || {};
            const words = g.words ? [...g.words] : Array(cfg.size).fill('');
            while (words.length < cfg.size) words.push('');
            return {
              position: cfg.position,
              size: cfg.size,
              points: cfg.points,
              hintLabel: g.hintLabel || '',
              words: words.slice(0, cfg.size),
            };
          })
        );
      });
  }, [puzzleId]);

  const setWord = (gi, wi, val) => {
    setGroups(gs =>
      gs.map((g, i) =>
        i !== gi ? g : { ...g, words: g.words.map((w, j) => (j === wi ? val.toUpperCase() : w)) }
      )
    );
  };

  const setHint = (gi, val) => {
    setGroups(gs => gs.map((g, i) => (i !== gi ? g : { ...g, hintLabel: val.toUpperCase() })));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    for (const g of groups) {
      const filled = g.words.filter(w => w.trim());
      if (filled.length !== g.size) {
        setError(`Group ${g.position} needs exactly ${g.size} words.`);
        return;
      }
    }

    const body = {
      title: title.trim(),
      groups: groups.map(g => ({
        position: g.position,
        words: g.words.map(w => w.trim()),
        hintLabel: g.hintLabel.trim() || null,
        points: g.points,
      })),
    };

    setSaving(true);
    try {
      const url = puzzleId ? `/api/puzzles/${puzzleId}` : '/api/puzzles';
      const method = puzzleId ? 'PUT' : 'POST';
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });
      if (!res.ok) throw new Error('Save failed');
      onSave();
    } catch {
      setError('Failed to save. Is the server running?');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="min-h-screen bg-white px-6 py-10 max-w-2xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
          {puzzleId ? 'Edit Puzzle' : 'New Puzzle'}
        </h1>
        <button
          onClick={onCancel}
          className="text-xs text-slate-400 hover:text-slate-600 tracking-widest uppercase"
        >
          ← cancel
        </button>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-8">
        <div>
          <label className="block text-xs font-semibold text-slate-500 tracking-widest uppercase mb-2">
            Title
          </label>
          <input
            type="text"
            value={title}
            onChange={e => setTitle(e.target.value)}
            required
            placeholder="Puzzle title"
            className="w-full border border-slate-200 rounded-lg px-4 py-2 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-400"
          />
        </div>

        {groups.map((g, gi) => (
          <div key={g.position} className="bg-slate-50 rounded-xl p-5 border border-slate-100">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-sm font-bold text-slate-700 tracking-wide uppercase">
                {GROUP_CONFIG[gi].label}
                <span className="ml-2 text-xs font-normal text-slate-400">
                  {g.size} words · {g.points} pts
                </span>
              </h2>
            </div>

            <div className={`grid gap-2 mb-4 ${g.size === 5 ? 'grid-cols-5' : g.size === 4 ? 'grid-cols-4' : g.size === 3 ? 'grid-cols-3' : 'grid-cols-2'}`}>
              {g.words.map((w, wi) => (
                <input
                  key={wi}
                  type="text"
                  value={w}
                  onChange={e => setWord(gi, wi, e.target.value)}
                  placeholder={`Word ${wi + 1}`}
                  maxLength={20}
                  className="border border-slate-200 rounded-lg px-2 py-2 text-xs font-bold text-center tracking-widest uppercase text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-400 bg-white"
                />
              ))}
            </div>

            {g.position < 4 && (
              <div>
                <label className="block text-xs text-slate-400 mb-1">
                  Hint label (revealed after solving — hints at next group)
                </label>
                <input
                  type="text"
                  value={g.hintLabel}
                  onChange={e => setHint(gi, e.target.value)}
                  placeholder="e.g. ORDER"
                  maxLength={20}
                  className="border border-slate-200 rounded-lg px-3 py-1.5 text-xs font-bold tracking-widest uppercase text-slate-600 focus:outline-none focus:ring-2 focus:ring-indigo-400 bg-white w-40"
                />
              </div>
            )}
          </div>
        ))}

        {error && <p className="text-sm text-red-500">{error}</p>}

        <div className="flex justify-end gap-3">
          <button
            type="button"
            onClick={onCancel}
            className="px-6 py-2 rounded-full text-sm text-slate-500 hover:text-slate-700 border border-slate-200 hover:border-slate-300"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={saving}
            className="bg-slate-800 text-white px-8 py-2 rounded-full text-sm font-bold tracking-widest uppercase hover:bg-slate-700 disabled:opacity-50"
          >
            {saving ? 'Saving…' : 'Save Puzzle'}
          </button>
        </div>
      </form>
    </div>
  );
}
