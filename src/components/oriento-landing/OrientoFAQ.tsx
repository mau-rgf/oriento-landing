import { useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import AnimatedSection from './AnimatedSection';
import { useT } from '@/i18n/context';

/* ============================================================
   FAQ - coluna unica, categorias, CTA WhatsApp
   ============================================================ */

const OrientoFAQ = () => {
  const { t } = useT('faq');
  const [openItem, setOpenItem] = useState<string | undefined>('item-0');

  const productItems = Array.from({ length: 4 }, (_, i) => ({
    question: t(`q${i}`),
    answer: t(`a${i}`),
    index: i,
  }));

  const pricingItems = Array.from({ length: 4 }, (_, i) => ({
    question: t(`q${i + 4}`),
    answer: t(`a${i + 4}`),
    index: i + 4,
  }));

  const renderItem = (item: { question: string; answer: string; index: number }) => {
    const value = `item-${item.index}`;
    const isOpen = openItem === value;

    return (
      <AccordionItem
        key={item.index}
        value={value}
        className="bg-white border border-gray-200 rounded-xl px-6 data-[state=open]:border-[#d4d0ff] data-[state=open]:shadow-sm transition-all"
      >
        <AccordionTrigger
          className="text-left text-[15px] font-medium hover:no-underline py-4"
          style={{ color: '#061b31' }}
        >
          <div className="flex items-center gap-3">
            <div
              className={`w-2 h-2 rounded-full transition-all duration-300 flex-shrink-0 ${
                isOpen ? 'bg-[#8B5CF6] scale-110' : 'bg-gray-300'
              }`}
            />
            <span style={{ color: '#061b31' }}>{item.question}</span>
          </div>
        </AccordionTrigger>
        <AccordionContent className="text-[14px] text-[#586a80] leading-[1.7] pb-4">{item.answer}</AccordionContent>
      </AccordionItem>
    );
  };

  return (
    <section id="faq" className="bg-[#f8fafd] py-20 md:py-28">
      <div className="max-w-[800px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <AnimatedSection>
          <div className="mb-12">
            <h2 className="font-aldrich text-[28px] md:text-[32px] leading-[1.2] tracking-[-0.64px] text-[#061b31] mb-3">
              {t('section_title')}
            </h2>
            <p className="text-[15px] text-[#7d8a9a] leading-relaxed">{t('section_subtitle')}</p>
          </div>
        </AnimatedSection>

        {/* Accordion com categorias */}
        <AnimatedSection delay={0.1}>
          <Accordion type="single" collapsible value={openItem} onValueChange={setOpenItem}>
            {/* Categoria: Sobre o produto */}
            <div className="flex items-center gap-3 mb-4">
              <span className="text-[12px] uppercase tracking-wider text-[#8B5CF6] font-medium whitespace-nowrap">
                {t('category_product')}
              </span>
              <div className="flex-1 h-px bg-[#8B5CF6]/15" />
            </div>
            <div className="space-y-2 mb-8">{productItems.map(renderItem)}</div>

            {/* Categoria: Precos e planos */}
            <div className="flex items-center gap-3 mb-4">
              <span className="text-[12px] uppercase tracking-wider text-[#8B5CF6] font-medium whitespace-nowrap">
                {t('category_pricing')}
              </span>
              <div className="flex-1 h-px bg-[#8B5CF6]/15" />
            </div>
            <div className="space-y-2">{pricingItems.map(renderItem)}</div>
          </Accordion>
        </AnimatedSection>

        {/* CTA WhatsApp */}
        <AnimatedSection delay={0.2}>
          <div className="mt-12 bg-white rounded-2xl border border-gray-200 p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-6">
            <div className="flex-1">
              <h3 className="font-aldrich text-[18px] text-[#061b31] mb-1">{t('cta_title')}</h3>
              <p className="text-[14px] text-[#7d8a9a] leading-relaxed">{t('cta_description')}</p>
            </div>
            <a
              href="https://wa.me/5511992552261"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-[14px] font-medium text-white bg-[#25D366] hover:bg-[#20bd5a] rounded-lg px-5 py-2.5 transition-colors flex-shrink-0"
            >
              <MessageCircle className="w-4 h-4" />
              {t('cta_button')}
            </a>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default OrientoFAQ;
