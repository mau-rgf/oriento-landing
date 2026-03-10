import { useState } from 'react';
import AnimatedSection from './AnimatedSection';
import CountUpNumber from './visuals/CountUpNumber';
import { useT } from '@/i18n/context';

const OrientoSocialProof = () => {
  const { t } = useT('socialproof');
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const metrics = [
    {
      end: 0,
      suffix: '',
      decimals: 0,
      staticText: t('metric_1_static_text'),
      labelKey: 'metric_1_label',
      detailKey: 'metric_1_detail',
    },
    { end: 3, suffix: t('metric_2_suffix'), decimals: 0, labelKey: 'metric_2_label', detailKey: 'metric_2_detail' },
    {
      end: 0,
      suffix: '',
      decimals: 0,
      staticText: t('metric_3_static_text'),
      labelKey: 'metric_3_label',
      detailKey: 'metric_3_detail',
    },
    { end: 1, suffix: '', decimals: 0, labelKey: 'metric_4_label', detailKey: 'metric_4_detail' },
  ];

  return (
    <section className="bg-[#0a0a0a] border-t border-b border-white/5 py-12 md:py-20">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-[62px]">
        <AnimatedSection>
          {/* Grid de metricas */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-0">
            {metrics.map((metric, index) => (
              <button
                key={metric.label}
                type="button"
                onClick={() => setActiveIndex(activeIndex === index ? null : index)}
                aria-label={`${metric.staticText || metric.end}${metric.suffix} - ${t(metric.labelKey)}`}
                aria-pressed={activeIndex === index}
                className={`
                  flex flex-col items-center text-center cursor-pointer
                  transition-all duration-300 py-4 md:py-2 rounded-lg
                  ${index < metrics.length - 1 ? 'md:border-r md:border-white/10' : ''}
                  ${activeIndex === index ? 'scale-[1.02] bg-white/5' : 'hover:bg-white/[0.03]'}
                `}
              >
                <div
                  className={`
                  relative text-white
                `}
                >
                  {metric.staticText ? (
                    <span
                      className={`font-aldrich leading-none mb-2 block ${metric.staticText === '∞' ? 'text-[clamp(44px,6vw,60px)]' : 'text-[clamp(28px,4vw,40px)]'}`}
                    >
                      {metric.staticText}
                    </span>
                  ) : (
                    <CountUpNumber
                      end={metric.end}
                      suffix={metric.suffix}
                      decimals={metric.decimals}
                      className="font-aldrich text-[clamp(28px,4vw,40px)] leading-none mb-2 block"
                    />
                  )}
                  {/* Indicador ativo */}
                  <div
                    className={`
                    absolute -bottom-1 left-1/2 -translate-x-1/2
                    h-[2px] bg-[#8B5CF6] rounded-full
                    transition-all duration-300
                    ${activeIndex === index ? 'w-10 opacity-100' : 'w-0 opacity-0'}
                  `}
                  />
                </div>
                <span
                  className={`
                  text-[13px] leading-[1.4] max-w-[180px] mt-3
                  transition-colors duration-300
                  ${activeIndex === index ? 'text-white/70' : 'text-white/25'}
                `}
                >
                  {t(metric.labelKey)}
                </span>
              </button>
            ))}
          </div>

          {/* Detalhe expandido ao clicar */}
          {activeIndex !== null && (
            <div className="mt-6 text-center max-w-[600px] mx-auto">
              <p className="text-[14px] text-white/50 leading-relaxed animate-in fade-in slide-in-from-bottom-2 duration-300">
                {t(metrics[activeIndex].detailKey)}
              </p>
            </div>
          )}
        </AnimatedSection>
      </div>
    </section>
  );
};

export default OrientoSocialProof;
