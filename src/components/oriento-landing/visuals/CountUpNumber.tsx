import { useRef, useEffect, useCallback } from 'react';

interface CountUpNumberProps {
  end: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
  decimals?: number;
  className?: string;
}

/**
 * Componente de numero com contagem animada.
 * Usa IntersectionObserver para detectar viewport e requestAnimationFrame
 * para animacao suave. Atualiza textContent via ref (sem re-renders).
 */
const CountUpNumber = ({
  end,
  prefix = '',
  suffix = '',
  duration = 1400,
  decimals = 0,
  className = '',
}: CountUpNumberProps) => {
  const spanRef = useRef<HTMLSpanElement>(null);
  const hasAnimated = useRef(false);

  const formatNumber = useCallback(
    (value: number) => {
      return `${prefix}${value.toFixed(decimals)}${suffix}`;
    },
    [prefix, suffix, decimals],
  );

  useEffect(() => {
    const element = spanRef.current;
    if (!element) return;

    // Valor inicial
    element.textContent = formatNumber(0);

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          animateCount(element);
          observer.disconnect();
        }
      },
      { threshold: 0.3 },
    );

    observer.observe(element);

    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [end, duration, decimals, formatNumber]);

  const animateCount = (element: HTMLSpanElement) => {
    const startTime = performance.now();

    const easeOut = (t: number): number => {
      return 1 - Math.pow(1 - t, 3);
    };

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const easedProgress = easeOut(progress);
      const currentValue = easedProgress * end;

      element.textContent = formatNumber(currentValue);

      if (progress < 1) {
        requestAnimationFrame(tick);
      } else {
        // Valor final exato
        element.textContent = formatNumber(end);
        // Flash sutil de opacity ao finalizar
        element.style.transition = 'opacity 0.2s ease';
        element.style.opacity = '0.6';
        requestAnimationFrame(() => {
          element.style.opacity = '1';
        });
      }
    };

    requestAnimationFrame(tick);
  };

  return <span ref={spanRef} className={className} />;
};

export default CountUpNumber;
