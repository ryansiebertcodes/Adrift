export default function WordTile({ word, selected, wrong, onClick }) {
  return (
    <button
      onClick={onClick}
      className={[
        'font-outfit rounded-lg px-3 py-4 text-sm font-normal tracking-widest uppercase transition-all duration-150 select-none',
        'focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400',
        selected && !wrong
          ? 'bg-slate-700 text-white scale-95 shadow-inner'
          : wrong
          ? 'bg-[#e8927c] text-white scale-95 animate-shake'
          : 'bg-[#e4d8ce] text-slate-800 hover:bg-[#daccbf] active:scale-95 cursor-pointer',
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {word}
    </button>
  );
}
