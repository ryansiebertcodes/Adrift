export default function ScoreDisplay({ score, wrongGuesses }) {
  return (
    <div className="font-raleway font-light flex items-center gap-6 text-sm text-slate-500 tracking-wide">
      <span>
        Score:{' '}
        <span className="font-semibold text-slate-800 tabular-nums">{score}</span>
      </span>
      <span>
        Wrong:{' '}
        <span className="font-semibold text-red-500 tabular-nums">{wrongGuesses}</span>
      </span>
    </div>
  );
}
