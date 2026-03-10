import AnimatedSection from './AnimatedSection';
import { useT } from '@/i18n/context';

const stepImages = [
  { image: '/cards/step-coleta.jpg', imagePosition: 'center' },
  { image: '/cards/step-armazenamento.jpg', imagePosition: 'center' },
  { image: '/cards/step-organizacao.jpg', imagePosition: 'center 30%' },
  { image: '/cards/step-rotulagem.jpg', imagePosition: 'center' },
  { image: '/cards/step-analise.jpg', imagePosition: 'center' },
  { image: '/cards/step-apresentacao.jpg', imagePosition: 'center 65%' },
];

const OrientoProductShowcase = () => {
  const { t } = useT('showcase');

  const steps = stepImages.map((s, i) => ({
    ...s,
    num: t(`step${i}_num`),
    title: t(`step${i}_title`),
    phrase: t(`step${i}_phrase`),
    detail: t(`step${i}_detail`),
  }));

  return (
    <section id="como-funciona" className="bg-white py-20 md:py-28">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-[62px]">
        {/* Header */}
        <AnimatedSection>
          <div className="max-w-[640px] mb-14 md:mb-20">
            <h2
              className="font-aldrich leading-[1.2] tracking-[-0.64px]"
              style={{ fontSize: 'clamp(26px, 4vw, 32px)', fontWeight: 300 }}
            >
              <span className="text-[#061b31]">{t('header_primary')} </span>
              <span className="text-[#7d8a9a]">{t('header_secondary')}</span>
            </h2>
          </div>
        </AnimatedSection>

        {/* Steps - imagem fullwidth com texto overlay */}
        <div className="flex flex-col gap-6 md:gap-8">
          {steps.map((step, i) => {
            const isEven = i % 2 === 0;
            return (
              <AnimatedSection key={step.num} delay={i * 0.08}>
                <div className="group relative w-full h-[240px] sm:h-[200px] md:h-[280px] rounded-2xl overflow-hidden cursor-pointer transition-transform duration-500 hover:-translate-y-1">
                  {/* Imagem de fundo */}
                  {step.image ? (
                    <img
                      src={step.image}
                      alt={step.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      style={{ objectPosition: step.imagePosition }}
                      loading="lazy"
                    />
                  ) : (
                    <div className="w-full h-full bg-black/5" />
                  )}

                  {/* Gradiente para legibilidade do texto */}
                  <div
                    className={`absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent ${
                      isEven ? '' : 'sm:bg-gradient-to-l sm:from-black/80 sm:via-black/40 sm:to-transparent'
                    }`}
                  />

                  {/* Texto overlay */}
                  <div
                    className={`absolute inset-0 flex flex-col justify-center px-6 sm:px-8 md:px-14 items-start ${
                      isEven ? '' : 'sm:items-end sm:text-right'
                    }`}
                  >
                    <div className="max-w-[400px]">
                      <span className="text-[13px] font-aldrich text-[#8B5CF6] tracking-wider">{step.num}</span>
                      <h3 className="font-aldrich text-white text-[22px] md:text-[28px] leading-[1.3] mt-2 mb-2">
                        {step.title}
                      </h3>
                      <p className="text-[14px] md:text-[16px] text-white/70 leading-[1.6] mb-3">{step.phrase}</p>
                      <span className="text-[12px] text-white/60 font-mono">{step.detail}</span>
                    </div>
                  </div>
                </div>
              </AnimatedSection>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default OrientoProductShowcase;
