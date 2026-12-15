// Añade solo reseñas reales y verificables. Con la lista vacía la sección no se muestra.
interface Review { quote: string; author: string; business: string; url?: string }
const reviews: Review[] = [];

export default function Testimonials() {
  if (!reviews.length) return null;
  return (
    <section className="px-4 pb-16 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <h2 className="font-display text-3xl font-bold text-white">Lo que dicen mis clientes</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {reviews.map((r) => (
            <figure key={r.author} className="rounded-xl bg-surface p-6">
              <blockquote className="text-slate-200">{r.quote}</blockquote>
              <figcaption className="mt-4 text-sm text-gold">
                {r.author}, {r.url ? <a href={r.url} target="_blank" rel="noopener noreferrer" className="underline">{r.business}</a> : r.business}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
