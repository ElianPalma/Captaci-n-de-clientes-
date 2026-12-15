import { CONTACT } from '../config/siteConfig';

const projects = [
  { title: 'Fossil Ecuador', url: 'https://www.fossil.com.ec/', image: '/images/proyectos/fossil.webp' },
  { title: 'Arandu', url: 'https://arandu.com.ar/', image: '/images/proyectos/arandu.webp' },
  { title: 'Bodega Septima', url: 'https://tienda.bodegaseptima.com/', image: '/images/proyectos/bodega.webp' },
];

export default function Portfolio() {
  return (
    <section id="proyectos" className="px-4 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">Proyectos reales que puedes visitar</h2>
        <p className="mt-3 max-w-2xl text-lg text-mist">Ábrelos desde tu móvil y comprueba cómo cargan y cómo se ven.</p>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {projects.map((p) => (
            <a key={p.title} href={p.url} target="_blank" rel="noopener noreferrer" className="overflow-hidden rounded-xl border border-white/10 bg-surface hover:border-gold">
              <img src={p.image} alt={`Captura de la tienda ${p.title}`} width={900} height={600} loading="lazy" className="aspect-[3/2] w-full object-cover object-top" />
              <div className="p-5">
                <h3 className="text-lg font-bold text-white">{p.title}</h3>
                <p className="text-sm text-mist">Tienda online. Visitar sitio</p>
              </div>
            </a>
          ))}
        </div>
        <a href={CONTACT.portfolioUrl} target="_blank" rel="noopener noreferrer" className="mt-8 inline-block font-semibold text-gold underline underline-offset-4">Ver más proyectos en elianpalma.com</a>
      </div>
    </section>
  );
}
