export default function ScoreDisplay({ score, wrongGuesses }) {
  return (
    <div className="font-raleway font-light flex items-center gap-6 text-sm text-slate-600 tracking-wide">
      <span>
        Score:{' '}
        <span className={`font-semibold tabular-nums ${score < 0 ? 'text-[#e8927c]' : 'text-slate-900'}`}>{score}</span>
      </span>
      <span>
        Wrong:{' '}
        <span className="font-semibold text-[#e8927c] tabular-nums">{wrongGuesses}</span>
      </span>
    </div>
  );
}
