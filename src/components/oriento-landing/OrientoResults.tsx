import { motion } from 'framer-motion';
import AnimatedSection from './AnimatedSection';
import CountUpNumber from './visuals/CountUpNumber';
import { useT } from '@/i18n/context';

/** Grid de fundo animado com pontos pulsantes */
const AnimatedGridBackground = () => {
  // Pontos que pulsam (indices selecionados para efeito sutil)
  const pulsingDots = [2, 7, 11, 16, 22, 27, 33, 38];

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="results-grid" width="60" height="60" patternUnits="userSpaceOnUse">
            <path d="M 60 0 L 0 0 0 60" fill="none" stroke="#f0edff" strokeWidth="0.5" />
          </pattern>
          <style>{`
            @keyframes dotPulse {
              0%, 100% { opacity: 0.15; }
              50% { opacity: 0.5; }
            }
          `}</style>
        </defs>
        <rect width="100%" height="100%" fill="url(#results-grid)" />
        {/* Pontos nos vertices do grid */}
        {Array.from({ length: 42 }, (_, i) => {
          const col = i % 7;
          const row = Math.floor(i / 7);
          const isPulsing = pulsingDots.includes(i);
          return (
            <circle
              key={i}
              cx={col * 60}
              cy={row * 60}
              r="1.5"
              fill="#8B5CF6"
              opacity={isPulsing ? undefined : 0.15}
              style={
                isPulsing
                  ? {
                      animation: `dotPulse ${2 + (i % 3) * 0.5}s ease-in-out infinite`,
                      animationDelay: `${(i % 5) * 0.4}s`,
                    }
                  : undefined
              }
            />
          );
        })}
      </svg>
    </div>
  );
};

/** SVG circular progress ring animado */
const CircularProgress = () => {
  const radius = 45;
  const circumference = 2 * Math.PI * radius;

  return (
    <svg viewBox="0 0 100 100" className="w-20 h-20">
      <circle cx="50" cy="50" r={radius} fill="none" stroke="#f0edff" strokeWidth="4" />
      <motion.circle
        cx="50"
        cy="50"
        r={radius}
        fill="none"
        stroke="#8B5CF6"
        strokeWidth="4"
        strokeDasharray={circumference}
        initial={{ strokeDashoffset: circumference }}
        whileInView={{ strokeDashoffset: 0 }}
        transition={{ duration: 1.5, ease: 'easeOut' }}
        viewport={{ once: true }}
        strokeLinecap="round"
        transform="rotate(-90 50 50)"
      />
    </svg>
  );
};

const OrientoResults = () => {
  const { t } = useT('results');
  return (
    <section id="resultados" className="relative bg-white py-20 md:py-28 overflow-hidden">
      <AnimatedGridBackground />

      <div className="relative max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-[62px]">
        {/* Header */}
        <AnimatedSection>
          <div className="max-w-[640px] mb-14">
            <h2
              className="font-aldrich leading-[1.2] tracking-[-0.64px]"
              style={{ fontSize: 'clamp(26px, 4vw, 32px)', fontWeight: 300 }}
            >
              <span className="text-[#061b31]">{t('header_dark')} </span>
              <span className="text-[#7d8a9a]">{t('header_gray')}</span>
            </h2>
          </div>
        </AnimatedSection>

        {/* Grid de blocos */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-0">
          {/* Bloco 1: 15-30% */}
          <AnimatedSection delay={0.05}>
            <div className="flex">
              <div className="flex-1 px-0 md:px-8 md:first:pl-0">
                <div className="font-aldrich text-[48px] md:text-[64px] text-[#8B5CF6] leading-none mb-4">
                  <CountUpNumber
                    end={15}
                    className="font-aldrich text-[48px] md:text-[64px] text-[#8B5CF6] leading-none"
                  />
                  <span>-</span>
                  <CountUpNumber
                    end={30}
                    suffix="%"
                    className="font-aldrich text-[48px] md:text-[64px] text-[#8B5CF6] leading-none"
                  />
                </div>
                <p className="text-[15px] text-[#586a80] leading-[1.7]">{t('block_1_text')}</p>
              </div>
              <div className="hidden md:flex items-center">
                <div className="h-20 w-px bg-gray-200" />
              </div>
            </div>
          </AnimatedSection>

          {/* Bloco 2: 2-3x */}
          <AnimatedSection delay={0.15}>
            <div className="flex">
              <div className="flex-1 px-0 md:px-8">
                <div className="font-aldrich text-[48px] md:text-[64px] text-[#8B5CF6] leading-none mb-4">
                  <CountUpNumber
                    end={2}
                    className="font-aldrich text-[48px] md:text-[64px] text-[#8B5CF6] leading-none"
                  />
                  <span>-</span>
                  <CountUpNumber
                    end={3}
                    suffix="x"
                    className="font-aldrich text-[48px] md:text-[64px] text-[#8B5CF6] leading-none"
                  />
                </div>
                <p className="text-[15px] text-[#586a80] leading-[1.7]">{t('block_2_text')}</p>
              </div>
              <div className="hidden md:flex items-center">
                <div className="h-20 w-px bg-gray-200" />
              </div>
            </div>
          </AnimatedSection>

          {/* Bloco 3: 100% */}
          <AnimatedSection delay={0.25}>
            <div className="flex-1 px-0 md:px-8 md:last:pr-0">
              <div className="flex items-center gap-4 mb-4">
                <CircularProgress />
                <CountUpNumber
                  end={100}
                  suffix="%"
                  className="font-aldrich text-[48px] md:text-[64px] text-[#8B5CF6] leading-none"
                />
              </div>
              <p className="text-[15px] text-[#586a80] leading-[1.7]">{t('block_3_text')}</p>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
};

export default OrientoResults;
