import { WEBHOOK_URL } from '../config/siteConfig';

// Contrato con Make y Airtable: no renombrar claves sin actualizar el escenario.
export interface Lead {
  nombre: string;
  whatsapp: string;
  correo: string;
  web_actual: string;
  presupuesto: string;
  plan_interes: string;
  origen: string;
  consentimiento: boolean;
}

export function normalizeUrl(value: string): string | null {
  const v = value.trim();
  if (!v) return '';
  try {
    const url = new URL(/^https?:\/\//i.test(v) ? v : `https://${v}`);
    return url.hostname.includes('.') ? url.href : null;
  } catch {
    return null;
  }
}

export function trafficSource(): string {
  const p = new URLSearchParams(window.location.search);
  const utm = ['utm_source', 'utm_campaign', 'utm_content'].map((k) => p.get(k)).filter(Boolean);
  if (utm.length) return utm.join(' / ');
  return p.has('fbclid') ? 'meta' : 'directo';
}

export async function sendLead(lead: Lead): Promise<void> {
  if (!WEBHOOK_URL) throw new Error('Webhook sin configurar');
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 12000);
  try {
    const res = await fetch(WEBHOOK_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(lead),
      signal: controller.signal,
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
  } finally {
    clearTimeout(timer);
  }
}
