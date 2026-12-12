export type MarketKey = 'ES' | 'MX';

// ============================================================================
// CAMBIA SOLO ESTA LÍNEA PARA DUPLICAR LA LANDING ENTRE ESPAÑA Y MÉXICO
// 'ES' = España (Euros, SEPA, +34) | 'MX' = México (Dólares, USD, +52)
// ============================================================================
export const ACTIVE_MARKET: MarketKey = 'ES';

export const CONTACT_CONFIG = {
  brandName: 'ELIAN.DEV',
  // Actualiza este correo cuando compres tu dominio corporativo
  email: 'hola@tudominio.com',CONTACT_CONFIG.profileImage
  whatsappNumber: '5804128231012',
  portfolioUrl: 'https://elianpalma.com',
  linkedinUrl: 'https://www.linkedin.com/in/elian-wilfredo-palma-munoz/',
  // Sube tu foto en: public/images/elian-perfil.jpg
  profileImage: '/images/elian.png',
};

export interface MarketConfig {
  code: MarketKey;
  countryName: string;
  currency: 'EUR' | 'USD';
  defaultPhoneCode: string;
  heroBadge: string;
  heroSubline: string;
  prices: {
    landing: string;
    informativa: string;
    tiendaLanding: string;
    ecommerce: string;
  };
  paymentMethods: {
    name: string;
    description: string;
    highlight?: boolean;
  }[];
  footerLocation: string;
  footerSchedule: string;
}

export const MARKETS: Record<MarketKey, MarketConfig> = {
  ES: {
    code: 'ES',
    countryName: 'España',
    currency: 'EUR',
    defaultPhoneCode: '+34',
    heroBadge: 'Desarrollo Web Profesional · +7 Años de Experiencia',
    heroSubline: 'Diseño y desarrollo web rápido, profesional y listo para vender para autónomos y empresas en España.',
    prices: {
      landing: '300 €',
      informativa: '700 €',
      tiendaLanding: 'Consultar',
      ecommerce: '1.200 €',
    },
    paymentMethods: [
      {
        name: 'Transferencia Bancaria SEPA',
        description: 'Transferencia local en Euros (EUR) a cuenta europea',
        highlight: true,
      },
      {
        name: 'Transferencia Internacional',
        description: 'Pagos en EUR o USD para empresas',
      },
      {
        name: 'Esquema 50% / 50%',
        description: '50% al iniciar y 50% al aprobar la entrega final',
      },
    ],
    footerLocation: 'Operación 100% Remota · Clientes en España y Europa',
    footerSchedule: 'Atención y Entregas en Horario CET (España)',
  },
  MX: {
    code: 'MX',
    countryName: 'México',
    currency: 'USD',
    defaultPhoneCode: '+52',
    heroBadge: 'Desarrollo Web Profesional · +7 Años de Experiencia',
    heroSubline: 'Diseño y desarrollo web rápido, profesional y listo para vender para negocios y pymes en México.',
    prices: {
      landing: '$250',
      informativa: '$600',
      tiendaLanding: 'Consultar',
      ecommerce: '$1,000',
    },
    paymentMethods: [
      {
        name: 'Transferencia Bancaria (USD)',
        description: 'Transferencia internacional o cuenta en EE. UU. (Facebank)',
        highlight: true,
      },
      {
        name: 'Pago por Hitos',
        description: 'Sin mensualidades ocultas, pago único por proyecto',
      },
      {
        name: 'Esquema 50% / 50%',
        description: '50% al iniciar y 50% al aprobar la entrega final',
      },
    ],
    footerLocation: 'Operación 100% Remota · Clientes en México y LATAM',
    footerSchedule: 'Atención directa en Horario Ciudad de México (CST)',
  },
};

export const currentMarket = MARKETS[ACTIVE_MARKET];
