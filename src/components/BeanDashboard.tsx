import { useState } from 'react';
import {
  Mountain,
  Zap,
  Gauge,
  Droplets,
  Coffee,
  ArrowRightLeft,
} from 'lucide-react';
import { beans, type BeanProfile } from '../data/coffee';
import { SectionLabel } from './ui';
import { Reveal } from './Reveal';
import { TextGenerateEffect } from './ui/TextGenerateEffect';

const METRICS: {
  key: keyof Pick<
    BeanProfile,
    'altitudeScore' | 'acidityScore' | 'bodyScore' | 'caffeinePct'
  >;
  label: string;
  suffix: string;
  icon: typeof Mountain;
}[] = [
  { key: 'altitudeScore', label: 'Altitud', suffix: '/100', icon: Mountain },
  { key: 'acidityScore', label: 'Acidez', suffix: '/100', icon: Droplets },
  { key: 'bodyScore', label: 'Cuerpo', suffix: '/100', icon: Coffee },
  { key: 'caffeinePct', label: 'Cafeína', suffix: '%', icon: Zap },
];

export function BeanDashboard() {
  const [selected, setSelected] = useState<'arabica' | 'robusta'>('arabica');
  const active = beans.find((b) => b.id === selected)!;
  const other = beans.find((b) => b.id !== selected)!;

  return (
    <section id="granos" className="relative py-24 sm:py-32">
      {/* Fondo decorativo */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/4 top-1/3 h-64 w-64 rounded-full bg-emerald-glow/5 blur-3xl" />
        <div className="absolute right-1/4 bottom-1/3 h-64 w-64 rounded-full bg-cyan-tech/5 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <SectionLabel
          index="02"
          title="Dashboard del grano"
          description="Dos especies dominan el café mundial. Compara perfiles de sabor, altitud y cafeína para entender por qué un Arábica de alta montaña sabe distinto a un Robusta de tierras bajas."
        />

        {/* Selector */}
        <Reveal className="mt-12">
          <div className="flex items-center justify-center">
            <div className="glass inline-flex rounded-full p-1">
              {beans.map((b) => (
                <button
                  key={b.id}
                  onClick={() => setSelected(b.id)}
                  className={`relative rounded-full px-5 py-2 text-sm font-semibold transition-colors sm:px-7 ${
                    selected === b.id
                      ? 'text-ink-950'
                      : 'text-white/50 hover:text-white'
                  }`}
                >
                  {selected === b.id && (
                    <span
                      className="absolute inset-0 rounded-full transition-all"
                      style={{ backgroundColor: b.accent }}
                    />
                  )}
                  <span className="relative flex items-center gap-2">
                    <b.icon className="h-4 w-4" />
                    {b.name}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Dashboards comparativos */}
        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {/* Dashboard activo */}
          <Reveal>
            <ActivePanel bean={active} />
          </Reveal>
          {/* Panel secundario comprimido */}
          <Reveal delay={120}>
            <CompactPanel bean={other} onSelect={() => setSelected(other.id)} />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function ActivePanel({ bean }: { bean: BeanProfile }) {
  return (
    <div className="glass-strong relative overflow-hidden rounded-3xl p-6 sm:p-8">
      {/* Glow accent */}
      <div
        className="absolute -top-20 -right-20 h-48 w-48 rounded-full blur-3xl"
        style={{ backgroundColor: bean.accent, opacity: 0.12 }}
      />

      {/* Header */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <bean.icon
              className="h-5 w-5"
              style={{ color: bean.accent }}
            />
            <span className="font-mono text-[11px] tracking-widest text-white/40">
              PANEL ACTIVO
            </span>
          </div>
          <h3 className="sr-only">{bean.name}</h3>
          <TextGenerateEffect
            key={bean.id}
            words={bean.name}
            as="h3"
            durationPerWord={60}
            className="mt-2 font-sans text-3xl font-bold tracking-tight text-white sm:text-4xl"
          />
          <p className="font-mono text-sm italic text-white/40">
            {bean.scientific}
          </p>
        </div>
        <div className="text-right">
          <p className="font-mono text-3xl font-bold" style={{ color: bean.accent }}>
            {bean.growthPct}%
          </p>
          <p className="text-[10px] tracking-widest text-white/40">
            PRODUCCIÓN GLOBAL
          </p>
        </div>
      </div>

      {/* Descripción */}
      <p className="mt-5 text-sm leading-relaxed text-white/60">
        {bean.description}
      </p>

      {/* Grid de métricas */}
      <div className="mt-6 grid grid-cols-2 gap-3">
        <MetricBar
          icon={Mountain}
          label="Altitud"
          value={bean.altitude}
        />
        <MetricBar
          icon={Zap}
          label="Cafeína"
          value={bean.caffeine}
        />
        <MetricBar
          icon={Droplets}
          label="Acidez"
          value={bean.acidity}
        />
        <MetricBar
          icon={Coffee}
          label="Cuerpo"
          value={bean.body}
        />
      </div>

      {/* Barras comparativas animadas */}
      <div className="mt-6 space-y-3 border-t border-white/5 pt-5">
        <p className="font-mono text-[10px] tracking-widest text-white/40">
          PERFIL COMPARATIVO
        </p>
        {METRICS.map((m, i) => (
          <BarRow
            key={m.key}
            label={m.label}
            icon={m.icon}
            value={bean[m.key]}
            suffix={m.suffix}
            accent={bean.accent}
            delay={i * 80}
          />
        ))}
      </div>

      {/* Notas de cata */}
      <div className="mt-6 border-t border-white/5 pt-5">
        <p className="font-mono text-[10px] tracking-widest text-white/40">
          NOTAS DE CATA
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          {bean.flavorNotes.map((note) => (
            <span
              key={note}
              className="rounded-lg border px-3 py-1.5 text-xs font-medium"
              style={{
                borderColor: `${bean.accent}33`,
                backgroundColor: `${bean.accent}0D`,
                color: bean.accent,
              }}
            >
              {note}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

function CompactPanel({
  bean,
  onSelect,
}: {
  bean: BeanProfile;
  onSelect: () => void;
}) {
  return (
    <button
      onClick={onSelect}
      className="glass group h-full w-full rounded-3xl p-6 text-left transition-all hover:border-white/20 sm:p-8"
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <bean.icon className="h-5 w-5 text-white/40" />
          <span className="font-mono text-[11px] tracking-widest text-white/30">
            COMPARAR
          </span>
        </div>
        <ArrowRightLeft className="h-4 w-4 text-white/30 transition-colors group-hover:text-emerald-glow" />
      </div>

      <h3 className="mt-3 font-sans text-2xl font-bold text-white/80 sm:text-3xl">
        {bean.name}
      </h3>
      <p className="font-mono text-xs italic text-white/30">
        {bean.scientific}
      </p>

      <p className="mt-4 text-sm leading-relaxed text-white/40">
        {bean.description}
      </p>

      {/* Resumen rápido */}
      <div className="mt-5 space-y-2.5">
        <MiniStat icon={Mountain} label="Altitud" value={bean.altitude} />
        <MiniStat icon={Zap} label="Cafeína" value={bean.caffeine} />
        <MiniStat icon={Gauge} label="Cuerpo" value={bean.body} />
      </div>

      <div className="mt-5 flex flex-wrap gap-1.5">
        {bean.flavorNotes.slice(0, 3).map((n) => (
          <span
            key={n}
            className="rounded-md border border-white/10 bg-white/[0.02] px-2.5 py-1 text-[11px] text-white/40"
          >
            {n}
          </span>
        ))}
        <span className="rounded-md border border-white/10 px-2.5 py-1 text-[11px] text-white/30">
          +{bean.flavorNotes.length - 3}
        </span>
      </div>

      <div className="mt-6 flex items-center gap-2 font-mono text-xs text-emerald-glow opacity-0 transition-opacity group-hover:opacity-100">
        Activar panel
        <ArrowRightLeft className="h-3.5 w-3.5" />
      </div>
    </button>
  );
}

function MetricBar({
  icon: Icon,
  label,
  value,
}: {
  icon: typeof Mountain;
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-xl border border-white/5 bg-white/[0.02] p-3.5">
      <div className="flex items-center gap-1.5 text-white/40">
        <Icon className="h-3.5 w-3.5" />
        <span className="font-mono text-[10px] tracking-widest">{label}</span>
      </div>
      <p className="mt-1.5 text-sm font-semibold text-white">{value}</p>
    </div>
  );
}

function MiniStat({
  icon: Icon,
  label,
  value,
}: {
  icon: typeof Mountain;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center justify-between border-b border-white/5 pb-2 last:border-0">
      <div className="flex items-center gap-2 text-white/40">
        <Icon className="h-3.5 w-3.5" />
        <span className="text-xs">{label}</span>
      </div>
      <span className="text-xs font-medium text-white/70">{value}</span>
    </div>
  );
}

function BarRow({
  label,
  icon: Icon,
  value,
  suffix,
  accent,
  delay,
}: {
  label: string;
  icon: typeof Mountain;
  value: number;
  suffix: string;
  accent: string;
  delay: number;
}) {
  return (
    <div className="flex items-center gap-3">
      <div className="flex w-24 shrink-0 items-center gap-1.5 text-white/50">
        <Icon className="h-3.5 w-3.5" />
        <span className="text-xs">{label}</span>
      </div>
      <div className="h-2 flex-1 overflow-hidden rounded-full bg-white/5">
        <div
          className="h-full rounded-full transition-all duration-700 ease-out"
          style={{
            width: `${value}%`,
            backgroundColor: accent,
            transitionDelay: `${delay}ms`,
            boxShadow: `0 0 12px -2px ${accent}`,
          }}
        />
      </div>
      <span
        className="w-12 text-right font-mono text-xs font-semibold"
        style={{ color: accent }}
      >
        {value}
        {suffix}
      </span>
    </div>
  );
}
