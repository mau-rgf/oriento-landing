import { useState, useEffect, useRef, useCallback, ReactNode } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

/* ============================================================
   TIPOS
   ============================================================ */

interface ChartData {
  type: 'bar' | 'pie' | 'line';
  items: { label: string; value: number; color?: string }[];
}

interface Mensagem {
  id: string;
  texto: string;
  isUser: boolean;
  hora: string;
  chart?: ChartData;
}

/* ============================================================
   MINI CHARTS (inline nas bolhas do WhatsApp)
   ============================================================ */

const MiniBarChart = ({ items }: { items: ChartData['items'] }) => {
  const max = Math.max(...items.map((d) => d.value));
  return (
    <div className="mt-2 space-y-1.5 bg-gray-50/80 rounded-lg p-2.5">
      {items.map((d, i) => (
        <div key={i} className="flex items-center gap-2">
          <span className="text-[9px] text-gray-500 w-[52px] truncate text-right shrink-0">{d.label}</span>
          <div className="flex-1 h-[14px] bg-gray-200/60 rounded-sm overflow-hidden">
            <motion.div
              className="h-full rounded-sm"
              initial={{ width: 0 }}
              animate={{ width: `${(d.value / max) * 100}%` }}
              transition={{ duration: 0.6, delay: i * 0.08, ease: 'easeOut' }}
              style={{ backgroundColor: d.color || '#8B5CF6' }}
            />
          </div>
          <span className="text-[9px] font-medium text-gray-600 w-[36px] shrink-0">
            {d.value >= 1000 ? `${(d.value / 1000).toFixed(0)}k` : d.value}
          </span>
        </div>
      ))}
    </div>
  );
};

const MiniLineChart = ({ items }: { items: ChartData['items'] }) => {
  const max = Math.max(...items.map((d) => d.value));
  const min = Math.min(...items.map((d) => d.value));
  const range = max - min || 1;
  const w = 200;
  const h = 50;
  const padding = 4;

  const points = items.map((d, i) => ({
    x: padding + (i / (items.length - 1)) * (w - padding * 2),
    y: padding + (1 - (d.value - min) / range) * (h - padding * 2),
  }));

  const linePath = points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');
  const areaPath = `${linePath} L ${points[points.length - 1].x} ${h} L ${points[0].x} ${h} Z`;
  const pathLength = points.reduce((acc, p, i) => {
    if (i === 0) return 0;
    const prev = points[i - 1];
    return acc + Math.sqrt((p.x - prev.x) ** 2 + (p.y - prev.y) ** 2);
  }, 0);

  return (
    <div className="mt-2 bg-gray-50/80 rounded-lg p-2.5">
      <div className="flex justify-between mb-1">
        {items
          .filter((_, i) => i % 2 === 0 || i === items.length - 1)
          .map((d, i) => (
            <span key={i} className="text-[8px] text-gray-400">
              {d.label}
            </span>
          ))}
      </div>
      <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-[50px]">
        <defs>
          <linearGradient id="lineGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.25" />
            <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0.02" />
          </linearGradient>
        </defs>
        <motion.path
          d={areaPath}
          fill="url(#lineGrad)"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        />
        <motion.path
          d={linePath}
          fill="none"
          stroke="#8B5CF6"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ strokeDasharray: pathLength, strokeDashoffset: pathLength }}
          animate={{ strokeDashoffset: 0 }}
          transition={{ duration: 1, ease: 'easeOut' }}
        />
        {points.map((p, i) => (
          <motion.circle
            key={i}
            cx={p.x}
            cy={p.y}
            r="2"
            fill="#8B5CF6"
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.2, delay: 0.15 * i }}
          />
        ))}
      </svg>
    </div>
  );
};

