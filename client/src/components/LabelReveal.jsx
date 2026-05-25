import { useEffect, useState } from 'react';

export default function LabelReveal({ label, onDone }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!label) return;
    setVisible(true);
    const t = setTimeout(() => {
      setVisible(false);
      setTimeout(onDone, 300);
    }, 1800);
    return () => clearTimeout(t);
  }, [label]);

  if (!label) return null;

  return (
    <div
      className={`fixed inset-0 flex items-center justify-center pointer-events-none transition-opacity duration-300 ${
        visible ? 'opacity-100' : 'opacity-0'
      }`}
    >
      <div className="font-garamond font-light bg-slate-900 text-white px-8 py-5 rounded-2xl text-4xl tracking-[0.3em] uppercase shadow-2xl">
        {label}
      </div>
    </div>
  );
}
