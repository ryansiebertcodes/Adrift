export default function SubmitButton({ enabled, onClick }) {
  return (
    <button
      onClick={onClick}
      disabled={!enabled}
      className={`font-raleway font-light px-8 py-3 rounded-full text-sm tracking-[0.25em] uppercase transition-all duration-150 ${
        enabled
          ? 'bg-slate-800 text-white hover:bg-slate-700 active:scale-95 cursor-pointer'
          : 'bg-[#e4d8ce] text-[#b8a898] cursor-not-allowed'
      }`}
    >
      Submit
    </button>
  );
}
