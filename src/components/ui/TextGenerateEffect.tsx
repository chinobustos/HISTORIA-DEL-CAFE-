import { useEffect, useRef, useState } from 'react';

interface TextGenerateEffectProps {
  words: string;
  className?: string;
  durationPerWord?: number;
  as?: 'h1' | 'h2' | 'h3';
}

/**
 * Efecto de aparición palabra por palabra cuando el texto entra al viewport.
 * Cada palabra se difumina de opacity-0 + blur a opacity-100 de forma escalonada.
 */
export function TextGenerateEffect({
  words,
  className = '',
  durationPerWord = 40,
  as = 'h2',
}: TextGenerateEffectProps) {
  const ref = useRef<HTMLHeadingElement>(null);
  const [start, setStart] = useState(false);
  const split = words.split(' ');

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStart(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const Tag = as;

  return (
    <Tag ref={ref} className={className} aria-label={words}>
      {split.map((word, i) => (
        <span
          key={`${word}-${i}`}
          className="inline-block opacity-0"
          style={{
            filter: start ? 'blur(0px)' : 'blur(8px)',
            opacity: start ? 1 : 0,
            transition: `all 0.6s ease-out`,
            transitionDelay: `${i * durationPerWord}ms`,
            marginRight: '0.25em',
          }}
          aria-hidden="true"
        >
          {word}
        </span>
      ))}
    </Tag>
  );
}
