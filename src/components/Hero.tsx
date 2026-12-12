import { ArrowRight, MessageCircle } from 'lucide-react';
import { CONTACT_CONFIG, currentMarket } from '../config/siteConfig';

interface HeroProps {
  onCtaClick: () => void;
}

export default function Hero({ onCtaClick }: HeroProps) {
  const whatsappUrl = `https://api.whatsapp.com/send?phone=${CONTACT_CONFIG.whatsappNumber}&text=${encodeURIComponent(
    'Hola Elian, vi tu página y me gustaría cotizar un sitio web.'
  )}`;

  return (
    <section className="relative min-h-screen flex items-center justify-center px-4 sm:px-6 pt-24 pb-16 sm:pt-28 sm:pb-20 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900"></div>

      <div
        className="absolute inset-0 opacity-[0.07] pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(to right, #94a3b8 1px, transparent 1px), linear-gradient(to bottom, #94a3b8 1px, transparent 1px)',
          backgroundSize: '48px 48px',
          maskImage: 'radial-gradient(ellipse at center, black 30%, transparent 75%)',
          WebkitMaskImage: 'radial-gradient(ellipse at center, black 30%, transparent 75%)',
        }}
      ></div>

      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-64 md:w-96 h-64 md:h-96 bg-cyan-500 rounded-full filter blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-64 md:w-96 h-64 md:h-96 bg-emerald-500 rounded-full filter blur-3xl animate-pulse delay-1000"></div>
      </div>

      <div className="relative z-10 max-w-5xl mx-auto text-center w-full mt-10 md:mt-0">
        <div className="inline-block mb-6 px-4 py-2 bg-cyan-500/10 border border-cyan-500/20 rounded-full">
          <span className="text-cyan-400 text-xs sm:text-sm font-medium tracking-wide">
            {currentMarket.heroBadge}
          </span>
        </div>

        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight tracking-tight">
          Páginas web profesionales y{' '}
          <span className="bg-gradient-to-r from-cyan-400 to-emerald-400 bg-clip-text text-transparent block sm:inline">
            tiendas online
          </span>
        </h1>

        <h2 className="text-lg sm:text-xl md:text-2xl text-slate-300 mb-10 max-w-3xl mx-auto leading-relaxed px-2">
          {currentMarket.heroSubline}
        </h2>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={onCtaClick}
            className="group inline-flex items-center justify-center gap-3 px-6 sm:px-8 py-4 w-full sm:w-auto bg-gradient-to-r from-cyan-500 to-emerald-500 text-slate-900 text-base sm:text-lg font-bold rounded-lg hover:shadow-[0_0_20px_rgba(6,182,212,0.4)] transition-all duration-300 hover:-translate-y-1"
          >
            Ver Planes y Precios
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2.5 px-6 sm:px-8 py-4 w-full sm:w-auto bg-slate-800/80 border border-slate-700 hover:border-emerald-500/60 text-white text-base sm:text-lg font-semibold rounded-lg transition-all duration-300 hover:-translate-y-1"
          >
            <MessageCircle className="w-5 h-5 text-emerald-400" />
            Hablar por WhatsApp
          </a>
        </div>

        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 lg:gap-8 max-w-4xl mx-auto px-2">
          {[
            { value: '+7', label: 'Años de Experiencia' },
            { value: '100%', label: 'Diseño a Medida' },
            { value: '50/50', label: 'Pago Seguro' },
            { value: 'Directo', label: 'Sin Intermediarios' },
          ].map((stat) => (
            <div key={stat.label} className="text-center p-4 rounded-xl bg-slate-800/30 border border-slate-700/50 backdrop-blur-sm">
              <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-cyan-400 mb-1">{stat.value}</div>
              <div className="text-xs sm:text-sm text-slate-400 font-medium">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
