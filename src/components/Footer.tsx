import { Coffee, BookOpen, ExternalLink } from 'lucide-react';
import { navSections } from '../data/coffee';

const sources = [
  {
    name: 'Specialty Coffee Association',
    url: 'https://sca.coffee',
  },
  {
    name: 'ICO · International Coffee Organization',
    url: 'https://www.ico.org',
  },
  {
    name: 'World Coffee Research',
    url: 'https://worldcoffeeresearch.org',
  },
  {
    name: 'Perfect Daily Grind',
    url: 'https://perfectdailygrind.com',
  },
];

export function Footer() {
  return (
    <footer className="relative border-t border-white/5 bg-ink-900">
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-16">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr_1fr]">
          {/* Marca */}
          <div>
            <div className="flex items-center gap-2.5">
              <div className="grid h-9 w-9 place-items-center rounded-lg border border-white/10 bg-white/[0.03]">
                <Coffee className="h-4 w-4 text-emerald-glow" />
              </div>
              <p className="font-sans text-base font-bold tracking-tight text-white">
                Atlas<span className="text-emerald-glow">.</span>Café
              </p>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/45">
              Un atlas educativo de código abierto sobre la historia, el grano
              y la geografía del café de especialidad. Sin fines comerciales:
              hecho para aprender e inspirar.
            </p>
            <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.02] px-3 py-1.5">
              <BookOpen className="h-3.5 w-3.5 text-emerald-glow" />
              <span className="font-mono text-[11px] tracking-widest text-white/50">
                PROYECTO DIVULGATIVO · 2025
              </span>
            </div>
          </div>

          {/* Secciones */}
          <div>
            <p className="font-mono text-[11px] tracking-widest text-white/40">
              NAVEGACIÓN
            </p>
            <ul className="mt-4 space-y-2.5">
              {navSections.map((s) => (
                <li key={s.id}>
                  <a
                    href={`#${s.id}`}
                    className="text-sm text-white/60 transition-colors hover:text-emerald-glow"
                  >
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Fuentes */}
          <div>
            <p className="font-mono text-[11px] tracking-widest text-white/40">
              FUENTES INFORMATIVAS
            </p>
            <ul className="mt-4 space-y-2.5">
              {sources.map((s) => (
                <li key={s.name}>
                  <a
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1.5 text-sm text-white/60 transition-colors hover:text-emerald-glow"
                  >
                    {s.name}
                    <ExternalLink className="h-3 w-3 opacity-0 transition-opacity group-hover:opacity-100" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Línea inferior */}
        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/5 pt-6 sm:flex-row">
          <p className="text-xs text-white/35">
            Investigación y diseño · atlas divulgativo sobre el café. Los datos
            provienen de organismos cafeteros públicos.
          </p>
          <p className="font-mono text-[10px] tracking-widest text-white/30">
            HECHO CON LUCIDE · REACT · TAILWIND
          </p>
        </div>
      </div>
    </footer>
  );
}
