import { PLANS, whatsappUrl } from '../config/siteConfig';

export default function Hero() {
  return (
    <section className="px-4 pb-16 pt-28 sm:px-6 sm:pb-24 sm:pt-36">
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1.25fr_1fr]">
        <div>
          <h1 className="font-display text-4xl font-extrabold leading-[1.08] text-white sm:text-5xl lg:text-6xl">
            Tu web debería traerte clientes, no espantarlos
          </h1>
          <p className="mt-6 max-w-xl text-lg text-mist sm:text-xl">
            Si carga lenta o se ve mal en el móvil, la gente se va antes de escribirte. Hago webs rápidas para pymes y autónomos en España, con precio cerrado desde 300 € y sin presupuestos inflados de agencia.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href="#precios" className="rounded-lg bg-gold px-7 py-4 text-center text-lg font-bold text-ink hover:brightness-110">Ver planes y precios</a>
            <a href={whatsappUrl('Hola Elian, vi tu página y quiero información sobre una web.')} target="_blank" rel="noopener noreferrer" className="rounded-lg border border-leaf px-7 py-4 text-center text-lg font-semibold text-white hover:bg-leaf/15">Escribirme por WhatsApp</a>
          </div>
        </div>

        <div className="rounded-2xl border border-gold/40 bg-surface p-6 sm:p-8">
          <h2 className="font-display text-xl font-bold text-white">Precios cerrados, a la vista</h2>
          <ul className="mt-4 divide-y divide-white/10">
            {PLANS.map((p) => (
              <li key={p.id} className="flex items-baseline justify-between gap-4 py-4">
                <div>
                  <p className="font-semibold text-white">{p.id}</p>
                  <p className="text-sm text-mist">Entrega en {p.delivery}</p>
                </div>
                <p className="font-display text-2xl font-bold text-gold">{p.price}</p>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-sm text-mist">Pago en dos partes: 50 % al empezar y 50 % al entregar.</p>
        </div>
      </div>
    </section>
  );
}