const MiniPieChart = ({ items }: { items: ChartData['items'] }) => {
  const total = items.reduce((s, d) => s + d.value, 0);
  const colors = ['#8B5CF6', '#7c5cff', '#a78bfa', '#c4b5fd', '#ddd6fe', '#ede9fe'];
  let cumAngle = 0;

  const segments = items.map((d, i) => {
    const angle = (d.value / total) * 360;
    const startAngle = cumAngle;
    cumAngle += angle;

    const r = 32;
    const cx = 44;
    const cy = 44;
    const x1 = cx + r * Math.cos((Math.PI * startAngle) / 180);
    const y1 = cy + r * Math.sin((Math.PI * startAngle) / 180);
    const x2 = cx + r * Math.cos((Math.PI * (startAngle + angle)) / 180);
    const y2 = cy + r * Math.sin((Math.PI * (startAngle + angle)) / 180);
    const largeArc = angle > 180 ? 1 : 0;
    const path = `M ${cx} ${cy} L ${x1} ${y1} A ${r} ${r} 0 ${largeArc} 1 ${x2} ${y2} Z`;

    return {
      path,
      color: d.color || colors[i % colors.length],
      label: d.label,
      pct: Math.round((d.value / total) * 100),
    };
  });

  return (
    <div className="mt-2 bg-gray-50/80 rounded-lg p-2.5 flex items-center gap-3">
      <svg viewBox="0 0 88 88" className="w-[72px] h-[72px] shrink-0">
        {segments.map((s, i) => (
          <motion.path
            key={i}
            d={s.path}
            fill={s.color}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 0.85, scale: 1 }}
            transition={{ duration: 0.3, delay: i * 0.1 }}
            style={{ transformOrigin: '44px 44px' }}
          />
        ))}
        <circle cx="44" cy="44" r="16" fill="white" />
      </svg>
      <div className="space-y-1 min-w-0">
        {segments.map((s, i) => (
          <div key={i} className="flex items-center gap-1.5">
            <div className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: s.color }} />
            <span className="text-[9px] text-gray-600 truncate">
              {s.label} {s.pct}%
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

const RenderChart = ({ chart }: { chart: ChartData }) => {
  switch (chart.type) {
    case 'bar':
      return <MiniBarChart items={chart.items} />;
    case 'pie':
      return <MiniPieChart items={chart.items} />;
    case 'line':
      return <MiniLineChart items={chart.items} />;
  }
};

/* ============================================================
   MARKDOWN DO WHATSAPP
   ============================================================ */

const renderWhatsAppText = (text: string): ReactNode[] => {
  const parts = text.split(/(\*\*.*?\*\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={i} className="font-semibold">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return <span key={i}>{part}</span>;
  });
};

/* ============================================================
   5 HISTORIAS DE EMPRESARIOS - SEM TIMELINE (click-driven)
   ============================================================ */

const CONVERSAS: Record<string, Mensagem[]> = {
  faturamento: [
    { id: 'u1', texto: 'Quanto faturei esse mes?', isUser: true, hora: '14:32' },
    {
      id: 'a1',
      texto:
        'Faturamento de fevereiro: **R$ 847.320,00**\n\nAlta de **12%** comparado a janeiro. Suas maiores fontes foram **implantes** (R$ 312k) e **ortodontia** (R$ 198k). A margem liquida ficou em **63%**, acima da media dos ultimos 6 meses.',
      isUser: false,
      hora: '14:32',
    },
    { id: 'u2', texto: 'Mostra a evolucao dos ultimos meses', isUser: true, hora: '14:33' },
    {
      id: 'a2',
      texto: 'Evolucao do faturamento mensal (em R$ mil):',
      isUser: false,
      hora: '14:33',
      chart: {
        type: 'bar',
        items: [
          { label: 'Set', value: 620 },
          { label: 'Out', value: 695 },
          { label: 'Nov', value: 710 },
          { label: 'Dez', value: 680 },
          { label: 'Jan', value: 756 },
          { label: 'Fev', value: 847, color: '#8B5CF6' },
        ],
      },
    },
  ],

  custos: [
    { id: 'u1', texto: 'Onde posso cortar custos?', isUser: true, hora: '09:15' },
    {
      id: 'a1',
      texto:
        'Analisei seus ultimos **6 meses** de despesas. Identifiquei **3 oportunidades**:\n\n1) Lab Protese ABC cobra **31% acima** do mercado\n2) Google Ads campanha "generica" com CPA **4x maior**\n3) Software de CRM duplicado\n\nEconomia potencial: **R$ 18.400/mes**',
      isUser: false,
      hora: '09:15',
    },
    { id: 'u2', texto: 'E como estao meus custos ao longo do tempo?', isUser: true, hora: '09:16' },
    {
      id: 'a2',
      texto: 'Custos totais mensais (R$ mil). Tendencia de **alta de 8%** nos ultimos 3 meses:',
      isUser: false,
      hora: '09:16',
      chart: {
        type: 'line',
        items: [
          { label: 'Set', value: 285 },
          { label: 'Out', value: 292 },
          { label: 'Nov', value: 298 },
          { label: 'Dez', value: 310 },
          { label: 'Jan', value: 305 },
          { label: 'Fev', value: 318 },
        ],
      },
    },
  ],

  previsao: [
    { id: 'u1', texto: 'Preveja meu proximo trimestre', isUser: true, hora: '11:04' },
    {
      id: 'a1',
      texto:
        'Com base nos ultimos 12 meses e sazonalidade:\n\n**Marco:** R$ 891k (+5,2%)\n**Abril:** R$ 920k (+3,3%)\n**Maio:** R$ 965k (+4,9%)\n\nRisco: **12 parcelas** vencem com historico de atraso. Oportunidade: fila de espera em **implantes**.',
      isUser: false,
      hora: '11:04',
    },
    { id: 'u2', texto: 'Simula cenarios diferentes pra mim', isUser: true, hora: '11:05' },
    {
      id: 'a2',
      texto: 'Simulacao para marco com 3 cenarios:',
      isUser: false,
      hora: '11:05',
      chart: {
        type: 'bar',
        items: [
          { label: 'Conservador', value: 845, color: '#94a3b8' },
          { label: 'Base', value: 891, color: '#8B5CF6' },
          { label: '+Mkt 30%', value: 1020, color: '#10b981' },
        ],
      },
    },
  ],

  marketing: [
    { id: 'u1', texto: 'De onde vem meus melhores pacientes?', isUser: true, hora: '15:45' },
    {
      id: 'a1',
      texto:
        'Nos ultimos 3 meses voce recebeu **312 leads**. O **Instagram** trouxe 43% com conversao de **18%**. Ja o **Google Ads** converte **31%** mas com ticket medio **2,4x maior**. Recomendo realocar **15% do budget** do Meta para Google.',
      isUser: false,
      hora: '15:45',
    },
    { id: 'u2', texto: 'Mostra o ROI de cada canal', isUser: true, hora: '15:46' },
    {
      id: 'a2',
      texto: 'ROI por canal (retorno por R$1 investido):',
      isUser: false,
      hora: '15:46',
      chart: {
        type: 'bar',
        items: [
          { label: 'Google Ads', value: 420, color: '#10b981' },
          { label: 'Instagram', value: 280, color: '#8B5CF6' },
          { label: 'Facebook', value: 190, color: '#3b82f6' },
          { label: 'TikTok', value: 120, color: '#94a3b8' },
        ],
      },
    },
  ],

  inadimplencia: [
    { id: 'u1', texto: 'Qual minha taxa de inadimplencia?', isUser: true, hora: '10:12' },
    {
      id: 'a1',
      texto:
        'Sua taxa atual e de **8,2%** com **R$ 47.300** em atraso. Os maiores atrasos estao em parcelas de **implantes** (62% do total). Sao **23 contratos** com mais de 30 dias. Recomendo acao de cobranca imediata nos 5 maiores.',
      isUser: false,
      hora: '10:12',
    },
    { id: 'u2', texto: 'Mostra como esta evoluindo', isUser: true, hora: '10:13' },
    {
      id: 'a2',
      texto: 'Inadimplencia mensal (R$ mil em atraso):',
      isUser: false,
      hora: '10:13',
      chart: {
        type: 'line',
        items: [
          { label: 'Set', value: 32 },
          { label: 'Out', value: 38 },
          { label: 'Nov', value: 35 },
          { label: 'Dez', value: 41 },
          { label: 'Jan', value: 44 },
          { label: 'Fev', value: 47 },
        ],
      },
    },
  ],
};

/* ============================================================
   TYPING INDICATOR
   ============================================================ */

const TypingIndicator = () => (
  <motion.div
    initial={{ opacity: 0, scale: 0.8, x: -20 }}
    animate={{ opacity: 1, scale: 1, x: 0 }}
    exit={{ opacity: 0, scale: 0.8 }}
    transition={{ type: 'spring', stiffness: 300, damping: 25 }}
    className="flex justify-start"
  >
    <div className="flex gap-1 items-center bg-white rounded-xl rounded-tl-sm px-4 py-3 w-fit shadow-sm">
      {[0, 1, 2].map((i) => (
        <motion.div
          key={i}
          className="w-2 h-2 rounded-full bg-gray-400"
          animate={{ y: [0, -4, 0] }}
          transition={{ duration: 0.5, repeat: Infinity, delay: i * 0.15 }}
        />
      ))}
    </div>
  </motion.div>
);

/* ============================================================
   BOLHA DE MENSAGEM
   ============================================================ */

const Bolha = ({ msg }: { msg: Mensagem }) => {
  const isUser = msg.isUser;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.85, x: isUser ? 20 : -20 }}
      animate={{ opacity: 1, scale: 1, x: 0 }}
      transition={{ type: 'spring', stiffness: 300, damping: 25 }}
      className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}
    >
      <div
        className={`${
          isUser ? 'bg-[#dcf8c6] rounded-xl rounded-tr-sm' : 'bg-white rounded-xl rounded-tl-sm'
        } px-3 py-2 max-w-[92%] shadow-sm`}
      >
        <p className="text-[13px] text-black leading-[1.5] whitespace-pre-line">{renderWhatsAppText(msg.texto)}</p>
        {msg.chart && <RenderChart chart={msg.chart} />}
        <span className="block text-[10px] text-gray-500 text-right mt-1">{msg.hora}</span>
      </div>
    </motion.div>
  );
};

