import { CONTACT } from '../config/siteConfig';

const legal = [
  ['privacidad', 'Política de privacidad', `Responsable: ${CONTACT.owner} (${CONTACT.brand}), ${CONTACT.email}. Uso los datos del formulario solo para responder tu solicitud y preparar tu propuesta, con tu consentimiento. Se tratan mediante Make y Airtable como proveedores de automatización y almacenamiento, que pueden alojarlos fuera de la Unión Europea. No los vendo. Puedes pedir acceso, rectificación o supresión escribiendo a ${CONTACT.email}, y reclamar ante la Agencia Española de Protección de Datos.`],
  ['cookies', 'Política de cookies', 'Las cookies de analítica y publicidad (Google Analytics y, si se activan, Meta y Microsoft Clarity) solo se cargan si las aceptas. Puedes cambiar tu elección borrando los datos de este sitio en tu navegador.'],
  ['terminos', 'Condiciones del servicio', 'El alcance, plazo y precio de cada proyecto quedan fijados en la propuesta. Se paga 50 % al inicio y 50 % a la entrega. Lo que no figure en la propuesta se cotiza aparte.'],
];

export default function Footer() {
  return (
    <footer className="border-t border-white/10 px-4 py-12 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col items-center gap-4 text-center">
          <img src="/brand/logo-completo.webp" alt="Palma Desarrollo" loading="lazy" className="h-40 w-auto" />
          <p className="text-mist">Webs y tiendas online para pymes y autónomos en España.</p>
          <a href={`mailto:${CONTACT.email}`} className="text-gold underline">{CONTACT.email}</a>
        </div>
        <div className="mx-auto mt-8 max-w-3xl space-y-2 text-sm text-mist">
          {legal.map(([id, title, text]) => (
            <details key={id} id={id}>
              <summary className="cursor-pointer text-white">{title}</summary>
              <p className="mt-2">{text}</p>
            </details>
          ))}
        </div>
        <p className="mt-8 text-center text-sm text-mist">© {new Date().getFullYear()} {CONTACT.brand}</p>
      </div>
    </footer>
  );
}
