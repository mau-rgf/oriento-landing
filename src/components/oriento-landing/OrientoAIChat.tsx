import { useState } from 'react';
import { ChevronRight } from 'lucide-react';
import AnimatedSection from './AnimatedSection';
import AnimatedWhatsApp from './visuals/AnimatedWhatsApp';

/* ============================================================
   CHIPS DE EXEMPLOS DE PERGUNTAS
   ============================================================ */

const CHIPS = [
  { label: 'Quanto faturei?', conversaKey: 'faturamento' },
  { label: 'Onde cortar custos?', conversaKey: 'custos' },
  { label: 'Previsao do trimestre', conversaKey: 'previsao' },
  { label: 'ROI de marketing', conversaKey: 'marketing' },
  { label: 'Inadimplencia', conversaKey: 'inadimplencia' },
] as const;

/* ============================================================
   COMPONENTE PRINCIPAL
   ============================================================ */

const OrientoAIChat = () => {
  const [activeConversation, setActiveConversation] = useState('faturamento');

  return (
    <section id="ai" className="bg-[#0d1738] py-20 md:py-28">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-[62px]">
        <AnimatedSection>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* ===== Mobile: WhatsApp aparece PRIMEIRO ===== */}
            <div className="lg:hidden">
              <AnimatedWhatsApp activeConversation={activeConversation} />
            </div>

            {/* ===== Coluna esquerda: texto + chips + CTA ===== */}
            <div>
              {/* Headline */}
              <h2 className="font-aldrich text-[28px] md:text-[36px] leading-[1.15] tracking-[-0.5px] mb-8">
                <span className="text-white">Pergunte pelo WhatsApp.</span>
                <br />
                <span className="text-[#7d8a9a]">A IA que entende seu negocio.</span>
              </h2>

              {/* Chips clicaveis */}
              <div className="flex flex-wrap gap-3 mb-10">
                {CHIPS.map((chip) => (
                  <button
                    key={chip.conversaKey}
                    onClick={() => setActiveConversation(chip.conversaKey)}
                    className={`
                      text-[14px] px-4 py-2 rounded-full border transition-all duration-200 cursor-pointer
                      ${
                        activeConversation === chip.conversaKey
                          ? 'bg-[#8B5CF6]/15 border-[#8B5CF6] text-[#a08aff]'
                          : 'bg-transparent border-[#2a3558] text-[#7d8a9a] hover:border-[#8B5CF6]/50 hover:text-[#a08aff]'
                      }
                    `}
                  >
                    {chip.label}
                  </button>
                ))}
              </div>

              {/* CTA */}
              <a
                href="#pricing"
                className="group inline-flex items-center gap-2 text-[15px] font-normal text-white bg-gradient-to-r from-[#F97171] via-[#C084FC] to-[#8B5CF6] hover:opacity-90 rounded-[4px] px-6 py-3 transition-opacity"
              >
                Testar agora
                <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
              </a>
            </div>

            {/* ===== Coluna direita: WhatsApp (desktop) ===== */}
            <div className="hidden lg:block">
              <AnimatedWhatsApp activeConversation={activeConversation} />
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default OrientoAIChat;
