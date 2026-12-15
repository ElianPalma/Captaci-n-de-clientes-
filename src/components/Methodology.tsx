const steps = [
  ['Llamada de 15 minutos', 'Me cuentas qué vendes y qué quieres conseguir. Te digo qué plan encaja.'],
  ['Propuesta y 50 % inicial', 'Recibes en una página el alcance, la fecha de entrega y el precio total.'],
  ['Diseño que apruebas', 'Ves cómo quedará tu web antes de que la programe.'],
  ['Desarrollo y revisión', 'La construyo y revisamos juntos una versión que ya funciona.'],
  ['Entrega y 50 % final', 'Pagas el resto cuando apruebas la web lista.'],
  ['Manual y soporte', 'Te explico en vivo cómo gestionarla y tienes 30 días de soporte.'],
];

export default function Methodology() {
  return (
    <section id="proceso" className="bg-surface px-4 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">Cómo pasamos de la idea a tu web publicada</h2>
        <ol className="mt-10 grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {steps.map(([title, text], i) => (
            <li key={title} className="border-t-2 border-leaf pt-4">
              <p className="font-display text-gold">Paso {i + 1}</p>
              <h3 className="mt-1 text-lg font-bold text-white">{title}</h3>
              <p className="mt-2 text-mist">{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
