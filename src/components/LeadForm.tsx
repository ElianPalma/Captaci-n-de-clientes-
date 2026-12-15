import { useState, type FormEvent } from 'react';
import { BUDGETS, PLANS, whatsappUrl } from '../config/siteConfig';
import { normalizeUrl, sendLead, trafficSource } from '../lib/lead';

const CODES = [
  ['+34', 'España'], ['+351', 'Portugal'], ['+376', 'Andorra'], ['+33', 'Francia'],
  ['+39', 'Italia'], ['+49', 'Alemania'], ['+44', 'Reino Unido'], ['+58', 'Venezuela'],
];

const field =
  'w-full rounded-lg border border-slate-300 bg-white px-3.5 py-3 text-base text-ink placeholder:text-slate-400 focus:border-leaf focus:outline-none focus:ring-2 focus:ring-leaf/40';
const label = 'mb-1.5 block text-sm font-semibold text-ink';

export default function LeadForm({ plan, onPlanChange }: { plan: string; onPlanChange: (p: string) => void }) {
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const get = (k: string) => String(data.get(k) ?? '').trim();
    if (get('empresa')) return; // trampa anti-spam

    const phone = get('telefono').replace(/\D/g, '');
    const web = normalizeUrl(get('web_actual'));
    if (phone.length < 7 || phone.length > 14) return setError('Revisa tu número de WhatsApp: escribe solo el número, sin el prefijo.');
    if (web === null) return setError('Revisa la dirección de tu web (ejemplo: tunegocio.es) o deja el campo vacío.');

    setError('');
    setSending(true);
    try {
      await sendLead({
        nombre: get('nombre'),
        whatsapp: `${get('prefijo')}${phone}`,
        correo: get('correo'),
        web_actual: web,
        presupuesto: get('presupuesto'),
        plan_interes: plan,
        origen: trafficSource(),
        consentimiento: true,
      });
      try {
        sessionStorage.setItem('pd-lead', JSON.stringify({ nombre: get('nombre').split(' ')[0] }));
      } catch { /* sin almacenamiento */ }
      window.location.assign('/gracias/');
    } catch (err) {
      console.error(err);
      setError('No se pudo enviar tu solicitud. Inténtalo de nuevo o escríbeme por WhatsApp.');
      setSending(false);
    }
  };

  return (
    <section id="contacto" className="bg-paper px-4 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[1fr_1.15fr]">
        <div>
          <h2 className="font-display text-3xl font-bold text-ink sm:text-4xl">Cuéntame qué necesita tu negocio</h2>
          <p className="mt-4 max-w-md text-lg text-slate-700">
            Te toma un minuto. Respondo en menos de 24 horas laborables por WhatsApp para proponerte una llamada de 15 minutos.
          </p>
          <ul className="mt-6 space-y-3 text-slate-700">
            <li>Si dejas tu web actual, la reviso antes y te digo qué está fallando.</li>
            <li>Recibes una propuesta de una página con alcance, fecha y precio total.</li>
            <li>Pagas 50 % para empezar y 50 % al entregarte la web.</li>
          </ul>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-xl sm:p-8">
          <div>
            <label className={label} htmlFor="nombre">Nombre completo</label>
            <input className={field} id="nombre" name="nombre" required minLength={3} autoComplete="name" />
          </div>
          <div>
            <label className={label} htmlFor="telefono">WhatsApp</label>
            <div className="flex gap-2">
              <select name="prefijo" aria-label="Prefijo del país" defaultValue="+34" className={`${field} !w-28 shrink-0`}>
                {CODES.map(([code, country]) => <option key={code} value={code}>{code} {country}</option>)}
              </select>
              <input className={field} id="telefono" name="telefono" type="tel" inputMode="tel" required autoComplete="tel-national" placeholder="600 000 000" />
            </div>
          </div>
          <div>
            <label className={label} htmlFor="correo">Correo electrónico</label>
            <input className={field} id="correo" name="correo" type="email" required autoComplete="email" placeholder="tu@negocio.es" />
          </div>
          <div>
            <label className={label} htmlFor="web_actual">Tu web actual <span className="font-normal text-slate-500">(opcional)</span></label>
            <input className={field} id="web_actual" name="web_actual" inputMode="url" placeholder="tunegocio.es" />
          </div>
          <div>
            <label className={label} htmlFor="presupuesto">Presupuesto</label>
            <select className={field} id="presupuesto" name="presupuesto" required defaultValue="">
              <option value="" disabled>Elige un rango</option>
              {BUDGETS.map((b) => <option key={b} value={b}>{b}</option>)}
            </select>
          </div>
          <div>
            <label className={label} htmlFor="plan">Plan que te interesa <span className="font-normal text-slate-500">(opcional)</span></label>
            <select className={field} id="plan" value={plan} onChange={(e) => onPlanChange(e.target.value)}>
              <option value="">Aún no lo sé</option>
              {PLANS.map((p) => <option key={p.id} value={p.id}>{p.id} ({p.price})</option>)}
            </select>
          </div>
          <input type="text" name="empresa" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
          <label className="flex items-start gap-3 text-sm text-slate-700">
            <input type="checkbox" required className="mt-1 h-4 w-4 shrink-0 accent-leaf" />
            <span>Acepto que Palma Desarrollo use estos datos para responder mi solicitud, según la <a href="#privacidad" onClick={() => document.getElementById('privacidad')?.setAttribute('open', '')} className="underline">política de privacidad</a>.</span>
          </label>
          {error && (
            <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-800">
              {error}{' '}
              <a className="font-semibold underline" target="_blank" rel="noopener noreferrer" href={whatsappUrl('Hola Elian, quiero información sobre una web.')}>Abrir WhatsApp</a>
            </p>
          )}
          <button disabled={sending} className="w-full rounded-lg bg-gold px-6 py-4 text-lg font-bold text-ink transition hover:brightness-110 disabled:opacity-60">
            {sending ? 'Enviando…' : 'Enviar mi solicitud'}
          </button>
          <p className="text-center text-sm text-slate-500">Sin compromiso de compra.</p>
        </form>
      </div>
    </section>
  );
}
