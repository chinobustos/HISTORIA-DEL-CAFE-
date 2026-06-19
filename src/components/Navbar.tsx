import { useState } from 'react';
import { Coffee, Menu, X } from 'lucide-react';
import { navSections } from '../data/coffee';
import { useScrollProgress, useActiveSection } from '../hooks/useScroll';

const ids = navSections.map((s) => s.id);

export function Navbar() {
  const progress = useScrollProgress();
  const active = useActiveSection(ids);
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="absolute inset-0 bg-ink-950/70 backdrop-blur-xl border-b border-white/5" />
      <div className="relative mx-auto flex max-w-7xl items-center justify-between px-5 py-3.5 sm:px-8">
        {/* Logo */}
        <a href="#origen" className="group flex items-center gap-2.5">
          <div className="grid h-8 w-8 place-items-center rounded-lg border border-white/10 bg-white/[0.03] transition-colors group-hover:border-emerald-glow/40">
            <Coffee className="h-4 w-4 text-emerald-glow" />
          </div>
          <div className="leading-tight">
            <p className="text-sm font-bold tracking-tight text-white">
              Atlas<span className="text-emerald-glow">.</span>Café
            </p>
            <p className="hidden font-mono text-[9px] tracking-[0.2em] text-white/35 sm:block">
              ORIGEN · GRANO · CULTURA
            </p>
          </div>
        </a>

        {/* Nav desktop */}
        <nav className="hidden md:flex items-center gap-1">
          {navSections.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className={`relative rounded-full px-3.5 py-1.5 text-sm transition-colors ${
                active === s.id
                  ? 'text-white'
                  : 'text-white/50 hover:text-white'
              }`}
            >
              {active === s.id && (
                <span className="absolute inset-0 rounded-full border border-emerald-glow/30 bg-emerald-glow/5" />
              )}
              <span className="relative">{s.label}</span>
            </a>
          ))}
        </nav>

        {/* CTA */}
        <a
          href="#mapa"
          className="hidden md:inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-1.5 text-xs font-medium text-white/80 transition-colors hover:border-emerald-glow/40 hover:text-white"
        >
          Explorar mapa
        </a>

        {/* Mobile toggle */}
        <button
          onClick={() => setOpen((v) => !v)}
          className="md:hidden grid h-9 w-9 place-items-center rounded-lg border border-white/10 bg-white/[0.03] text-white/80"
          aria-label="Menú"
        >
          {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden relative border-t border-white/5 bg-ink-950/95 backdrop-blur-xl">
          <nav className="mx-auto max-w-7xl px-5 py-3 sm:px-8">
            {navSections.map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                onClick={() => setOpen(false)}
                className={`flex items-center justify-between border-b border-white/5 px-2 py-3 text-sm last:border-0 ${
                  active === s.id ? 'text-emerald-glow' : 'text-white/70'
                }`}
              >
                {s.label}
                <span className="font-mono text-[10px] text-white/30">↗</span>
              </a>
            ))}
          </nav>
        </div>
      )}

      {/* Barra de progreso de lectura */}
      <div className="absolute inset-x-0 bottom-0 h-px bg-white/5">
        <div
          className="h-full bg-gradient-to-r from-emerald-glow/40 via-emerald-glow to-cyan-tech/70 transition-[width] duration-150 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>
    </header>
  );
}
