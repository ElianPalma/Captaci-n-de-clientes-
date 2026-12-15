import { GTM_ID, GA4_ID } from './config/siteConfig';

declare global {
  interface Window { dataLayer: unknown[] }
}

const KEY = 'pd-cookies';
let loaded = false;

export const getConsent = (): 'si' | 'no' | null => {
  try { return localStorage.getItem(KEY) as 'si' | 'no' | null; } catch { return null; }
};

const addScript = (src: string) => {
  const s = document.createElement('script');
  s.async = true;
  s.src = src;
  document.head.appendChild(s);
};

// Carga GTM (o GA4 si aún no hay GTM) solo con consentimiento.
export function loadAnalytics() {
  if (loaded || getConsent() !== 'si') return;
  loaded = true;
  window.dataLayer = window.dataLayer || [];
  if (GTM_ID) {
    window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
    addScript(`https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`);
  } else {
    // gtag necesita el objeto "arguments", no un array.
    // eslint-disable-next-line @typescript-eslint/no-unused-vars, prefer-rest-params
    function gtag(..._args: unknown[]) { window.dataLayer.push(arguments); }
    gtag('js', new Date());
    gtag('config', GA4_ID);
    addScript(`https://www.googletagmanager.com/gtag/js?id=${GA4_ID}`);
  }
}

export function setConsent(value: 'si' | 'no') {
  try { localStorage.setItem(KEY, value); } catch { /* sin almacenamiento */ }
  if (value === 'si') loadAnalytics();
}
