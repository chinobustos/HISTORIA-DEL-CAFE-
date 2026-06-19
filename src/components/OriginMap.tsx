import { useState } from 'react';
import { Globe2, Navigation } from 'lucide-react';
import { regions, terroirFactors, type Region } from '../data/coffee';
import { SectionLabel, Card } from './ui';
import { Reveal } from './Reveal';

export function OriginMap() {
  const [selected, setSelected] = useState<Region>(regions[0]);

  return (
    <section id="mapa" className="relative py-24 sm:py-32">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-grid-soft [background-size:60px_60px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <SectionLabel
          index="03"
          title="Mapa de origen"
          description="El cinturón del café abraza el trópico entre los paralelos 25° N y 30° S. El terroir —altitud, suelo, precipitación— define el perfil de cata. Seis regiones clave explican el mapa del sabor."
        />

        {/* Bento: mapa + detalle */}
        <div className="mt-12 grid gap-6 lg:grid-cols-[1.1fr_1fr]">
          {/* Panel mapa */}
          <Reveal>
            <Card className="relative overflow-hidden p-5 sm:p-7">
              <div className="mb-4 flex items-center justify-between">
                <div className="flex items-center gap-2 text-white/40">
                  <Globe2 className="h-4 w-4" />
                  <span className="font-mono text-[11px] tracking-widest">
                    CINTURÓN DEL CAFÉ
                  </span>
                </div>
                <span className="font-mono text-[10px] text-white/30">
                  25°N — 30°S
                </span>
              </div>

              {/* Esquema de mapa (líneas de latitud + nodos) */}
              <div className="relative aspect-[16/10] rounded-2xl border border-white/5 bg-gradient-to-b from-ink-800 to-ink-900 p-4">
                {/* Bandas latitudinales */}
                <div className="absolute inset-x-4 top-1/4 h-px bg-emerald-glow/15" />
                <div className="absolute inset-x-4 top-1/2 h-px bg-emerald-glow/25" />
                <div className="absolute inset-x-4 top-3/4 h-px bg-emerald-glow/15" />
                <span className="absolute left-2 top-1/4 -translate-y-1/2 font-mono text-[8px] tracking-widest text-white/25">
                  TROP. CÁNCER
                </span>
                <span className="absolute left-2 top-1/2 -translate-y-1/2 font-mono text-[8px] tracking-widest text-emerald-glow/60">
                  ECUADOR
                </span>
                <span className="absolute left-2 top-3/4 -translate-y-1/2 font-mono text-[8px] tracking-widest text-white/25">
                  TROP. CAPRIC.
                </span>

                {/* Nodos de regiones */}
                {regions.map((r, i) => {
                  // distribución aproximada sobre el esquema
                  const pos = [
                    { x: '58%', y: '48%', label: 'Etiopía' },
                    { x: '26%', y: '40%', label: 'Guatemala' },
                    { x: '25%', y: '46%', label: 'Costa Rica' },
                    { x: '16%', y: '30%', label: 'Hawái' },
                    { x: '78%', y: '58%', label: 'Sumatra' },
                    { x: '34%', y: '68%', label: 'Brasil' },
                  ][i];
                  const isActive = selected.id === r.id;
                  return (
                    <button
                      key={r.id}
                      onClick={() => setSelected(r)}
                      className="group absolute -translate-x-1/2 -translate-y-1/2"
                      style={{ left: pos.x, top: pos.y }}
                      aria-label={pos.label}
                    >
                      {/* Pulso */}
                      {isActive && (
                        <span className="absolute inset-0 -m-2 animate-ping rounded-full border border-emerald-glow/40" />
                      )}
                      <span
                        className={`block h-3 w-3 rounded-full border transition-all ${
                          isActive
                            ? 'bg-emerald-glow border-emerald-glow shadow-[0_0_12px_rgba(52,245,197,0.9)]'
                            : 'border-white/40 bg-ink-900 group-hover:border-emerald-glow/60'
                        }`}
                      />
                      <span
                        className={`absolute left-1/2 top-full mt-1 -translate-x-1/2 whitespace-nowrap font-mono text-[9px] tracking-wider transition-colors ${
                          isActive ? 'text-emerald-glow' : 'text-white/30 group-hover:text-white/60'
                        }`}
                      >
                        {r.name}
                      </span>
                    </button>
                  );
                })}

                {/* Punto ecuador decorativo */}
                <span className="absolute left-1/2 top-1/2 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-tech/60" />
              </div>

              {/* Leyenda / regiones chips */}
              <div className="mt-5 flex flex-wrap gap-1.5">
                {regions.map((r) => (
                  <button
                    key={r.id}
                    onClick={() => setSelected(r)}
                    className={`rounded-lg border px-2.5 py-1.5 text-[11px] font-medium transition-all ${
                      selected.id === r.id
                        ? 'border-emerald-glow/40 bg-emerald-glow/10 text-emerald-glow'
                        : 'border-white/10 text-white/40 hover:text-white'
                    }`}
                  >
                    {r.name}
                  </button>
                ))}
              </div>
            </Card>
          </Reveal>

          {/* Panel detalle */}
          <Reveal delay={100}>
            <Card className="h-full p-6 sm:p-7">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2 text-white/40">
                    <Navigation className="h-3.5 w-3.5 text-emerald-glow" />
                    <span className="font-mono text-[11px] tracking-widest">
                      REGIÓN SELECCIONADA
                    </span>
                  </div>
                  <h3 className="mt-2 font-sans text-2xl font-bold tracking-tight text-white sm:text-3xl">
                    {selected.name}
                  </h3>
                  <p className="mt-0.5 text-sm text-white/40">{selected.country}</p>
                </div>
                <selected.icon className="h-7 w-7 text-emerald-glow/70" />
              </div>

              <p className="mt-4 text-sm leading-relaxed text-white/60">
                {selected.description}
              </p>

              {/* Stats rápidos */}
              <div className="mt-5 grid grid-cols-2 gap-3">
                <StatBox label="Altitud" value={selected.altitude} />
                <StatBox label="Proceso" value={selected.process} />
              </div>

              {/* Notas */}
              <div className="mt-5 border-t border-white/5 pt-4">
                <p className="font-mono text-[10px] tracking-widest text-white/40">
                  NOTAS DE CATA DOMINANTES
                </p>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {selected.notes.map((n) => (
                    <span
                      key={n}
                      className="rounded-lg border border-emerald-glow/25 bg-emerald-glow/[0.08] px-2.5 py-1 text-xs font-medium text-emerald-glow"
                    >
                      {n}
                    </span>
                  ))}
                </div>
              </div>
            </Card>
          </Reveal>
        </div>

        {/* Factores del terroir */}
        <Reveal className="mt-6">
          <Card className="p-6 sm:p-7">
            <div className="flex items-center gap-2 text-white/40">
              <Globe2 className="h-4 w-4 text-emerald-glow" />
              <span className="font-mono text-[11px] tracking-widest">
                FACTORES DEL TERROIR
              </span>
            </div>
            <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {terroirFactors.map((f) => (
                <div
                  key={f.title}
                  className="rounded-xl border border-white/5 bg-white/[0.02] p-4 transition-colors hover:border-white/15"
                >
                  <f.icon className="h-5 w-5 text-emerald-glow" />
                  <h4 className="mt-2.5 text-sm font-semibold text-white">
                    {f.title}
                  </h4>
                  <p className="mt-1.5 text-xs leading-relaxed text-white/50">
                    {f.text}
                  </p>
                </div>
              ))}
            </div>
          </Card>
        </Reveal>
      </div>
    </section>
  );
}

function StatBox({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-white/5 bg-white/[0.02] p-3.5">
      <p className="font-mono text-[10px] tracking-widest text-white/40">
        {label.toUpperCase()}
      </p>
      <p className="mt-1 text-sm font-semibold text-white">{value}</p>
    </div>
  );
}
