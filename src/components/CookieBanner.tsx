import { useState } from 'react';
import { getConsent, setConsent } from '../analytics';

export default function CookieBanner() {
  const [visible, setVisible] = useState(() => getConsent() === null);
  if (!visible) return null;
  const choose = (v: 'si' | 'no') => { setConsent(v); setVisible(false); };
  return (
    <div role="region" aria-label="Cookies" className="fixed inset-x-3 bottom-3 z-[60] mx-auto max-w-2xl rounded-xl border border-gold/40 bg-surface p-4 shadow-2xl sm:flex sm:items-center sm:gap-4">
      <p className="text-sm text-slate-200">Uso cookies de medición para saber qué funciona en esta web. Se cargan solo si aceptas.</p>
      <div className="mt-3 grid shrink-0 grid-cols-2 gap-2 sm:mt-0">
        <button onClick={() => choose('no')} className="rounded-lg border border-white/30 px-4 py-2 font-semibold text-white">Rechazar</button>
        <button onClick={() => choose('si')} className="rounded-lg border border-gold bg-gold px-4 py-2 font-semibold text-ink">Aceptar</button>
      </div>
    </div>
  );
}
