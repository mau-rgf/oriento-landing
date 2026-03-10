import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';
import { useT } from '@/i18n/context';

const easeSmooth = [0.25, 0.1, 0.25, 1] as const;

/** Contador ao vivo - comeca em 5M e desacelera exponencialmente */
const LiveCounter = () => {
  const [value, setValue] = useState(5_000_000);
  const startRef = useRef(Date.now());

  useEffect(() => {
    const interval = setInterval(() => {
      const elapsed = Date.now() - startRef.current;
      const factor = Math.max(0.015, Math.exp(-elapsed / 12000));
      const increment = Math.floor((Math.random() * 600 + 200) * factor);
      setValue((prev) => prev + increment);
    }, 200);
    return () => clearInterval(interval);
  }, []);

  const formatted =
    '$' +
    new Intl.NumberFormat('en-US', {
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);

  return <span className="font-aldrich tabular-nums">{formatted}</span>;
};

/** Word reveal com stagger */
const WordReveal = ({ text, className, startDelay }: { text: string; className: string; startDelay: number }) => {
  const words = text.split(' ');
  return (
    <span className={className}>
      {words.map((word, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.4,
            delay: startDelay + i * 0.04,
            ease: easeSmooth,
          }}
          className="inline-block"
        >
          {word}&nbsp;
        </motion.span>
      ))}
    </span>
  );
};

/* ============================================================
   COMPONENTE PRINCIPAL
   ============================================================ */

const OrientoHero = () => {
  const { t } = useT('hero');
  const darkText = t('headline_dark');
  const grayText = t('headline_gray');

  const darkWordCount = darkText.split(' ').length;
  const grayStartDelay = 0.2 + darkWordCount * 0.04 + 0.05;

  return (
    <section className="relative pointer-events-none">
      {/* Conteudo */}
      <div className="relative max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-[62px] pt-28 md:pt-48 pb-24 md:pb-32 min-h-[85vh] flex items-center">
        <div>
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, ease: easeSmooth }}
            className="mb-6"
          >
            <div className="inline-flex items-center gap-2.5">
              <span className="relative flex h-2 w-2 flex-shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              <span className="text-[13px] text-[#586a80] font-medium tracking-[-0.1px]">
                <LiveCounter /> {t('badge_suffix')}
              </span>
            </div>
          </motion.div>

          {/* H1 */}
          <div className="mb-8 max-w-3xl">
            <h1
              className="font-aldrich leading-[1.15] tracking-[-0.88px]"
              style={{ fontSize: 'clamp(32px, 5vw, 48px)' }}
            >
              <WordReveal text={darkText} className="text-[#061b31]" startDelay={0.2} />
              <WordReveal text={grayText} className="text-[#7d8a9a]" startDelay={grayStartDelay} />
            </h1>
          </div>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: 'spring', stiffness: 100, damping: 20, delay: 0.8 }}
            className="flex flex-col sm:flex-row items-start gap-3 pointer-events-auto"
          >
            <a
              href="#pricing"
              className="group inline-flex items-center gap-2 text-[15px] font-normal text-white bg-gradient-to-r from-[#6E71F9] via-[#8B5CF6] to-[#7C3AED] hover:opacity-90 rounded-[4px] px-5 py-2.5 transition-opacity"
            >
              {t('cta_comecar')}
              <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default OrientoHero;
