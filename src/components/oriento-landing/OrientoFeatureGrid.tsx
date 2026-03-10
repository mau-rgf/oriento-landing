import { useState } from 'react';
import { Maximize2, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import AnimatedSection from './AnimatedSection';
import { useT } from '@/i18n/context';

/* ============================================================
   MOCKUPS VISUAIS - Feitos inteiramente com divs/Tailwind
   ============================================================ */

/** Mockup 1: Hub central com fontes de dados em orbita */
const ConexaoMockup = ({ t }: { t: (key: string) => string }) => (
  <div className="relative w-full h-full min-h-[280px] md:min-h-[320px] bg-gradient-to-br from-[#1e40af] via-[#3b82f6] to-[#60a5fa] rounded-b-2xl overflow-hidden">
    <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent" />

    <div className="relative flex items-center justify-center h-full py-8 px-4">
      {/* Hub central */}
      <div className="relative">
        {/* Logo Oriento no centro */}
        <div className="w-16 h-16 rounded-2xl bg-white/25 backdrop-blur-sm border border-white/30 flex items-center justify-center shadow-lg z-10 relative">
          <span className="font-aldrich text-white text-[20px] font-bold">O</span>
        </div>

        {/* Linhas de conexao radiais */}
        {[0, 60, 120, 180, 240, 300].map((angle, i) => {
          const rad = (angle * Math.PI) / 180;
          const lineLen = 45;
          const x1 = Math.cos(rad) * 28;
          const y1 = Math.sin(rad) * 28;
          const x2 = Math.cos(rad) * (28 + lineLen);
          const y2 = Math.sin(rad) * (28 + lineLen);
          return (
            <svg
              key={`line-${i}`}
              className="absolute top-1/2 left-1/2 pointer-events-none"
              style={{ overflow: 'visible' }}
              width="0"
              height="0"
            >
              <line
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke="rgba(255,255,255,0.3)"
                strokeWidth="1.5"
                strokeDasharray="4 3"
              />
            </svg>
          );
        })}

        {/* Fontes de dados em orbita */}
        {[
          { label: 'Excel', cor: 'bg-emerald-500', angle: 0 },
          { label: 'Sheets', cor: 'bg-green-400', angle: 60 },
          { label: 'ERP', cor: 'bg-orange-500', angle: 120 },
          { label: 'API', cor: 'bg-purple-500', angle: 180 },
          { label: 'SQL', cor: 'bg-cyan-500', angle: 240 },
          { label: 'CSV', cor: 'bg-pink-500', angle: 300 },
        ].map((item, i) => {
          const rad = (item.angle * Math.PI) / 180;
          const radius = 80;
          const x = Math.cos(rad) * radius;
          const y = Math.sin(rad) * radius;
          return (
            <div
              key={i}
              className="absolute"
              style={{
                top: '50%',
                left: '50%',
                transform: `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))`,
              }}
            >
              <div
                className={`w-10 h-10 rounded-xl ${item.cor} flex flex-col items-center justify-center shadow-md border border-white/20`}
              >
                <span className="text-white text-[8px] font-bold leading-none">{item.label}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  </div>
);

/** Mockup 2: Data lake com camadas e indicadores */
const ArmazenamentoMockup = ({ t }: { t: (key: string) => string }) => (
  <div className="relative w-full h-full min-h-[280px] md:min-h-[320px] bg-gradient-to-br from-[#0f766e] via-[#0d9488] to-[#14b8a6] rounded-b-2xl overflow-hidden">
    <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent" />

    <div className="relative flex flex-col gap-3 px-5 md:px-7 py-6 h-full">
      {/* Indicador de volume */}
      <div className="bg-white/15 backdrop-blur-sm rounded-xl p-4 border border-white/20">
        <div className="text-[10px] text-white/60 uppercase tracking-wider mb-1">{t('mockup_storage_processed')}</div>
        <div className="text-[26px] md:text-[30px] font-aldrich text-white leading-none">
          {t('mockup_storage_volume')}
        </div>
        <div className="text-[11px] text-emerald-200 mt-1">{t('mockup_storage_growth')}</div>
      </div>

      {/* Camadas empilhadas */}
      <div className="bg-white/15 backdrop-blur-sm rounded-xl p-4 border border-white/20 flex-1">
        <div className="text-[10px] text-white/60 uppercase tracking-wider mb-3">
          {t('mockup_storage_layers_title')}
        </div>
        {[
          { label: 'Raw Data', pct: 85, cor: 'bg-teal-300' },
          { label: 'Processed', pct: 62, cor: 'bg-teal-200' },
          { label: 'Analytics', pct: 44, cor: 'bg-emerald-300' },
        ].map((layer, i) => (
          <div key={i} className="mb-2.5 last:mb-0">
            <div className="flex justify-between text-[9px] text-white/60 mb-1">
              <span>{layer.label}</span>
              <span>{layer.pct}%</span>
            </div>
            <div className="h-2 w-full bg-white/10 rounded-full overflow-hidden">
              <div className={`h-full ${layer.cor} rounded-full`} style={{ width: `${layer.pct}%` }} />
            </div>
          </div>
        ))}
      </div>

      {/* Rodape com indicadores */}
      <div className="flex gap-3">
        <div className="flex-1 bg-white/15 backdrop-blur-sm rounded-lg p-2.5 border border-white/20 flex items-center gap-2">
          <div className="w-5 h-5 rounded-full bg-emerald-400/30 flex items-center justify-center">
            <svg
              className="w-3 h-3 text-emerald-300"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2.5}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
              />
            </svg>
          </div>
          <span className="text-[9px] text-white/70">{t('mockup_storage_encrypted')}</span>
        </div>
        <div className="flex-1 bg-white/15 backdrop-blur-sm rounded-lg p-2.5 border border-white/20 flex items-center gap-2">
          <div className="w-5 h-5 rounded-full bg-emerald-400/30 flex items-center justify-center">
            <span className="text-[8px] text-emerald-300 font-bold">UP</span>
          </div>
          <span className="text-[9px] text-white/70">99.9%</span>
        </div>
      </div>
    </div>
  </div>
);

/** Mockup 3: Dados brutos -> dados rotulados com etiquetas coloridas */
const OrganizacaoMockup = ({ t }: { t: (key: string) => string }) => (
  <div className="relative w-full h-full min-h-[280px] md:min-h-[320px] bg-gradient-to-br from-[#ff6b35] via-[#f72585] to-[#7209b7] rounded-b-2xl overflow-hidden">
    <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent" />

    <div className="relative flex items-center justify-center gap-3 md:gap-5 h-full px-4 md:px-8 py-8">
      {/* Bloco esquerda: dados brutos */}
      <div className="bg-white/15 backdrop-blur-sm rounded-xl p-3 md:p-4 w-[42%] border border-white/20">
        <div className="text-[10px] md:text-[11px] text-white/70 font-medium mb-2.5 uppercase tracking-wider">
          {t('mockup_org_raw_title')}
        </div>
        {[0, 1, 2, 3, 4].map((i) => (
          <div
            key={i}
            className="text-[9px] md:text-[11px] text-white/50 py-1.5 border-b border-white/10 last:border-0 truncate"
          >
            {t(`mockup_org_raw${i}`)}
          </div>
        ))}
      </div>

      {/* Setas de transformacao */}
      <div className="flex flex-col gap-2.5">
        {[0, 1, 2, 3, 4].map((i) => (
          <div key={i} className="flex items-center gap-0.5">
            <div className="w-4 md:w-7 h-px bg-white/40" />
            <div className="w-0 h-0 border-t-[3px] border-t-transparent border-b-[3px] border-b-transparent border-l-[5px] border-l-white/40" />
          </div>
        ))}
      </div>

      {/* Bloco direita: dados rotulados */}
      <div className="bg-white/15 backdrop-blur-sm rounded-xl p-3 md:p-4 w-[42%] border border-white/20">
        <div className="text-[10px] md:text-[11px] text-white/70 font-medium mb-2.5 uppercase tracking-wider">
          {t('mockup_org_labeled_title')}
        </div>
        {[
          { cor: '#10b981', key: 'mockup_org_label0' },
          { cor: '#3b82f6', key: 'mockup_org_label1' },
          { cor: '#f59e0b', key: 'mockup_org_label2' },
          { cor: '#8b5cf6', key: 'mockup_org_label3' },
          { cor: '#06b6d4', key: 'mockup_org_label4' },
        ].map((item, i) => (
          <div key={i} className="flex items-center gap-1.5 py-1.5 border-b border-white/10 last:border-0">
            <span
              className="shrink-0 inline-block px-1.5 py-0.5 rounded text-[8px] md:text-[9px] font-bold text-white"
              style={{ backgroundColor: item.cor }}
            >
              {t(item.key)}
            </span>
          </div>
        ))}
      </div>
    </div>
  </div>
);

/** Mockup 4: Confrontacao (Extrato vs Sistema) */
const AnaliseMockup = ({ t }: { t: (key: string) => string }) => (
  <div className="relative w-full h-full min-h-[280px] md:min-h-[320px] bg-gradient-to-br from-[#4338ca] via-[#6366f1] to-[#7c3aed] rounded-b-2xl overflow-hidden">
    <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent" />

    <div className="relative flex gap-2 px-4 py-5 h-full">
      {/* Coluna Extrato */}
      <div className="flex-1 bg-white/15 backdrop-blur-sm rounded-lg p-3 border border-white/20">
        <div className="text-[9px] text-white/60 uppercase tracking-wider mb-2 font-medium">
          {t('mockup_analysis_col_extract')}
        </div>
        {[
          { v: 'R$ 1.200', ok: true },
          { v: 'R$ 450', ok: true },
          { v: 'R$ 3.800', ok: false },
          { v: 'R$ 680', ok: true },
          { v: 'R$ 2.100', ok: false },
        ].map((item, i) => (
          <div
            key={i}
            className={`text-[10px] py-1 border-b border-white/10 last:border-0 ${item.ok ? 'text-white/80' : 'text-red-300'}`}
          >
            {item.v}
          </div>
        ))}
      </div>

      {/* Indicadores de match */}
      <div className="flex flex-col justify-center gap-[11px] pt-5">
        {[true, true, false, true, false].map((ok, i) => (
          <div key={i} className={`w-3 h-3 rounded-full ${ok ? 'bg-emerald-400' : 'bg-red-400'}`} />
        ))}
      </div>

      {/* Coluna Sistema */}
      <div className="flex-1 bg-white/15 backdrop-blur-sm rounded-lg p-3 border border-white/20">
        <div className="text-[9px] text-white/60 uppercase tracking-wider mb-2 font-medium">
          {t('mockup_analysis_col_system')}
        </div>
        {[
          { v: 'R$ 1.200', ok: true },
          { v: 'R$ 450', ok: true },
          { v: 'R$ 3.500', ok: false },
          { v: 'R$ 680', ok: true },
          { v: 'R$ 2.300', ok: false },
        ].map((item, i) => (
          <div
            key={i}
            className={`text-[10px] py-1 border-b border-white/10 last:border-0 ${item.ok ? 'text-white/80' : 'text-red-300'}`}
          >
            {item.v}
          </div>
        ))}
      </div>
    </div>
  </div>
);

/** Mockup 5: Mini dashboard com metricas, alerta IA e graficos */
const ApresentacaoAIMockup = ({ t }: { t: (key: string) => string }) => (
  <div className="relative w-full h-full min-h-[280px] md:min-h-[320px] bg-gradient-to-br from-[#9333ea] via-[#a855f7] to-[#c084fc] rounded-b-2xl overflow-hidden">
    <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent" />

    <div className="relative flex flex-col gap-2.5 px-4 py-5 h-full">
      {/* Metrica grande */}
      <div className="bg-white/15 backdrop-blur-sm rounded-xl p-3.5 border border-white/20">
        <div className="text-[10px] text-white/60 uppercase tracking-wider mb-1">
          {t('mockup_presentation_revenue_label')}
        </div>
        <div className="text-[26px] md:text-[30px] font-aldrich text-white leading-none">
          {t('mockup_presentation_revenue_value')}
        </div>
        <div className="text-[11px] text-emerald-300 mt-1">{t('mockup_presentation_revenue_trend')}</div>
      </div>

      {/* Alerta de IA */}
      <div className="bg-red-500/20 backdrop-blur-sm rounded-lg p-3 border border-red-400/30">
        <div className="flex items-center gap-2 mb-1">
          <div className="w-2 h-2 rounded-full bg-red-400 animate-pulse" />
          <span className="text-[10px] text-red-200 font-medium uppercase tracking-wider">
            {t('mockup_presentation_alert_label')}
          </span>
        </div>
        <div className="text-[11px] text-white/90 font-medium">{t('mockup_presentation_alert_title')}</div>
        <div className="text-[9px] text-white/50 mt-0.5">{t('mockup_presentation_alert_detail')}</div>
      </div>

      {/* Mini bar chart */}
      <div className="bg-white/15 backdrop-blur-sm rounded-lg p-3 border border-white/20">
        <div className="flex items-end gap-[2px] h-[40px]">
          {[35, 52, 44, 68, 58, 80, 45, 72, 60, 85, 50, 78].map((h, i) => (
            <div
              key={i}
              className="flex-1 rounded-t-sm"
              style={{ height: `${h}%`, backgroundColor: `rgba(255,255,255,${0.25 + (h / 100) * 0.45})` }}
            />
          ))}
        </div>
      </div>

      {/* Leads convertidos */}
      <div className="bg-white/15 backdrop-blur-sm rounded-lg p-3 border border-white/20">
        <div className="flex items-center justify-between mb-1.5">
          <span className="text-[10px] text-white/60 uppercase tracking-wider">
            {t('mockup_presentation_leads_label')}
          </span>
          <span className="text-[13px] text-white font-medium">68%</span>
        </div>
        <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
          <div className="h-full w-[68%] bg-emerald-400 rounded-full" />
        </div>
      </div>
    </div>
  </div>
);

/* ============================================================
   COMPONENTE PRINCIPAL
   ============================================================ */

const OrientoFeatureGrid = () => {
  const { t } = useT('features');
  const [expandedCard, setExpandedCard] = useState<string | null>(null);

  /* Dados dos cards usando i18n */
  const cardData = [
    {
      id: 'conexao',
      title: t('card0_title'),
      description: t('card0_description'),
      bullets: [t('card0_bullet0'), t('card0_bullet1'), t('card0_bullet2'), t('card0_bullet3'), t('card0_bullet4')],
      Mockup: ConexaoMockup,
    },
    {
      id: 'armazenamento',
      title: t('card1_title'),
      description: t('card1_description'),
      bullets: [t('card1_bullet0'), t('card1_bullet1'), t('card1_bullet2'), t('card1_bullet3'), t('card1_bullet4')],
      Mockup: ArmazenamentoMockup,
    },
    {
      id: 'organizacao',
      title: t('card2_title'),
      description: t('card2_description'),
      bullets: [t('card2_bullet0'), t('card2_bullet1'), t('card2_bullet2'), t('card2_bullet3'), t('card2_bullet4')],
      Mockup: OrganizacaoMockup,
    },
    {
      id: 'analise',
      title: t('card3_title'),
      description: t('card3_description'),
      bullets: [t('card3_bullet0'), t('card3_bullet1'), t('card3_bullet2'), t('card3_bullet3'), t('card3_bullet4')],
      Mockup: AnaliseMockup,
    },
    {
      id: 'apresentacao',
      title: t('card4_title'),
      description: t('card4_description'),
      bullets: [t('card4_bullet0'), t('card4_bullet1'), t('card4_bullet2'), t('card4_bullet3'), t('card4_bullet4')],
      Mockup: ApresentacaoAIMockup,
    },
  ];

  const activeCard = cardData.find((c) => c.id === expandedCard);

  return (
    <section id="solutions" className="bg-white py-20 md:py-28">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-[62px]">
        {/* ===== HEADER - h2 left-aligned, estilo Stripe ===== */}
        <AnimatedSection>
          <div className="max-w-[640px] mb-14">
            <h2
              className="font-aldrich leading-[1.2] tracking-[-0.64px]"
              style={{ fontSize: 'clamp(26px, 4vw, 32px)', fontWeight: 300 }}
            >
              <span className="text-[#061b31]">{t('header_primary')}</span>
              <span className="text-[#7d8a9a]">{t('header_secondary')}</span>
            </h2>
          </div>
        </AnimatedSection>

        {/* ===== FILEIRA 1: 2 cards assimetricos (3/5 + 2/5) ===== */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-5 mb-5">
          {/* Card grande (3/5): Conexao */}
          <AnimatedSection className="lg:col-span-3" delay={0.05}>
            <div
              className="relative h-full bg-white border border-gray-200 rounded-2xl overflow-hidden hover:border-gray-300 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group flex flex-col cursor-pointer"
              onClick={() => setExpandedCard('conexao')}
            >
              <div className="flex items-start justify-between p-6 md:p-8 pb-4">
                <h3
                  className="font-aldrich text-[#061b31] leading-[1.25]"
                  style={{ fontSize: 'clamp(20px, 3vw, 26px)', fontWeight: 300 }}
                >
                  {t('card0_title')}
                </h3>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setExpandedCard('conexao');
                  }}
                  className="shrink-0 ml-4 w-8 h-8 rounded-lg flex items-center justify-center text-gray-300 group-hover:text-[#ff6b35] group-hover:bg-white group-hover:shadow-[0_4px_16px_rgba(0,0,0,0.12)] group-hover:scale-110 transition-all duration-300"
                >
                  <Maximize2 className="w-4 h-4" />
                </button>
              </div>
              {/* Descricao mobile, mockup desktop */}
              <p className="md:hidden text-[14px] text-[#586a80] leading-[1.6] px-6 pb-5">{t('card0_description')}</p>
              <div className="hidden md:block">
                <ConexaoMockup t={t} />
              </div>
            </div>
          </AnimatedSection>

          {/* Card menor (2/5): Armazenamento */}
          <AnimatedSection className="lg:col-span-2" delay={0.1}>
            <div
              className="relative h-full bg-white border border-gray-200 rounded-2xl overflow-hidden hover:border-gray-300 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group flex flex-col cursor-pointer"
              onClick={() => setExpandedCard('armazenamento')}
            >
              <div className="flex items-start justify-between p-6 md:p-8 pb-4">
                <h3
                  className="font-aldrich text-[#061b31] leading-[1.25]"
                  style={{ fontSize: 'clamp(20px, 3vw, 26px)', fontWeight: 300 }}
                >
                  {t('card1_title')}
                </h3>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setExpandedCard('armazenamento');
                  }}
                  className="shrink-0 ml-4 w-8 h-8 rounded-lg flex items-center justify-center text-gray-300 group-hover:text-[#ff6b35] group-hover:bg-white group-hover:shadow-[0_4px_16px_rgba(0,0,0,0.12)] group-hover:scale-110 transition-all duration-300"
                >
                  <Maximize2 className="w-4 h-4" />
                </button>
              </div>
              {/* Descricao mobile, mockup desktop */}
              <p className="md:hidden text-[14px] text-[#586a80] leading-[1.6] px-6 pb-5">{t('card1_description')}</p>
              <div className="hidden md:block">
                <ArmazenamentoMockup t={t} />
              </div>
            </div>
          </AnimatedSection>
        </div>

        {/* ===== FILEIRA 2: 3 cards iguais ===== */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {['organizacao', 'analise', 'apresentacao'].map((id, idx) => {
            const card = cardData.find((c) => c.id === id)!;
            return (
              <AnimatedSection key={id} delay={0.15 + idx * 0.05}>
                <div
                  className="relative h-full bg-white border border-gray-200 rounded-2xl overflow-hidden hover:border-gray-300 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group flex flex-col cursor-pointer"
                  onClick={() => setExpandedCard(id)}
                >
                  <div className="flex items-start justify-between p-6 pb-4">
                    <h3
                      className="font-aldrich text-[#061b31] leading-[1.25]"
                      style={{ fontSize: 'clamp(18px, 2.5vw, 26px)', fontWeight: 300 }}
                    >
                      {card.title}
                    </h3>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setExpandedCard(id);
                      }}
                      className="shrink-0 ml-3 w-8 h-8 rounded-lg flex items-center justify-center text-gray-300 group-hover:text-[#ff6b35] group-hover:bg-white group-hover:shadow-[0_4px_16px_rgba(0,0,0,0.12)] group-hover:scale-110 transition-all duration-300"
                    >
                      <Maximize2 className="w-4 h-4" />
                    </button>
                  </div>
                  {/* Descricao mobile, mockup desktop */}
                  <p className="md:hidden text-[14px] text-[#586a80] leading-[1.6] px-6 pb-5">{card.description}</p>
                  <div className="hidden md:block">
                    <card.Mockup t={t} />
                  </div>
                </div>
              </AnimatedSection>
            );
          })}
        </div>
      </div>

      {/* ===== MODAL EXPANDIDO ===== */}
      <AnimatePresence>
        {activeCard && (
          <>
            {/* Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
              onClick={() => setExpandedCard(null)}
            />

            {/* Dialog */}
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 30 }}
              transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
              className="fixed inset-4 md:inset-8 lg:inset-16 z-50 bg-white rounded-2xl shadow-2xl overflow-hidden flex flex-col"
            >
              {/* Header do modal */}
              <div className="flex items-start justify-between p-6 md:p-8 border-b border-gray-100">
                <div>
                  <h3
                    className="font-aldrich text-[#061b31] text-[24px] md:text-[30px] leading-[1.2] mb-2"
                    style={{ fontWeight: 300 }}
                  >
                    {activeCard.title}
                  </h3>
                  <p className="text-[15px] text-[#586a80] leading-[1.6] max-w-[600px]">{activeCard.description}</p>
                </div>
                <button
                  onClick={() => setExpandedCard(null)}
                  className="shrink-0 ml-6 w-10 h-10 rounded-xl flex items-center justify-center text-gray-400 hover:text-[#061b31] hover:bg-gray-100 transition-all"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Conteudo: mockup + bullets lado a lado */}
              <div className="flex-1 grid grid-cols-1 lg:grid-cols-2 gap-0 overflow-hidden">
                {/* Lado esquerdo: mockup grande */}
                <div className="relative min-h-[300px] lg:min-h-0">
                  <activeCard.Mockup t={t} />
                </div>

                {/* Lado direito: features */}
                <div className="flex flex-col justify-center p-6 md:p-10">
                  <div className="text-[12px] text-[#ff6b35] uppercase tracking-wider font-medium mb-4">
                    {t('modal_resources_label')}
                  </div>
                  <ul className="space-y-3">
                    {activeCard.bullets.map((b) => (
                      <li key={b} className="flex items-center gap-3">
                        <div className="w-5 h-5 rounded-full bg-[#ff6b35]/10 flex items-center justify-center shrink-0">
                          <div className="w-1.5 h-1.5 rounded-full bg-[#ff6b35]" />
                        </div>
                        <span className="text-[15px] text-[#425466]">{b}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-8">
                    <a
                      href="#pricing"
                      onClick={() => setExpandedCard(null)}
                      className="inline-flex items-center gap-2 text-[15px] font-normal text-white bg-gradient-to-r from-[#F97171] via-[#C084FC] to-[#8B5CF6] hover:opacity-90 rounded-[4px] px-5 py-2.5 transition-opacity"
                    >
                      {t('modal_cta')}
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </section>
  );
};

export default OrientoFeatureGrid;
