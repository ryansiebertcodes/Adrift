import { useEffect, useState } from 'react';
import { EXAMPLE_PUZZLE } from './utils/puzzle';
import GameView from './components/GameView';
import AdminView from './components/AdminView';

export default function App() {
  const [route, setRoute] = useState(window.location.pathname);
  const [puzzle, setPuzzle] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const puzzleId = params.get('puzzle');

    if (puzzleId) {
      fetch(`/api/puzzles/${puzzleId}`)
        .then(r => r.json())
        .then(data => { setPuzzle(data); setLoading(false); })
        .catch(() => { setPuzzle(EXAMPLE_PUZZLE); setLoading(false); });
    } else {
      fetch('/api/puzzles/latest')
        .then(r => r.json())
        .then(data => { setPuzzle(data); setLoading(false); })
        .catch(() => { setPuzzle(EXAMPLE_PUZZLE); setLoading(false); });
    }
  }, []);

  useEffect(() => {
    const onPop = () => setRoute(window.location.pathname);
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  if (route === '/admin') {
    return <AdminView onNavigateGame={() => { window.history.pushState({}, '', '/'); setRoute('/'); }} />;
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-slate-400 text-sm tracking-widest uppercase">
        loading…
      </div>
    );
  }

  return (
    <div>
      <GameView puzzle={puzzle} />
      <div className="fixed top-3 right-3">
        <button
          onClick={() => { window.history.pushState({}, '', '/admin'); setRoute('/admin'); }}
          className="text-xs text-slate-300 hover:text-slate-500 tracking-widest uppercase"
        >
          admin
        </button>
      </div>
    </div>
  );
}
