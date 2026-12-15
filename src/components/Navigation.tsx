import { Menu, X } from 'lucide-react';
import { useState } from 'react';

const links = [['precios', 'Planes'], ['proyectos', 'Proyectos'], ['sobre-mi', 'Sobre mí'], ['faq', 'Preguntas']];

export default function Navigation() {
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-ink/95 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <a href="#" className="flex items-center gap-3">
          <img src="/brand/marca-pd.webp" alt="" className="h-9 w-auto" />
          <span className="font-display text-lg font-bold text-white">Palma Desarrollo</span>
        </a>
        <div className="hidden items-center gap-6 md:flex">
          {links.map(([id, text]) => <a key={id} href={`#${id}`} className="text-mist hover:text-gold">{text}</a>)}
          <a href="#contacto" className="rounded-lg bg-gold px-4 py-2 font-bold text-ink">Pedir propuesta</a>
        </div>
        <button className="p-2 text-white md:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Abrir menú">
          {open ? <X /> : <Menu />}
        </button>
      </nav>
      {open && (
        <div className="space-y-1 border-t border-white/10 px-4 py-3 md:hidden">
          {[...links, ['contacto', 'Pedir propuesta']].map(([id, text]) => (
            <a key={id} href={`#${id}`} onClick={() => setOpen(false)} className="block py-3 text-white">{text}</a>
          ))}
        </div>
      )}
    </header>
  );
}
