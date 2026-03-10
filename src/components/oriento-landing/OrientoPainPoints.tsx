import { useCallback, useEffect, useState } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import AnimatedSection from './AnimatedSection';
import { useT } from '@/i18n/context';

/* ============================================================
   Componente principal - Carrossel estilo Apple
   ============================================================ */

const OrientoPainPoints = () => {
  const { t } = useT('painpoints');

  const points = [
    { image: '/cards/dados-unificados.jpg', tagKey: 'card_1_tag', titleKey: 'card_1_title' },
    { image: '/cards/ia-conversacional.jpg', tagKey: 'card_2_tag', titleKey: 'card_2_title' },
    { image: '/cards/decisoes-inteligentes.jpg', tagKey: 'card_3_tag', titleKey: 'card_3_title' },
    {
      image: '/cards/custos-invisiveis.jpg',
      tagKey: 'card_4_tag',
      titleKey: 'card_4_title',
      objectPosition: 'center 75%',
    },
    { image: '/cards/resultados-reais.jpg', tagKey: 'card_5_tag', titleKey: 'card_5_title' },
  ];

  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: 'start',
    containScroll: 'trimSnaps',
    slidesToScroll: 1,
    dragFree: true,
  });

  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(true);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setCanScrollPrev(emblaApi.canScrollPrev());
    setCanScrollNext(emblaApi.canScrollNext());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on('select', onSelect);
    emblaApi.on('reInit', onSelect);
    return () => {
      emblaApi.off('select', onSelect);
      emblaApi.off('reInit', onSelect);
    };
  }, [emblaApi, onSelect]);

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  return (
    <section className="bg-[#0a0a0a] pt-16 pb-6 md:pt-20 md:pb-8">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-[62px]">
        {/* Header com titulo e setas */}
        <AnimatedSection>
          <div className="flex items-end justify-between mb-10">
            <h2
              className="font-aldrich leading-[1.2] tracking-[-0.64px] max-w-[640px]"
              style={{ fontSize: 'clamp(26px, 4vw, 32px)', fontWeight: 300 }}
            >
              <span className="text-white">{t('header_white')} </span>
              <span className="text-white/50">{t('header_gray')}</span>
            </h2>

            {/* Setas de navegacao */}
            <div className="hidden sm:flex items-center gap-2 ml-8 shrink-0">
              <button
                onClick={scrollPrev}
                disabled={!canScrollPrev}
                className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center transition-all duration-200 hover:border-white/40 hover:bg-white/5 disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:border-white/20 disabled:hover:bg-transparent"
                aria-label={t('aria_prev')}
              >
                <ChevronLeft className="w-5 h-5 text-white" />
              </button>
              <button
                onClick={scrollNext}
                disabled={!canScrollNext}
                className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center transition-all duration-200 hover:border-white/40 hover:bg-white/5 disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:border-white/20 disabled:hover:bg-transparent"
                aria-label={t('aria_next')}
              >
                <ChevronRight className="w-5 h-5 text-white" />
              </button>
            </div>
          </div>
        </AnimatedSection>

        {/* Carrossel */}
        <AnimatedSection delay={0.15}>
          <div className="overflow-x-clip overflow-y-visible" ref={emblaRef}>
            <div className="flex gap-5 py-2">
              {points.map((p) => (
                <div key={p.tagKey} className="min-w-0 shrink-0 basis-[85%] sm:basis-[46%] lg:basis-[31%]">
                  <div className="group relative rounded-2xl overflow-hidden cursor-pointer transition-transform duration-500 hover:-translate-y-1 aspect-[2/3]">
                    {/* Imagem fullbleed */}
                    <img
                      src={p.image}
                      alt={t(p.tagKey)}
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      style={p.objectPosition ? { objectPosition: p.objectPosition } : undefined}
                      loading="lazy"
                      draggable={false}
                    />

                    {/* Texto no topo sobre a imagem */}
                    <div className="relative z-10 p-5 md:p-6 pt-6 md:pt-7">
                      <span className="text-[11px] font-medium text-white/70 tracking-wider uppercase">
                        {t(p.tagKey)}
                      </span>
                      <h3
                        className="font-aldrich text-white leading-[1.25] mt-2"
                        style={{ fontSize: '20px', fontWeight: 400 }}
                      >
                        {t(p.titleKey)}
                      </h3>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default OrientoPainPoints;
