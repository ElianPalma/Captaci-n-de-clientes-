import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource-variable/exo-2';
import '@fontsource-variable/figtree';
import './index.css';
import { loadAnalytics } from './analytics';
import { whatsappUrl } from './config/siteConfig';
import CookieBanner from './components/CookieBanner';

let nombre = '';
try { nombre = JSON.parse(sessionStorage.getItem('pd-lead') ?? '{}').nombre ?? ''; } catch { /* sin datos */ }
loadAnalytics();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <main className="flex min-h-screen items-center justify-center px-4 text-center">
      <div className="max-w-lg">
        <img src="/brand/marca-pd.webp" alt="Palma Desarrollo" className="mx-auto h-20 w-auto" />
        <h1 className="mt-8 font-display text-3xl font-bold text-white sm:text-4xl">Solicitud recibida{nombre && `, ${nombre}`}</h1>
        <p className="mt-4 text-lg text-mist">Te escribiré por WhatsApp en menos de 24 horas laborables. Ten a mano dos horarios que te vengan bien para una llamada de 15 minutos.</p>
        <a href={whatsappUrl('Hola Elian, acabo de enviar el formulario.')} target="_blank" rel="noopener noreferrer" className="mt-8 inline-block rounded-lg bg-gold px-7 py-4 font-bold text-ink">Adelantar la conversación por WhatsApp</a>
        <p className="mt-6"><a href="/" className="text-mist underline">Volver a la página principal</a></p>
      </div>
    </main>
    <CookieBanner />
  </StrictMode>,
);
