import { useEffect, useRef, useState } from 'react';
import AnimatedSection from './AnimatedSection';

interface MetricItem {
  value: string;
  numericValue: number;
  suffix: string;
  prefix: string;
  label: string;
  decimals: number;
}

const metrics: MetricItem[] = [
  { value: '+10M', numericValue: 10, suffix: 'M', prefix: '+', label: 'dados processados', decimals: 0 },
  { value: '98.7%', numericValue: 98.7, suffix: '%', prefix: '', label: 'de precisão na rotulagem', decimals: 1 },
  { value: '3x', numericValue: 3, suffix: 'x', prefix: '', label: 'mais rápido que processos manuais', decimals: 0 },
  { value: '+500', numericValue: 500, suffix: '', prefix: '+', label: 'empresas utilizam a plataforma', decimals: 0 },
];

/** Numero animado com contagem ao entrar no viewport */
const CountUp = ({ item }: { item: MetricItem }) => {
  const [count, setCount] = useState(0);
  const [done, setDone] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !done) {
          setDone(true);
          const duration = 1400;
          const steps = 35;
          const inc = item.numericValue / steps;
          let cur = 0;
          const timer = setInterval(() => {
            cur += inc;
            if (cur >= item.numericValue) {
              setCount(item.numericValue);
              clearInterval(timer);
            } else {
              setCount(Math.floor(cur * 10) / 10);
            }
          }, duration / steps);
        }
      },
      { threshold: 0.3 },
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [done, item.numericValue]);

  const display = item.decimals > 0 ? count.toFixed(item.decimals) : Math.floor(count).toString();

  return (
    <div ref={ref} className="text-center px-4">
      <div className="font-aldrich text-[40px] md:text-[56px] leading-[1] tracking-[-1px] text-[#061b31] mb-2">
        {item.prefix}
        {display}
        {item.suffix}
      </div>
      <div className="text-[14px] md:text-[15px] text-[#586a80]">{item.label}</div>
    </div>
  );
};

const OrientoMetrics = () => {
  return (
    <section className="bg-[#f8fafd] py-20 md:py-28">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-[62px]">
        {/* Titulo centralizado estilo Stripe */}
        <AnimatedSection>
          <div className="text-center mb-16 max-w-[700px] mx-auto">
            <h2 className="font-aldrich text-[28px] md:text-[32px] leading-[1.2] tracking-[-0.64px]">
              <span className="text-[#061b31]">A infraestrutura de dados das maiores empresas, </span>
              <span className="text-[#7d8a9a]">agora acessível.</span>
            </h2>
          </div>
        </AnimatedSection>

        {/* 4 metricas em linha horizontal com divisores */}
        <AnimatedSection delay={0.1}>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-0">
            {metrics.map((item, index) => (
              <div key={item.label} className="relative">
                <CountUp item={item} />
                {/* Divisor vertical entre metricas (desktop) */}
                {index < metrics.length - 1 && (
                  <div className="hidden lg:block absolute right-0 top-1/2 -translate-y-1/2 w-px h-16 bg-gray-200" />
                )}
              </div>
            ))}
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default OrientoMetrics;