/* ============================================================
   COMPONENTE PRINCIPAL - Click-to-advance
   ============================================================ */

interface AnimatedWhatsAppProps {
  activeConversation?: string;
}

const AnimatedWhatsApp = ({ activeConversation = 'faturamento' }: AnimatedWhatsAppProps) => {
  // step: quantas mensagens visiveis (0 = vazio, 1 = primeira msg, etc.)
  const [step, setStep] = useState(0);
  const [showTyping, setShowTyping] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const chatContainerRef = useRef<HTMLDivElement>(null);
  const typingTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const mensagens = CONVERSAS[activeConversation] || CONVERSAS.faturamento;
  const totalSteps = mensagens.length;
  const isComplete = step >= totalSteps;

  // Quando troca de conversa, reset e mostra primeira msg automaticamente
  useEffect(() => {
    if (typingTimeoutRef.current) clearTimeout(typingTimeoutRef.current);
    setShowTyping(false);
    setIsTransitioning(false);
    setStep(0);

    // Mostrar primeira msg (usuario) com pequeno delay para transicao
    const t = setTimeout(() => setStep(1), 300);
    return () => clearTimeout(t);
  }, [activeConversation]);

  // Auto-scroll quando msgs mudam
  useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTo({ top: chatContainerRef.current.scrollHeight, behavior: 'smooth' });
    }
  }, [step, showTyping]);

  // Avancar conversa com click
  const handleAdvance = useCallback(() => {
    if (isTransitioning || showTyping || isComplete) return;

    const nextMsg = mensagens[step];
    if (!nextMsg) return;

    if (!nextMsg.isUser) {
      // Proxima msg e da IA: mostrar typing, depois revelar
      setIsTransitioning(true);
      setShowTyping(true);

      typingTimeoutRef.current = setTimeout(() => {
        setShowTyping(false);
        setStep((s) => s + 1);
        setIsTransitioning(false);
      }, 1200);
    } else {
      // Proxima msg e do usuario: aparece instantaneamente
      setStep((s) => s + 1);
    }
  }, [step, isTransitioning, showTyping, isComplete, mensagens]);

  // Reiniciar conversa
  const handleRestart = useCallback(() => {
    setStep(0);
    setShowTyping(false);
    setIsTransitioning(false);
    const t = setTimeout(() => setStep(1), 300);
    typingTimeoutRef.current = t;
  }, []);

  return (
    <div className="relative w-[375px] mx-auto select-none">
      {/* Glow roxo */}
      <div
        className="absolute inset-0 rounded-[3rem]"
        style={{
          boxShadow: '0 0 60px rgba(139,92,246,0.25), 0 0 120px rgba(139,92,246,0.10)',
        }}
      />

      {/* Frame iPhone */}
      <div className="relative rounded-[2.8rem] p-[10px] bg-[#1a1a2e] shadow-2xl">
        {/* Tela */}
        <div className="rounded-[2.2rem] overflow-hidden bg-[#e5ddd5]">
          {/* Status bar + Dynamic Island */}
          <div className="bg-[#075e54] pt-3 pb-0">
            <div className="flex items-center justify-between px-8 mb-2">
              <span className="text-white text-[12px] font-medium">9:41</span>
              <div className="w-[126px] h-[34px] bg-black rounded-full" />
              <div className="flex items-center gap-1">
                <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M1 9l2 2c4.97-4.97 13.03-4.97 18 0l2-2C16.93 2.93 7.08 2.93 1 9zm8 8l3 3 3-3c-1.65-1.66-4.34-1.66-6 0zm-4-4l2 2c2.76-2.76 7.24-2.76 10 0l2-2C15.14 9.14 8.87 9.14 5 13z" />
                </svg>
                <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M15.67 4H14V2h-4v2H8.33C7.6 4 7 4.6 7 5.33v15.33C7 21.4 7.6 22 8.33 22h7.33c.74 0 1.34-.6 1.34-1.33V5.33C17 4.6 16.4 4 15.67 4z" />
                </svg>
              </div>
            </div>
          </div>

          {/* Header WhatsApp */}
          <div className="bg-[#075e54] px-4 py-3 flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-[#8B5CF6] flex items-center justify-center shrink-0">
              <span className="text-white text-[12px] font-bold font-aldrich">O</span>
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-white text-[15px] font-medium leading-tight">Oriento AI</div>
              <div className="flex items-center gap-1.5">
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                <span className="text-[11px] text-emerald-200">Online</span>
              </div>
            </div>
          </div>

          {/* Area de conversa - clicavel */}
          <div
            ref={chatContainerRef}
            className="px-3 py-4 space-y-3 overflow-y-auto cursor-pointer relative"
            style={{ height: '520px' }}
            onClick={isComplete ? handleRestart : handleAdvance}
          >
            <AnimatePresence>
              {mensagens.slice(0, step).map((msg) => (
                <Bolha key={`${activeConversation}-${msg.id}`} msg={msg} />
              ))}

              {showTyping && <TypingIndicator key="typing" />}
            </AnimatePresence>

            {/* Indicador de acao */}
            {!showTyping && !isTransitioning && step > 0 && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="flex justify-center pt-2"
              >
                {isComplete ? (
                  <div className="flex items-center gap-1.5 text-[11px] text-gray-400 bg-white/60 rounded-full px-3 py-1.5">
                    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                      />
                    </svg>
                    Toque para repetir
                  </div>
                ) : (
                  <motion.div
                    animate={{ y: [0, 3, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
                    className="flex items-center gap-1.5 text-[11px] text-gray-400 bg-white/60 rounded-full px-3 py-1.5"
                  >
                    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                    </svg>
                    Toque para continuar
                  </motion.div>
                )}
              </motion.div>
            )}

            <div />
          </div>

          {/* Barra de input */}
          <div className="bg-[#f0f0f0] px-3 py-2.5 flex items-center gap-2">
            <div className="flex-1 bg-white rounded-full px-4 py-2.5">
              <span className="text-[13px] text-gray-400">Mensagem</span>
            </div>
            <div className="w-10 h-10 rounded-full bg-[#075e54] flex items-center justify-center shrink-0">
              <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z" />
              </svg>
            </div>
          </div>

          {/* Home indicator */}
          <div className="bg-[#f0f0f0] pb-3 pt-1 flex justify-center">
            <div className="w-[134px] h-[5px] rounded-full bg-gray-800/20" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnimatedWhatsApp;
