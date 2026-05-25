export default function GroupSizeHints({ groups, solvedGroups }) {
  const solvedPositions = new Set(solvedGroups.map(g => g.position));
  const remaining = groups
    .filter(g => !solvedPositions.has(g.position))
    .map(g => g.size)
    .sort((a, b) => b - a);

  if (remaining.length === 0) return null;

  return (
    <p className="font-raleway font-light text-xs text-slate-400 tracking-[0.2em] uppercase">
      find groups of{' '}
      {remaining.map((s, i) => (
        <span key={i}>
          <span className="font-semibold text-slate-500">{s}</span>
          {i < remaining.length - 1 && ' · '}
        </span>
      ))}
    </p>
  );
}
