export const CONTACT = {
  brand: 'Palma Desarrollo',
  owner: 'Elian Palma Muñoz',
  // Confirma que este buzón existe antes de publicar.
  email: 'hola@palmadesarrollo.com',
  // Formato internacional sin "+" y sin el 0 inicial de Venezuela.
  whatsapp: '584128231012',
  portfolioUrl: 'https://elianpalma.com',
  linkedinUrl: 'https://www.linkedin.com/in/elian-wilfredo-palma-munoz/',
};

// Fase 3: pega aquí la URL del Custom Webhook de Make.
export const WEBHOOK_URL = '';

// Pega el ID del contenedor (GTM-XXXXXXX). Vacío = solo GA4 directo.
export const GTM_ID = '';
export const GA4_ID = 'G-VFLC4WZNFL';

export const whatsappUrl = (text: string) =>
  `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(text)}`;

// Deben coincidir carácter por carácter con las opciones del campo en Airtable.
export const BUDGETS = ['300 € – 500 €', '500 € – 800 €', '800 € – 1.500 €', 'Más de 2.000 €'] as const;

export interface Plan {
  id: 'Landing Page' | 'Web Informativa' | 'Tienda Online';
  price: string;
  forWho: string;
  delivery: string;
  features: string[];
  recommended?: boolean;
}

// Plazos e inclusiones: revísalos antes de publicar, son tu compromiso con el cliente.
export const PLANS: Plan[] = [
  {
    id: 'Landing Page',
    price: '300 €',
    forWho: 'Para captar contactos con un servicio o una campaña.',
    delivery: '5 a 7 días hábiles',
    features: [
      'Una página diseñada a medida, pensada primero para móvil',
      'Formulario que guarda cada contacto automáticamente',
      'Botón de WhatsApp',
      'Medición de visitas y contactos (Google Analytics)',
      'SEO básico',
      '30 días de soporte',
    ],
  },
  {
    id: 'Web Informativa',
    price: '700 €',
    forWho: 'Para negocios locales y profesionales que necesitan confianza y contactos.',
    delivery: '10 a 15 días hábiles',
    recommended: true,
    features: [
      'Todo lo de la Landing Page',
      'Varias páginas: inicio, servicios, sobre ti y contacto',
      'Mapas de calor para ver qué hacen tus visitantes',
      'SEO en cada página',
      '30 días de soporte',
    ],
  },
  {
    id: 'Tienda Online',
    price: '1.200 €',
    forWho: 'Para vender tus productos y cobrar en tu propia web.',
    delivery: '20 a 25 días hábiles',
    features: [
      'Catálogo que gestionas tú',
      'Pasarela de pago configurada',
      'Carrito y compra sencilla desde el móvil',
      'Medición de ventas y campañas',
      '30 días de soporte',
    ],
  },
];

export const HOSTING_NOTE =
  'Dominio y hosting no están incluidos: los pagas a tu nombre al proveedor y yo los configuro.';
