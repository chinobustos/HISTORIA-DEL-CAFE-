import type { ReactNode } from 'react';
import { TextGenerateEffect } from './ui/TextGenerateEffect';

interface SectionLabelProps {
  index: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
}

/**
 * Etiqueta superior de sección: índice, kicker y descripción.
 */
export function SectionLabel({
  index,
  title,
  description,
  align = 'left',
}: SectionLabelProps) {
  return (
    <div className={align === 'center' ? 'text-center' : 'text-left'}>
      <div
        className={`inline-flex items-center gap-3 ${
          align === 'center' ? 'justify-center' : ''
        }`}
      >
        <span className="font-mono text-xs tracking-[0.2em] text-emerald-glow/80">
          {index}
        </span>
        <span className="h-px w-8 bg-gradient-to-r from-emerald-glow/60 to-transparent" />
        <span className="font-mono text-xs tracking-[0.2em] text-white/40">
          SECCIÓN
        </span>
      </div>
      <h2 className="mt-4 font-sans text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl sr-only">
        {title}
      </h2>
      <TextGenerateEffect
        words={title}
        as="h2"
        className="mt-4 font-sans text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl"
      />
      {description && (
        <p
          className={`mt-4 max-w-2xl text-base leading-relaxed text-white/55 sm:text-lg ${
            align === 'center' ? 'mx-auto' : ''
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}

interface CardProps {
  children: ReactNode;
  className?: string;
}

export function Card({ children, className = '' }: CardProps) {
  return (
    <div
      className={`glass rounded-2xl transition-all duration-300 hover:border-white/20 hover:bg-white/[0.05] ${className}`}
    >
      {children}
    </div>
  );
}
