import { ExternalLink, ArrowUpRight } from 'lucide-react';
import { useState } from 'react';
import { CONTACT_CONFIG } from '../config/siteConfig';

export interface ProjectItem {
  title: string;
  category: string;
  description: string;
  url: string;
  // Sube tus capturas en: public/images/proyectos/
  image: string;
}

// ============================================================================
// EDITA AQUÍ TUS PROYECTOS DESTACADOS (3 o 4 es lo ideal para no saturar)
// ============================================================================
const featuredProjects: ProjectItem[] = [
  {
    title: 'Alder Vane',
    category: 'Tienda Online · Shopify',
    description: 'E-commerce internacional con diseño minimalista, optimización de conversión y medición de campañas.',
    url: 'https://alder-vane.com',
    image: '/images/proyectos/alder-vane.webp',
  },
  {
    title: 'Proyecto Corporativo 2',
    category: 'Web Informativa',
    description: 'Sitio corporativo rápido y adaptable a móvil diseñado para captar solicitudes de presupuesto.',
    url: 'https://elianpalma.com',
    image: '/images/proyectos/proyecto-2.webp',
  },
  {
    title: 'Proyecto E-commerce 3',
    category: 'Tienda Online',
    description: 'Catálogo estructurado por categorías con pasarela de pagos integrada y experiencia de compra ágil.',
    url: 'https://elianpalma.com',
    image: '/images/proyectos/proyecto-3.webp',
  },
];

function ProjectCard({ project }: { project: ProjectItem }) {
  const [imgError, setImgError] = useState(false);

  return (
    <a
      href={project.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group bg-slate-900 border border-slate-700/80 rounded-2xl overflow-hidden hover:border-cyan-500/50 transition-all duration-300 flex flex-col"
    >
      <div className="relative h-52 bg-slate-800 overflow-hidden">
        {imgError ? (
          <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-slate-800 to-slate-900 p-6 text-center">
            <span className="text-cyan-400 font-bold text-xl mb-1">{project.title}</span>
            <span className="text-slate-500 text-xs">{project.category}</span>
          </div>
        ) : (
          <img
            src={project.image}
            alt={`Captura del proyecto ${project.title}`}
            className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
            onError={() => setImgError(true)}
          />
        )}
        <div className="absolute top-3 left-3 px-3 py-1 bg-slate-900/85 backdrop-blur-sm border border-slate-700 rounded-full text-xs font-medium text-cyan-300">
          {project.category}
        </div>
      </div>

      <div className="p-6 flex flex-col flex-grow">
        <div className="flex items-center justify-between gap-2 mb-2">
          <h3 className="text-xl font-bold text-white group-hover:text-cyan-400 transition-colors">
            {project.title}
          </h3>
          <ArrowUpRight className="w-5 h-5 text-slate-500 group-hover:text-cyan-400 transition-colors shrink-0" />
        </div>
        <p className="text-slate-400 text-sm leading-relaxed">{project.description}</p>
      </div>
    </a>
  );
}

export default function Portfolio() {
  return (
    <section id="proyectos" className="py-16 sm:py-20 px-4 sm:px-6 bg-slate-800/60 border-y border-slate-800">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12 sm:mb-14">
          <div className="inline-block mb-4 px-4 py-1.5 bg-cyan-500/10 border border-cyan-500/20 rounded-full">
            <span className="text-cyan-400 text-xs sm:text-sm font-medium tracking-wide">
              Casos Reales
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4 leading-tight">
            Algunos proyectos <span className="text-cyan-400">recientes</span>
          </h2>
          <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto">
            Sitios web y tiendas online desarrolladas para negocios reales, enfocadas en velocidad y ventas.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 mb-10">
          {featuredProjects.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </div>

        <div className="text-center">
          <a
            href={CONTACT_CONFIG.portfolioUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3.5 bg-slate-900 border border-slate-700 hover:border-cyan-500/60 text-white font-semibold rounded-xl transition-all hover:-translate-y-0.5"
          >
            Ver portafolio completo en elianpalma.com
            <ExternalLink className="w-4 h-4 text-cyan-400" />
          </a>
        </div>
      </div>
    </section>
  );
}
