import { ArrowDown, Sparkles } from 'lucide-react';
import { BeanViewer } from './BeanViewer';
import { TextGenerateEffect } from './ui/TextGenerateEffect';

export function Hero() {
  return (
    <section
      id="origen"
      className="relative min-h-screen overflow-hidden pt-24 pb-16 sm:pt-28"
    >
      {/* Fondo: grid suave + gradientes de profundidad */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-grid-soft [background-size:48px_48px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
        <div className="absolute -top-1/3 left-1/2 h-[60vh] w-[60vh] -translate-x-1/2 rounded-full bg-emerald-glow/10 blur-[120px]" />
        <div className="absolute bottom-0 right-0 h-[40vh] w-[40vh] rounded-full bg-cyan-tech/5 blur-[120px]" />
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-ink-950 to-transparent" />
      </div>

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-8">
        {/* Columna de texto */}
        <div className="text-center lg:text-left">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 backdrop-blur-md">
            <Sparkles className="h-3.5 w-3.5 text-emerald-glow" />
            <span className="font-mono text-[11px] tracking-[0.15em] text-white/60">
              ATLAS INTERACTIVO · v1.0
            </span>
          </div>

          <h1 className="sr-only">El Origen en cada Grano</h1>
          <TextGenerateEffect
            words="El Origen"
            as="h1"
            className="mt-6 font-sans text-[2.75rem] font-extrabold leading-[1.05] tracking-tight text-balance sm:text-6xl lg:text-7xl text-white block"
          />
          <TextGenerateEffect
            words="en cada"
            as="h1"
            durationPerWord={70}
            className="mt-1 font-sans text-[2.75rem] font-extrabold leading-[1.05] tracking-tight text-balance sm:text-6xl lg:text-7xl text-white/40 block"
          />
          <TextGenerateEffect
            words="Grano."
            as="h1"
            durationPerWord={70}
            className="mt-1 font-sans text-[2.75rem] font-extrabold leading-[1.05] tracking-tight text-balance sm:text-6xl lg:text-7xl gradient-text block"
          />

          <p className="mx-auto mt-6 max-w-md text-base leading-relaxed text-white/55 sm:text-lg lg:mx-0">
            Un recorrido inmersivo por la historia, los granos y la geografía
            del café de especialidad. De la leyenda de Kaldi a la taza de la
            tercera ola.
          </p>

          <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center lg:justify-start">
            <a
              href="#historia"
              className="group inline-flex items-center gap-2 rounded-full bg-emerald-glow px-5 py-3 text-sm font-semibold text-ink-950 transition-all hover:shadow-[0_0_30px_-4px_rgba(52,245,197,0.6)]"
            >
              Comenzar el recorrido
              <ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
            </a>
            <a
              href="#granos"
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-5 py-3 text-sm font-medium text-white/80 transition-colors hover:border-white/20 hover:text-white"
            >
              Comparar granos
            </a>
          </div>

          {/* Indicadores rápidos */}
          <div className="mt-10 grid grid-cols-3 gap-4 border-t border-white/5 pt-6">
            <Stat value="120+" label="Años de historia" />
            <Stat value="2" label="Especies clave" />
            <Stat value="70+" label="Países productores" />
          </div>
        </div>

        {/* Columna visual */}
        <div className="relative">
          <BeanViewer />
        </div>
      </div>

      {/* Indicador de scroll */}
      <div className="pointer-events-none absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-1 lg:flex">
        <span className="font-mono text-[10px] tracking-widest text-white/30">
          SCROLL
        </span>
        <span className="h-8 w-px bg-gradient-to-b from-white/30 to-transparent" />
      </div>
    </section>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="text-center lg:text-left">
      <p className="font-sans text-2xl font-bold text-white">{value}</p>
      <p className="mt-0.5 text-xs text-white/40">{label}</p>
    </div>
  );
}
