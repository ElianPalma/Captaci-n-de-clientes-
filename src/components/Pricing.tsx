import { Check } from 'lucide-react';
import { PLANS, HOSTING_NOTE } from '../config/siteConfig';

export default function Pricing({ onSelect }: { onSelect: (plan: string) => void }) {
  return (
    <section id="precios" className="bg-surface px-4 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">Tres planes, sin letra pequeña</h2>
        <p className="mt-3 max-w-2xl text-lg text-mist">Sabes cuánto pagas, qué recibes y cuándo lo recibes antes de empezar.</p>
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {PLANS.map((p) => (
            <article key={p.id} className={`flex flex-col rounded-2xl bg-ink p-6 sm:p-8 ${p.recommended ? 'border-2 border-gold' : 'border border-white/10'}`}>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-display text-2xl font-bold text-white">{p.id}</h3>
                {p.recommended && <span className="rounded-full bg-gold px-3 py-1 text-xs font-bold text-ink">Recomendado</span>}
              </div>
              <p className="mt-2 text-mist">{p.forWho}</p>
              <p className="mt-6 font-display text-5xl font-extrabold text-gold">{p.price}</p>
              <p className="mt-1 text-sm text-mist">Pago único. Entrega en {p.delivery}.</p>
              <ul className="my-6 flex-1 space-y-3 border-t border-white/10 pt-6">
                {p.features.map((f) => (
                  <li key={f} className="flex gap-3 text-slate-200">
                    <Check className="mt-1 h-4 w-4 shrink-0 text-leaf" strokeWidth={3} />{f}
                  </li>
                ))}
              </ul>
              <button onClick={() => onSelect(p.id)} className={`rounded-lg px-5 py-3.5 font-bold ${p.recommended ? 'bg-gold text-ink hover:brightness-110' : 'border border-gold text-gold hover:bg-gold/10'}`}>
                Quiero {p.id === 'Tienda Online' ? 'mi tienda online' : p.id === 'Landing Page' ? 'mi landing page' : 'mi web informativa'}
              </button>
            </article>
          ))}
        </div>
        <p className="mt-6 text-sm text-mist">{HOSTING_NOTE} La factura se emite sin IVA español.</p>
      </div>
    </section>
  );
}
