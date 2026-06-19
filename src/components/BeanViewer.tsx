import { useEffect, useRef, useState } from 'react';
import { beanMetrics } from '../data/coffee';
import { Activity, Atom } from 'lucide-react';

/**
 * Visor tipo "análisis molecular" del grano de café al estilo SaaS.
 * Grano SVG orbitado por anillos de datos y línea de escaneo animada.
 */
export function BeanViewer() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [pulse, setPulse] = useState(0);

  // Efecto de pulso continuo para los datos
  useEffect(() => {
    const id = setInterval(() => {
      setPulse((p) => (p + 1) % beanMetrics.length);
    }, 2200);
    return () => clearInterval(id);
  }, []);

  const handleMove = (e: React.MouseEvent) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = (e.clientX - cx) / rect.width;
    const dy = (e.clientY - cy) / rect.height;
    setTilt({ x: dy * -10, y: dx * 10 });
  };

  const handleLeave = () => setTilt({ x: 0, y: 0 });

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className="group relative aspect-square w-full max-w-md mx-auto"
      style={{ perspective: '1000px' }}
    >
      {/* Glow base */}
      <div className="absolute inset-0 rounded-full bg-emerald-glow/10 blur-3xl animate-pulseGlow" />

      {/* Anillos orbitales */}
      <div
        className="absolute inset-4 transition-transform duration-300 ease-out"
        style={{ transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)` }}
      >
        <div className="absolute inset-0 rounded-full border border-white/10 animate-spinSlow" />
        <div className="absolute inset-6 rounded-full border border-emerald-glow/20" />
        <div className="absolute inset-10 rounded-full border border-white/5" />

        {/* Pequeños nudos de órbita */}
        <div className="absolute inset-0 animate-spinSlow">
          <span className="absolute left-1/2 top-0 h-2 w-2 -translate-x-1/2 rounded-full bg-emerald-glow shadow-[0_0_12px_rgba(52,245,197,0.9)]" />
          <span className="absolute bottom-0 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-cyan-tech shadow-[0_0_10px_rgba(34,211,238,0.9)]" />
          <span className="absolute left-0 top-1/2 h-1.5 w-1.5 -translate-y-1/2 rounded-full bg-white/40" />
        </div>

        {/* El grano */}
        <div className="absolute inset-0 grid place-items-center">
          <svg
            viewBox="0 0 100 100"
            className="h-32 w-32 drop-shadow-[0_0_25px_rgba(52,245,197,0.45)]"
          >
            <defs>
              <radialGradient id="granoGrad" cx="35%" cy="30%" r="75%">
                <stop offset="0%" stopColor="#3D2A1E" />
                <stop offset="55%" stopColor="#1F140D" />
                <stop offset="100%" stopColor="#0B0B0B" />
              </radialGradient>
              <linearGradient id="surcoGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#34F5C5" stopOpacity="0.0" />
                <stop offset="50%" stopColor="#34F5C5" stopOpacity="0.9" />
                <stop offset="100%" stopColor="#34F5C5" stopOpacity="0.0" />
              </linearGradient>
            </defs>
            <ellipse
              cx="50"
              cy="50"
              rx="22"
              ry="34"
              fill="url(#granoGrad)"
              stroke="rgba(255,255,255,0.12)"
              strokeWidth="0.5"
            />
            {/* Surco característico */}
            <path
              d="M50 16 C 42 30, 42 70, 50 84"
              fill="none"
              stroke="url(#surcoGrad)"
              strokeWidth="1.4"
              strokeLinecap="round"
            />
            {/* Brillo superior */}
            <ellipse cx="42" cy="34" rx="6" ry="9" fill="rgba(255,255,255,0.08)" />
          </svg>
        </div>

        {/* Línea de escaneo */}
        <div className="absolute inset-10 overflow-hidden rounded-full">
          <div className="absolute inset-x-0 h-px bg-gradient-to-r from-transparent via-emerald-glow to-transparent animate-scan" />
        </div>
      </div>

      {/* Panel de métricas flotantes */}
      <div className="absolute -left-2 top-1/4 hidden sm:flex flex-col gap-2">
        {beanMetrics.slice(0, 2).map((m, i) => (
          <MetricChip key={m.label} {...m} active={pulse % 4 === i} />
        ))}
      </div>
      <div className="absolute -right-2 bottom-1/4 hidden sm:flex flex-col gap-2">
        {beanMetrics.slice(2, 4).map((m, i) => (
          <MetricChip key={m.label} {...m} active={pulse % 4 === i + 2} />
        ))}
      </div>

      {/* Tag esquina */}
      <div className="absolute -bottom-2 left-1/2 -translate-x-1/2">
        <div className="glass-strong flex items-center gap-2 rounded-full px-3 py-1.5">
          <Atom className="h-3.5 w-3.5 text-emerald-glow" />
          <span className="font-mono text-[10px] tracking-widest text-white/60">
            ANÁLISIS · C. ARABICA
          </span>
          <Activity className="h-3.5 w-3.5 text-emerald-glow animate-pulse" />
        </div>
      </div>
    </div>
  );
}

function MetricChip({
  label,
  value,
  sub,
  active,
}: {
  label: string;
  value: string;
  sub: string;
  active: boolean;
}) {
  return (
    <div
      className={`glass rounded-xl px-3 py-2 transition-all duration-300 ${
        active ? 'border-emerald-glow/50 glow-emerald' : 'opacity-70'
      }`}
    >
      <p className="font-mono text-[9px] uppercase tracking-widest text-white/40">
        {label}
      </p>
      <p className="mt-0.5 text-sm font-semibold text-white">{value}</p>
      <p className="text-[9px] text-white/35">{sub}</p>
    </div>
  );
}
