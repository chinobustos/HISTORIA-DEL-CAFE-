import { useEffect, useRef, useState } from 'react';
import { MapPin } from 'lucide-react';
import { timeline } from '../data/coffee';
import { SectionLabel } from './ui';
import { Reveal } from './Reveal';

export function Timeline() {
  const [active, setActive] = useState(0);
  const itemsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = Number(
              (entry.target as HTMLElement).dataset.index ?? 0
            );
            setActive(idx);
          }
        });
      },
      { rootMargin: '-45% 0px -50% 0px', threshold: 0 }
    );

    itemsRef.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="historia" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionLabel
          index="01"
          title="Línea del tiempo del café"
          description="mil doscientos años desde una cabra inquieta en Etiopía hasta la taza trazable del siglo XXI. Cada hito redefinió cómo el mundo se relaciona con el grano."
        />

        <div className="mt-16 grid gap-8 lg:grid-cols-[280px_1fr] lg:gap-12">
          {/* Lista de hitos (sticky en desktop) */}
          <div className="lg:sticky lg:top-24 lg:self-start">
            <div className="relative">
              {/* línea vertical */}
              <div className="absolute left-4 top-0 h-full w-px bg-white/10" />
              <div
                className="absolute left-4 top-0 w-px bg-gradient-to-b from-emerald-glow via-emerald-glow to-cyan-tech transition-all duration-500"
                style={{ height: `${((active + 1) / timeline.length) * 100}%` }}
              />
              <ul className="space-y-1">
                {timeline.map((t, i) => (
                  <li key={t.year}>
                    <button
                      onClick={() => {
                        itemsRef.current[i]?.scrollIntoView({
                          behavior: 'smooth',
                          block: 'center',
                        });
                      }}
                      className="group relative flex w-full items-center gap-4 rounded-xl px-2 py-2.5 text-left transition-colors"
                    >
                      <span
                        className={`relative z-10 grid h-8 w-8 shrink-0 place-items-center rounded-full border transition-all ${
                          active === i
                            ? 'border-emerald-glow/50 bg-emerald-glow/10 text-emerald-glow'
                            : 'border-white/10 bg-ink-800 text-white/40'
                        }`}
                      >
                        <t.icon className="h-4 w-4" />
                      </span>
                      <span
                        className={`transition-colors ${
                          active === i ? 'text-white' : 'text-white/40'
                        }`}
                      >
                        <span className="block font-mono text-xs tracking-wider text-emerald-glow/80">
                          {t.year}
                        </span>
                        <span className="block text-[13px] font-medium leading-tight">
                          {t.title}
                        </span>
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Tarjetas de detalle */}
          <div className="space-y-6">
            {timeline.map((t, i) => (
              <div
                key={t.year}
                ref={(el) => {
                  itemsRef.current[i] = el;
                }}
                data-index={i}
              >
                <Reveal>
                  <article
                    className={`glass rounded-2xl p-6 sm:p-8 transition-all duration-500 ${
                      active === i
                        ? 'border-emerald-glow/30 bg-emerald-glow/[0.04]'
                        : ''
                    }`}
                  >
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="font-mono text-2xl font-bold text-emerald-glow">
                        {t.year}
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-full border border-white/10 px-2.5 py-1 text-[11px] text-white/50">
                        <MapPin className="h-3 w-3" />
                        {t.region}
                      </span>
                      <span className="ml-auto inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.02] px-3 py-1">
                        <t.icon className="h-3.5 w-3.5 text-emerald-glow" />
                        <span className="font-mono text-[10px] tracking-widest text-white/50">
                          HITO {String(i + 1).padStart(2, '0')}
                        </span>
                      </span>
                    </div>

                    <h3 className="mt-5 font-sans text-2xl font-bold tracking-tight text-white sm:text-3xl">
                      {t.title}
                    </h3>
                    <p className="mt-3 text-base leading-relaxed text-white/60">
                      {t.description}
                    </p>

                    {/* Barra de progreso del hito */}
                    <div className="mt-6 flex items-center gap-3">
                      <div className="h-1 flex-1 overflow-hidden rounded-full bg-white/5">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-emerald-glow to-cyan-tech/60 transition-all duration-700"
                          style={{
                            width: active === i ? '100%' : '0%',
                          }}
                        />
                      </div>
                      <span className="font-mono text-[10px] tracking-widest text-white/30">
                        {String(i + 1).padStart(2, '0')} /{' '}
                        {String(timeline.length).padStart(2, '0')}
                      </span>
                    </div>
                  </article>
                </Reveal>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
