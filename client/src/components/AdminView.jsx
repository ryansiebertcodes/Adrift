import { useEffect, useState } from 'react';
import PuzzleEditor from './PuzzleEditor';

export default function AdminView({ onNavigateGame }) {
  const [puzzles, setPuzzles] = useState([]);
  const [editing, setEditing] = useState(null);
  const [creating, setCreating] = useState(false);

  const load = () =>
    fetch('/api/puzzles')
      .then(r => r.json())
      .then(setPuzzles)
      .catch(() => {});

  useEffect(() => { load(); }, []);

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this puzzle?')) return;
    await fetch(`/api/puzzles/${id}`, { method: 'DELETE' });
    load();
  };

  const handleSaved = () => {
    setEditing(null);
    setCreating(false);
    load();
  };

  if (creating) {
    return <PuzzleEditor onSave={handleSaved} onCancel={() => setCreating(false)} />;
  }

  if (editing) {
    return <PuzzleEditor puzzleId={editing} onSave={handleSaved} onCancel={() => setEditing(null)} />;
  }

  return (
    <div className="min-h-screen bg-white px-6 py-10 max-w-2xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Adrift Admin</h1>
          <p className="text-xs text-slate-400 tracking-widest uppercase mt-1">puzzle manager</p>
        </div>
        <div className="flex gap-3">
          <button
            onClick={onNavigateGame}
            className="text-xs text-slate-400 hover:text-slate-600 tracking-widest uppercase"
          >
            ← game
          </button>
          <button
            onClick={() => setCreating(true)}
            className="bg-slate-800 text-white px-4 py-2 rounded-full text-xs font-bold tracking-widest uppercase hover:bg-slate-700"
          >
            + new puzzle
          </button>
        </div>
      </div>

      {puzzles.length === 0 ? (
        <p className="text-sm text-slate-400 text-center py-16">No puzzles yet. Create one above.</p>
      ) : (
        <div className="flex flex-col gap-3">
          {puzzles.map(p => (
            <div
              key={p.id}
              className="flex items-center justify-between bg-slate-50 rounded-lg px-4 py-3 border border-slate-100"
            >
              <div>
                <p className="font-semibold text-slate-800 text-sm">{p.title}</p>
                <p className="text-xs text-slate-400">{new Date(p.created_at).toLocaleDateString()}</p>
              </div>
              <div className="flex gap-3 text-xs">
                <button
                  onClick={() => { window.history.pushState({}, '', `/?puzzle=${p.id}`); onNavigateGame(); }}
                  className="text-indigo-500 hover:text-indigo-700 font-medium"
                >
                  play
                </button>
                <button
                  onClick={() => setEditing(p.id)}
                  className="text-slate-500 hover:text-slate-700 font-medium"
                >
                  edit
                </button>
                <button
                  onClick={() => handleDelete(p.id)}
                  className="text-red-400 hover:text-red-600 font-medium"
                >
                  delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
