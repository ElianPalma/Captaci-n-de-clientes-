import { CONTACT } from '../config/siteConfig';

export default function About() {
  return (
    <section id="sobre-mi" className="px-4 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto grid max-w-4xl items-center gap-8 md:grid-cols-[2fr_3fr]">
        <img src="/images/elian.webp" alt={CONTACT.owner} loading="lazy" className="aspect-square w-full rounded-2xl object-cover" />
        <div>
          <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">Hablas conmigo, no con un comercial</h2>
          <p className="mt-4 text-lg text-mist">
            Soy {CONTACT.owner}, desarrollador web con 5 años de experiencia. Me encargo del diseño, el desarrollo, el SEO y la medición de tu proyecto.
          </p>
          <p className="mt-3 text-mist">
            Trabajo en remoto desde Venezuela con clientes en España: reuniones por Google Meet en tu horario y pagos por transferencia SEPA a una cuenta en euros.
          </p>
          <a href={CONTACT.linkedinUrl} target="_blank" rel="noopener noreferrer" className="mt-5 inline-block font-semibold text-gold underline underline-offset-4">Ver mi perfil de LinkedIn</a>
        </div>
      </div>
    </section>
  );
}
