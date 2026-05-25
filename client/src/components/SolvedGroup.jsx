const POSITION_COLORS = [
  'bg-sky-100 border-sky-200 text-sky-800',
  'bg-violet-100 border-violet-200 text-violet-800',
  'bg-amber-100 border-amber-200 text-amber-800',
  'bg-emerald-100 border-emerald-200 text-emerald-800',
];

export default function SolvedGroup({ group, revealed }) {
  const color = POSITION_COLORS[(group.position - 1) % POSITION_COLORS.length];
  return (
    <div
      className={`rounded-lg border px-4 py-3 flex items-center justify-between gap-3 transition-all duration-500 ${color}`}
      style={{ animation: 'slideDown 0.3s ease-out' }}
    >
      <span className="font-raleway font-light text-xs tracking-[0.2em] uppercase opacity-50 shrink-0">
        {group.position} · {group.points}
      </span>
      <span className="font-outfit flex flex-wrap gap-2 justify-center">
        {group.words.map(w => (
          <span key={w} className="text-sm tracking-wider uppercase">
            {w}
          </span>
        ))}
      </span>
      {revealed && (
        <span className="font-raleway font-light text-xs tracking-[0.25em] uppercase opacity-60 shrink-0">
          {revealed}
        </span>
      )}
    </div>
  );
}
