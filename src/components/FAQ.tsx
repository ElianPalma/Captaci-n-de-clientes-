import { HOSTING_NOTE } from '../config/siteConfig';

const faqs = [
  ['¿Cómo se paga?', '50 % para empezar y 50 % al entregarte la web lista, por transferencia SEPA a una cuenta en euros. Si necesitas otro método, lo vemos.'],
  ['¿La factura lleva IVA?', 'Se emite sin IVA español porque presto el servicio desde fuera de la Unión Europea. Consulta con tu gestor cómo declararla (inversión del sujeto pasivo).'],
  ['¿Incluye dominio y hosting?', HOSTING_NOTE],
  ['¿Cuánto tarda?', 'Landing Page: 5 a 7 días hábiles. Web Informativa: 10 a 15. Tienda Online: 20 a 25. El plazo empieza cuando tengo tus textos, imágenes y el pago inicial.'],
  ['¿Usas plantillas?', 'No. Diseño cada web según tu marca y lo que quieres conseguir.'],
  ['¿Qué pasa después de la entrega?', 'Tienes 30 días de soporte directo. Después puedes pedirme soporte o SEO y te lo cotizo aparte.'],
  ['¿Y si necesito algo que no está en los planes?', 'Elige el rango de presupuesto más cercano en el formulario y en la llamada preparamos una cotización a medida.'],
];

export default function FAQ() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
  };
  return (
    <section id="faq" className="px-4 py-16 sm:px-6 sm:py-24">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <div className="mx-auto max-w-3xl">
        <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">Antes de decidirte</h2>
        <div className="mt-8 divide-y divide-white/10 border-y border-white/10">
          {faqs.map(([q, a]) => (
            <details key={q} className="py-4">
              <summary className="cursor-pointer text-lg font-semibold text-white">{q}</summary>
              <p className="mt-3 text-mist">{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
