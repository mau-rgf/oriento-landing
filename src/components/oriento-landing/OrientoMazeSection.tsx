import { useState, useEffect } from 'react';
import { ChevronRight } from 'lucide-react';
import AnimatedSection from './AnimatedSection';
import MazeAI from './visuals/MazeAI';
import { useT } from '@/i18n/context';

function useIsMobile(breakpoint = 768) {
  const [mobile, setMobile] = useState(() => (typeof window !== 'undefined' ? window.innerWidth < breakpoint : false));
  useEffect(() => {
    const mq = window.matchMedia(`(max-width: ${breakpoint - 1}px)`);
    const handler = (e: MediaQueryListEvent) => setMobile(e.matches);
    setMobile(mq.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, [breakpoint]);
  return mobile;
}

/* ============================================================
   Secao do Labirinto - fundo #0a0a0a, paleta preto/branco/roxo
   ============================================================ */

const OrientoMazeSection = () => {
  const { t } = useT('maze');
  const isMobile = useIsMobile();
  return (
    <section className="bg-[#0a0a0a] pt-16 pb-28 md:pt-24 md:pb-24 overflow-hidden">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-[62px]">
        {/* Header */}
        <AnimatedSection>
          <div className="mb-10 max-w-[640px] mx-auto text-center">
            <h2
              className="font-aldrich leading-[1.2] tracking-[-0.64px] mb-4"
              style={{ fontSize: 'clamp(26px, 4vw, 32px)', fontWeight: 300 }}
            >
              <span className="text-white">{t('header_white')} </span>
              <span className="text-white/50">{t('header_gray')}</span>
            </h2>
            <p className="text-[14px] text-white/30 max-w-md mx-auto">{t('description')}</p>
          </div>
        </AnimatedSection>

        {/* Canvas do labirinto */}
        <AnimatedSection delay={0.15}>
          <div className="w-full max-w-[900px] mx-auto overflow-hidden aspect-[1/2.3] md:aspect-[16/9]">
            <MazeAI className="w-full h-full" portrait={isMobile} />
          </div>
        </AnimatedSection>

        {/* CTA intermediario */}
        <AnimatedSection delay={0.25}>
          <div className="mt-10 flex items-center justify-center gap-6">
            <a
              href="#pricing"
              className="group inline-flex items-center gap-2 text-[14px] text-white/50 hover:text-white transition-colors"
            >
              {t('cta_comecar_agora')}
              <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
            </a>
            <span className="text-white/10 text-[13px]">|</span>
            <span className="text-[13px] text-white/20">{t('footnote')}</span>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default OrientoMazeSection;
