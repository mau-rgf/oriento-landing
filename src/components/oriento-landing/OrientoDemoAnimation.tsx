import { useState, useEffect, useCallback, useRef, useMemo } from 'react';
import { useT } from '@/i18n/context';

/* ============================================================
   Cores do Oriento Pro - Modo Noite
   ============================================================ */

const CORES = {
  background: '#000000',
  ilha: '#1C1C1E',
  ilhaHover: '#2C2C2E',
  ilhaBorda: '#3A3A3C',
  text: '#FFFFFF',
  textMuted: '#8E8E93',
  textDim: '#636366',
  gradientStart: '#F97171',
  gradientMid: '#C084FC',
  gradientEnd: '#8B5CF6',
};

/* ============================================================
   Estilos CSS
   ============================================================ */

const demoStyles = `
@keyframes demo-fadeInUp {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}
@keyframes demo-fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}
@keyframes demo-blink {
  0%, 100% { opacity: 1; }
  50% { opacity: 0; }
}
@keyframes demo-typing-dots {
  0%, 20% { opacity: 0.3; }
  50% { opacity: 1; }
  80%, 100% { opacity: 0.3; }
}
@keyframes demo-pulse-border {
  0%, 100% { box-shadow: 0 0 0 0 rgba(249, 113, 113, 0); }
  50% { box-shadow: 0 0 0 3px rgba(249, 113, 113, 0.25); }
}
@keyframes demo-play-pulse {
  0%, 100% { transform: scale(1); box-shadow: 0 0 0 0 rgba(139, 92, 246, 0.4); }
  50% { transform: scale(1.05); box-shadow: 0 0 0 20px rgba(139, 92, 246, 0); }
}
@keyframes demo-play-ring {
  0% { transform: scale(0.8); opacity: 0.6; }
  100% { transform: scale(1.6); opacity: 0; }
}
`;

/* ============================================================
   Dados do grafico de barras - Financeiro
   ============================================================ */

interface BarEntry {
  label: string;
  recebido: number;
  aReceber: number;
  inadimplencia: number;
}

const chartBarsFinanceiro: BarEntry[] = [
  { label: 'Jan', recebido: 320000, aReceber: 40000, inadimplencia: 15000 },
  { label: 'Fev', recebido: 280000, aReceber: 35000, inadimplencia: 12000 },
  { label: 'Mar', recebido: 410000, aReceber: 55000, inadimplencia: 18000 },
  { label: 'Abr', recebido: 370000, aReceber: 48000, inadimplencia: 22000 },
  { label: 'Mai', recebido: 520000, aReceber: 65000, inadimplencia: 20000 },
  { label: 'Jun', recebido: 480000, aReceber: 70000, inadimplencia: 28000 },
  { label: 'Jul', recebido: 560000, aReceber: 60000, inadimplencia: 25000 },
  { label: 'Ago', recebido: 610000, aReceber: 80000, inadimplencia: 30000 },
  { label: 'Set', recebido: 540000, aReceber: 75000, inadimplencia: 35000 },
  { label: 'Out', recebido: 680000, aReceber: 90000, inadimplencia: 28000 },
  { label: 'Nov', recebido: 720000, aReceber: 85000, inadimplencia: 32000 },
  { label: 'Dez', recebido: 750000, aReceber: 95000, inadimplencia: 38000 },
];

const MAX_BAR_VALUE_FIN = 950000;

/* ============================================================
   Dados do grafico de barras - Comercial
   ============================================================ */

interface ComercialBarEntry {
  label: string;
  leads: number;
  agendamentos: number;
  vendas: number;
}

const chartBarsComercial: ComercialBarEntry[] = [
  { label: 'Jan', leads: 85, agendamentos: 58, vendas: 21 },
  { label: 'Fev', leads: 92, agendamentos: 64, vendas: 24 },
  { label: 'Mar', leads: 110, agendamentos: 76, vendas: 28 },
  { label: 'Abr', leads: 98, agendamentos: 68, vendas: 26 },
  { label: 'Mai', leads: 115, agendamentos: 82, vendas: 30 },
  { label: 'Jun', leads: 108, agendamentos: 74, vendas: 27 },
  { label: 'Jul', leads: 120, agendamentos: 86, vendas: 32 },
  { label: 'Ago', leads: 105, agendamentos: 72, vendas: 25 },
  { label: 'Set', leads: 112, agendamentos: 78, vendas: 29 },
  { label: 'Out', leads: 118, agendamentos: 84, vendas: 31 },
  { label: 'Nov', leads: 125, agendamentos: 88, vendas: 34 },
  { label: 'Dez', leads: 130, agendamentos: 90, vendas: 35 },
];

const MAX_BAR_VALUE_COM = 160;

/* ============================================================
   Dados de correlacao - Marketing vs Receita
   ============================================================ */

const correlationData = [
  { label: 'Jan', marketing: 45, receita: 52 },
  { label: 'Fev', marketing: 38, receita: 48 },
  { label: 'Mar', marketing: 62, receita: 55 },
  { label: 'Abr', marketing: 55, receita: 68 },
  { label: 'Mai', marketing: 72, receita: 65 },
  { label: 'Jun', marketing: 68, receita: 78 },
  { label: 'Jul', marketing: 80, receita: 75 },
  { label: 'Ago', marketing: 75, receita: 88 },
  { label: 'Set', marketing: 85, receita: 82 },
  { label: 'Out', marketing: 78, receita: 92 },
  { label: 'Nov', marketing: 90, receita: 85 },
  { label: 'Dez', marketing: 95, receita: 98 },
];

/* ============================================================
   Interfaces de tipos
   ============================================================ */

interface MetricCard {
  label: string;
  value: string;
  count: number;
  media: string;
  color: string;
  borderColor: string;
}

interface KpiItem {
  label: string;
  value: string;
  trend: string;
  up: boolean;
}

interface ChatMessage {
  role: 'assistant' | 'user';
  text: string;
}

interface Choice {
  label: string;
  action: string;
}

type DashboardMode = 'financeiro' | 'comercial' | 'correlacao' | 'insights';

/* ============================================================
   Timings (ms)
   ============================================================ */

const LOADING_DOTS_DURATION = 800;
const FADE_DURATION = 800;

/* ============================================================
   Componente principal
   ============================================================ */

const OrientoDemoAnimation = () => {
  const { t } = useT('demo');

  /* ============================================================
     Dados traduzidos (dependem de t)
     ============================================================ */

  const metricsCardsFinanceiro: MetricCard[] = useMemo(
    () => [
      {
        label: t('metric_received'),
        value: t('metric_received_value'),
        count: 48,
        media: t('metric_received_avg'),
        color: '#16a34a',
        borderColor: '#22c55e',
      },
      {
        label: t('metric_to_receive'),
        value: t('metric_to_receive_value'),
        count: 41,
        media: t('metric_to_receive_avg'),
        color: '#2563eb',
        borderColor: '#3b82f6',
      },
      {
        label: t('metric_overdue'),
        value: t('metric_overdue_value'),
        count: 44,
        media: t('metric_overdue_avg'),
        color: '#dc2626',
        borderColor: '#ef4444',
      },
      {
        label: t('metric_total'),
        value: t('metric_total_value'),
        count: 88,
        media: t('metric_total_avg'),
        color: '#7c3aed',
        borderColor: '#8b5cf6',
      },
    ],
    [t],
  );

  const metricsCardsComercial: MetricCard[] = useMemo(
    () => [
      {
        label: t('metric_leads'),
        value: t('metric_leads_value'),
        count: 0,
        media: t('metric_leads_detail'),
        color: '#2563eb',
        borderColor: '#3b82f6',
      },
      {
        label: t('metric_appointments'),
        value: t('metric_appointments_value'),
        count: 0,
        media: t('metric_appointments_detail'),
        color: '#d97706',
        borderColor: '#f59e0b',
      },
      {
        label: t('metric_sales'),
        value: t('metric_sales_value'),
        count: 0,
        media: t('metric_sales_detail'),
        color: '#16a34a',
        borderColor: '#22c55e',
      },
      {
        label: t('metric_avg_ticket'),
        value: t('metric_avg_ticket_value'),
        count: 0,
        media: t('metric_avg_ticket_detail'),
        color: '#7c3aed',
        borderColor: '#8b5cf6',
      },
    ],
    [t],
  );

  const kpisFinanceiro: KpiItem[] = useMemo(
    () => [
      {
        label: t('kpi_fin_avg_ticket'),
        value: t('kpi_fin_avg_ticket_value'),
        trend: t('kpi_fin_avg_ticket_trend'),
        up: true,
      },
      {
        label: t('kpi_fin_receipt_rate'),
        value: t('kpi_fin_receipt_rate_value'),
        trend: t('kpi_fin_receipt_rate_trend'),
        up: true,
      },
      {
        label: t('kpi_fin_avg_term'),
        value: t('kpi_fin_avg_term_value'),
        trend: t('kpi_fin_avg_term_trend'),
        up: true,
      },
      {
        label: t('kpi_fin_delinquency'),
        value: t('kpi_fin_delinquency_value'),
        trend: t('kpi_fin_delinquency_trend'),
        up: false,
      },
    ],
    [t],
  );

  const kpisComercial: KpiItem[] = useMemo(
    () => [
      {
        label: t('kpi_com_conversion'),
        value: t('kpi_com_conversion_value'),
        trend: t('kpi_com_conversion_trend'),
        up: true,
      },
      {
        label: t('kpi_com_cost_per_lead'),
        value: t('kpi_com_cost_per_lead_value'),
        trend: t('kpi_com_cost_per_lead_trend'),
        up: true,
      },
      { label: t('kpi_com_roi'), value: t('kpi_com_roi_value'), trend: t('kpi_com_roi_trend'), up: true },
      {
        label: t('kpi_com_avg_cycle'),
        value: t('kpi_com_avg_cycle_value'),
        trend: t('kpi_com_avg_cycle_trend'),
        up: true,
      },
    ],
    [t],
  );

  const topDevedores = useMemo(
    () => [
      { nome: t('debtor0_name'), valor: t('debtor0_value'), dias: 47 },
      { nome: t('debtor1_name'), valor: t('debtor1_value'), dias: 35 },
      { nome: t('debtor2_name'), valor: t('debtor2_value'), dias: 28 },
      { nome: t('debtor3_name'), valor: t('debtor3_value'), dias: 22 },
      { nome: t('debtor4_name'), valor: t('debtor4_value'), dias: 15 },
    ],
    [t],
  );

  const topOrigens = useMemo(
    () => [
      { nome: t('source0_name'), leads: '412', conversao: '28%' },
      { nome: t('source1_name'), leads: '318', conversao: '22%' },
      { nome: t('source2_name'), leads: '215', conversao: '41%' },
      { nome: t('source3_name'), leads: '178', conversao: '18%' },
      { nome: t('source4_name'), leads: '124', conversao: '15%' },
    ],
    [t],
  );

  const faixasAtraso = useMemo(
    () => [
      { faixa: t('delinquency_range0'), valor: 'R$ 380k', pct: 20, color: '#f59e0b' },
      { faixa: t('delinquency_range1'), valor: 'R$ 520k', pct: 28, color: '#f97316' },
      { faixa: t('delinquency_range2'), valor: 'R$ 610k', pct: 32, color: '#ef4444' },
      { faixa: t('delinquency_range3'), valor: 'R$ 381k', pct: 20, color: '#dc2626' },
    ],
    [t],
  );

  const recomendacoes = useMemo(
    () => [
      {
        icon: 'check' as const,
        color: '#22c55e',
        titulo: t('recommendation0_title'),
        descricao: t('recommendation0_desc'),
      },
      {
        icon: 'warning' as const,
        color: '#f59e0b',
        titulo: t('recommendation1_title'),
        descricao: t('recommendation1_desc'),
      },
      {
        icon: 'arrow' as const,
        color: '#3b82f6',
        titulo: t('recommendation2_title'),
        descricao: t('recommendation2_desc'),
      },
    ],
    [t],
  );

  const projecaoData = useMemo(
    () => [
      { mes: 'Jan/26', projetado: 'R$ 820k', variacao: '+9.3%' },
      { mes: 'Fev/26', projetado: 'R$ 790k', variacao: '-3.7%' },
      { mes: 'Mar/26', projetado: 'R$ 880k', variacao: '+11.4%' },
      { mes: 'Abr/26', projetado: 'R$ 850k', variacao: '-3.4%' },
    ],
    [],
  );

  const despesasCentroCusto = useMemo(
    () => [
      { centro: t('cost_center_production'), valor: 'R$ 4.2M', pct: 35, color: '#3b82f6' },
      { centro: t('cost_center_sales'), valor: 'R$ 3.1M', pct: 26, color: '#f59e0b' },
      { centro: t('cost_center_admin'), valor: 'R$ 2.8M', pct: 23, color: '#8b5cf6' },
      { centro: t('cost_center_taxes'), valor: 'R$ 1.9M', pct: 16, color: '#ef4444' },
    ],
    [t],
  );

  const funilDetalhado = useMemo(
    () => [
      { etapa: t('funnel_leads'), qtd: 1247, pct: 100, color: '#3b82f6' },
      { etapa: t('funnel_responded'), qtd: 1058, pct: 85, color: '#6366f1' },
      { etapa: t('funnel_scheduled'), qtd: 834, pct: 67, color: '#8b5cf6' },
      { etapa: t('funnel_attended'), qtd: 625, pct: 50, color: '#a855f7' },
      { etapa: t('funnel_sales'), qtd: 312, pct: 25, color: '#22c55e' },
    ],
    [t],
  );

  const topAvaliadores = useMemo(
    () => [
      { nome: t('evaluator0_name'), vendas: 89, ticket: 'R$ 82k', conversao: '31%' },
      { nome: t('evaluator1_name'), vendas: 76, ticket: 'R$ 91k', conversao: '28%' },
      { nome: t('evaluator2_name'), vendas: 65, ticket: 'R$ 74k', conversao: '24%' },
      { nome: t('evaluator3_name'), vendas: 52, ticket: 'R$ 68k', conversao: '22%' },
      { nome: t('evaluator4_name'), vendas: 30, ticket: 'R$ 55k', conversao: '18%' },
    ],
    [t],
  );

  // Play
  const [showPlayButton, setShowPlayButton] = useState(true);
  const [playFading, setPlayFading] = useState(false);

  // Chat
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [showLoadingDots, setShowLoadingDots] = useState(false);

  // Escolhas interativas
  const [choices, setChoices] = useState<Choice[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);

  // Dashboard - visibilidade geral
  const [showDashboard, setShowDashboard] = useState(false);

  // Mobile: toggle entre chat e dashboard
  const [mobileView, setMobileView] = useState<'chat' | 'dashboard'>('chat');

  // Dashboard - estados globais
  const [showFilters, setShowFilters] = useState(false);
  const [showTabs, setShowTabs] = useState(false);
  const [visibleCards, setVisibleCards] = useState<number[]>([]);
  const [showChartTitle, setShowChartTitle] = useState(false);
  const [visibleBars, setVisibleBars] = useState<number[]>([]);
  const [highlightAtrasado, setHighlightAtrasado] = useState(false);
  const [showTable, setShowTable] = useState(false);
  const [showKpis, setShowKpis] = useState(false);

  // Dashboard - modos e estados extras
  const [dashboardMode, setDashboardMode] = useState<DashboardMode>('financeiro');
  const [showFaixaAtraso, setShowFaixaAtraso] = useState(false);
  const [showInsightBanner, setShowInsightBanner] = useState(false);
  const [showInsightCards, setShowInsightCards] = useState(false);
  const [showProjecao, setShowProjecao] = useState(false);
  const [showDespesas, setShowDespesas] = useState(false);
  const [showFunil, setShowFunil] = useState(false);
  const [showAvaliadores, setShowAvaliadores] = useState(false);
  const [highlightOrigens, setHighlightOrigens] = useState(false);

  // Tabs explorados (controla quais tabs aparecem)
  const [exploredTabs, setExploredTabs] = useState<Set<string>>(new Set());
  const [showCorrelacaoTab, setShowCorrelacaoTab] = useState(false);

  // Sub-tabs de deep-dive (segunda linha de navegacao)
  const [activeSubTab, setActiveSubTab] = useState<string>('geral');
  const [availableSubTabs, setAvailableSubTabs] = useState<string[]>([]);

  // Transicao suave entre modos
  const [dashboardOpacity, setDashboardOpacity] = useState(1);

  // Fade global
  const [globalOpacity, setGlobalOpacity] = useState(1);

  // Refs
  const timeoutsRef = useRef<ReturnType<typeof setTimeout>[]>([]);
  const isVisibleRef = useRef(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const handlePlayRef = useRef<() => void>(() => {});
  const showPlayButtonRef = useRef(true);

  const clearAllTimeouts = useCallback(() => {
    timeoutsRef.current.forEach(clearTimeout);
    timeoutsRef.current = [];
  }, []);

  const schedule = useCallback((fn: () => void, delay: number) => {
    const id = setTimeout(fn, delay);
    timeoutsRef.current.push(id);
    return id;
  }, []);

  useEffect(() => {
    // Scroll interno do chat desktop
    const el = messagesEndRef.current?.parentElement;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages, showLoadingDots, choices]);

  /* ============================================================
     Helpers de mensagem
     ============================================================ */

  const addUserMessage = useCallback((text: string) => {
    setMessages((prev) => [...prev, { role: 'user', text }]);
  }, []);

  const addAssistantMessage = useCallback((text: string) => {
    setMessages((prev) => [...prev, { role: 'assistant', text }]);
  }, []);

  /* ============================================================
     Transicao de dashboard (fade out -> troca modo -> fade in)
     ============================================================ */

  const transitionDashboard = useCallback(
    (newMode: DashboardMode, setupFn: () => void) => {
      setDashboardOpacity(0);
      schedule(() => {
        // Reset estados visuais do dashboard
        setVisibleCards([]);
        setShowChartTitle(false);
        setVisibleBars([]);
        setShowKpis(false);
        setShowTable(false);
        setHighlightAtrasado(false);
        setShowFaixaAtraso(false);
        setShowInsightBanner(false);
        setShowInsightCards(false);
        setShowProjecao(false);
        setShowDespesas(false);
        setShowFunil(false);
        setShowAvaliadores(false);
        setHighlightOrigens(false);
        // Reset sub-tab para geral (mas nao limpa availableSubTabs para persistir)
        setActiveSubTab('geral');
        // Troca modo
        setDashboardMode(newMode);
        // Setup especifico do modo
        setupFn();
        // Fade in
        schedule(() => setDashboardOpacity(1), 50);
      }, 400);
    },
    [schedule],
  );

  /* ============================================================
     Construir dashboard financeiro (stagger build)
     ============================================================ */

  const buildFinanceiroDashboard = useCallback(() => {
    const td = 0;
    schedule(() => setShowDashboard(true), td + 50);
    schedule(() => setShowFilters(true), td + 100);
    schedule(() => setShowTabs(true), td + 200);
    schedule(() => setVisibleCards([0, 1, 2, 3]), td + 400);
    schedule(() => setShowKpis(true), td + 600);
    schedule(() => setShowChartTitle(true), td + 700);
    chartBarsFinanceiro.forEach((_, i) => {
      schedule(() => setVisibleBars((prev) => [...prev, i]), td + 800 + i * 50);
    });
    schedule(() => setShowTable(true), td + 1500);
  }, [schedule]);

  /* ============================================================
     Construir dashboard comercial (stagger build)
     ============================================================ */

  const buildComercialDashboard = useCallback(() => {
    schedule(() => setVisibleCards([0, 1, 2, 3]), 200);
    schedule(() => setShowKpis(true), 400);
    schedule(() => setShowChartTitle(true), 500);
    chartBarsComercial.forEach((_, i) => {
      schedule(() => setVisibleBars((prev) => [...prev, i]), 600 + i * 50);
    });
    schedule(() => setShowTable(true), 1300);
  }, [schedule]);

  /* ============================================================
     Reset completo
     ============================================================ */

  const resetState = useCallback(() => {
    setMessages([]);
    setShowLoadingDots(false);
    setChoices([]);
    setIsProcessing(false);
    setShowDashboard(false);
    setShowFilters(false);
    setShowTabs(false);
    setVisibleCards([]);
    setShowChartTitle(false);
    setVisibleBars([]);
    setHighlightAtrasado(false);
    setShowTable(false);
    setShowKpis(false);
    setDashboardMode('financeiro');
    setShowFaixaAtraso(false);
    setShowInsightBanner(false);
    setShowInsightCards(false);
    setShowProjecao(false);
    setShowDespesas(false);
    setShowFunil(false);
    setShowAvaliadores(false);
    setHighlightOrigens(false);
    setExploredTabs(new Set());
    setShowCorrelacaoTab(false);
    setActiveSubTab('geral');
    setAvailableSubTabs([]);
    setDashboardOpacity(1);
    setGlobalOpacity(1);
    setMobileView('chat');
  }, []);

  /* ============================================================
     handleChoice - funcao principal de interacao
     ============================================================ */

  const handleChoice = useCallback(
    (action: string, label: string) => {
      if (isProcessing) return;
      setIsProcessing(true);

      // 1. Esconde choices imediatamente
      setChoices([]);

      // 2. Adiciona mensagem do usuario
      addUserMessage(label);

      // 3. Mostra loading dots
      schedule(() => {
        setShowLoadingDots(true);

        // 4. Apos loading, processa a acao
        schedule(() => {
          setShowLoadingDots(false);

          switch (action) {
            /* ========== AUMENTAR RECEITA ========== */
            case 'aumentar_receita': {
              addAssistantMessage(t('msg_building_financial'));
              setExploredTabs((prev) => new Set(prev).add('financeiro'));
              setDashboardMode('financeiro');
              setActiveSubTab('geral');
              buildFinanceiroDashboard();

              schedule(() => {
                addAssistantMessage(t('msg_revenue_summary'));
                schedule(() => {
                  setChoices([
                    { label: t('choice_analyze_delinquency'), action: 'analisar_inadimplencia' },
                    { label: t('choice_revenue_projection'), action: 'projecao_receita' },
                    { label: t('choice_avg_ticket_evaluator'), action: 'top_avaliadores' },
                    { label: t('choice_correlate_marketing'), action: 'correlacionar' },
                  ]);
                  setIsProcessing(false);
                }, 400);
              }, 1800);
              break;
            }

            /* ========== REDUZIR CUSTOS ========== */
            case 'reduzir_custos': {
              addAssistantMessage(t('msg_cost_analysis'));
              setExploredTabs((prev) => new Set(prev).add('financeiro'));
              setDashboardMode('financeiro');
              setActiveSubTab('geral');
              buildFinanceiroDashboard();

              schedule(() => {
                addAssistantMessage(t('msg_cost_summary'));
                schedule(() => {
                  setChoices([
                    { label: t('choice_expenses_by_area'), action: 'despesas_area' },
                    { label: t('choice_cost_per_lead'), action: 'analisar_origens' },
                    { label: t('choice_revenue_projection'), action: 'projecao_receita' },
                    { label: t('choice_generate_recommendations'), action: 'gerar_recomendacoes' },
                  ]);
                  setIsProcessing(false);
                }, 400);
              }, 1800);
              break;
            }

            /* ========== ENTENDER FUNIL ========== */
            case 'entender_funil': {
              addAssistantMessage(t('msg_loading_commercial'));
              setExploredTabs((prev) => new Set(prev).add('comercial'));
              setActiveSubTab('geral');

              if (showDashboard) {
                transitionDashboard('comercial', () => {
                  buildComercialDashboard();
                });
              } else {
                setDashboardMode('comercial');
                schedule(() => setShowDashboard(true), 50);
                schedule(() => setShowFilters(true), 100);
                schedule(() => setShowTabs(true), 200);
                buildComercialDashboard();
              }

              schedule(() => {
                addAssistantMessage(t('msg_commercial_summary'));
                schedule(() => {
                  setChoices([
                    { label: t('choice_detailed_funnel'), action: 'funil_detalhado' },
                    { label: t('choice_top_lead_sources'), action: 'analisar_origens' },
                    { label: t('choice_no_show_rate'), action: 'analisar_inadimplencia' },
                    { label: t('choice_top_evaluators'), action: 'top_avaliadores' },
                  ]);
                  setIsProcessing(false);
                }, 400);
              }, 1800);
              break;
            }

            /* ========== DASHBOARD FINANCEIRO ========== */
            case 'dashboard_financeiro': {
              addAssistantMessage(t('msg_building_financial_dashboard'));
              setExploredTabs((prev) => new Set(prev).add('financeiro'));
              setDashboardMode('financeiro');
              setActiveSubTab('geral');
              buildFinanceiroDashboard();

              schedule(() => {
                addAssistantMessage(t('msg_financial_dashboard_summary'));
                schedule(() => {
                  setChoices([
                    { label: t('choice_analyze_delinquency'), action: 'analisar_inadimplencia' },
                    { label: t('choice_revenue_projection'), action: 'projecao_receita' },
                    { label: t('choice_expenses_by_area'), action: 'despesas_area' },
                    { label: t('choice_go_to_commercial'), action: 'ver_comercial' },
                  ]);
                  setIsProcessing(false);
                }, 400);
              }, 1800);
              break;
            }

            /* ========== DASHBOARD COMERCIAL ========== */
            case 'dashboard_comercial': {
              addAssistantMessage(t('msg_loading_commercial_dashboard'));
              setExploredTabs((prev) => new Set(prev).add('comercial'));
              setActiveSubTab('geral');

              if (showDashboard) {
                transitionDashboard('comercial', () => {
                  buildComercialDashboard();
                });
              } else {
                setDashboardMode('comercial');
                schedule(() => setShowDashboard(true), 50);
                schedule(() => setShowFilters(true), 100);
                schedule(() => setShowTabs(true), 200);
                buildComercialDashboard();
              }

              schedule(() => {
                addAssistantMessage(t('msg_commercial_dashboard_summary'));
                schedule(() => {
                  setChoices([
                    { label: t('choice_analyze_sources'), action: 'analisar_origens' },
                    { label: t('choice_detailed_funnel'), action: 'funil_detalhado' },
                    { label: t('choice_top_evaluators'), action: 'top_avaliadores' },
                    { label: t('choice_go_to_financial'), action: 'ver_financeiro' },
                  ]);
                  setIsProcessing(false);
                }, 400);
              }, 1800);
              break;
            }

            /* ========== ANALISAR INADIMPLENCIA ========== */
            case 'analisar_inadimplencia': {
              addAssistantMessage(t('msg_analyzing_delinquency'));
              schedule(() => setHighlightAtrasado(true), 200);
              schedule(() => {
                setShowFaixaAtraso(true);
                setAvailableSubTabs((prev) => (prev.includes('inadimplencia') ? prev : [...prev, 'inadimplencia']));
                setActiveSubTab('inadimplencia');
              }, 500);

              schedule(() => {
                addAssistantMessage(t('msg_delinquency_summary'));
                schedule(() => {
                  setChoices([
                    { label: t('choice_revenue_projection'), action: 'projecao_receita' },
                    { label: t('choice_expenses_by_area'), action: 'despesas_area' },
                    { label: t('choice_correlate_areas'), action: 'correlacionar' },
                    { label: t('choice_generate_recommendations'), action: 'gerar_recomendacoes' },
                  ]);
                  setIsProcessing(false);
                }, 400);
              }, 1200);
              break;
            }

            /* ========== PROJECAO DE RECEITA ========== */
            case 'projecao_receita': {
              addAssistantMessage(t('msg_calculating_projection'));
              schedule(() => {
                setShowProjecao(true);
                setAvailableSubTabs((prev) => (prev.includes('projecao') ? prev : [...prev, 'projecao']));
                setActiveSubTab('projecao');
              }, 400);

              schedule(() => {
                addAssistantMessage(t('msg_projection_summary'));
                schedule(() => {
                  setChoices([
                    { label: t('choice_analyze_delinquency'), action: 'analisar_inadimplencia' },
                    { label: t('choice_expenses_by_area'), action: 'despesas_area' },
                    { label: t('choice_correlate_areas'), action: 'correlacionar' },
                    { label: t('choice_generate_recommendations'), action: 'gerar_recomendacoes' },
                  ]);
                  setIsProcessing(false);
                }, 400);
              }, 1000);
              break;
            }

            /* ========== DESPESAS POR AREA ========== */
            case 'despesas_area': {
              addAssistantMessage(t('msg_analyzing_costs'));
              schedule(() => {
                setShowDespesas(true);
                setAvailableSubTabs((prev) => (prev.includes('despesas') ? prev : [...prev, 'despesas']));
                setActiveSubTab('despesas');
              }, 400);

              schedule(() => {
                addAssistantMessage(t('msg_costs_summary'));
                schedule(() => {
                  setChoices([
                    { label: t('choice_revenue_projection'), action: 'projecao_receita' },
                    { label: t('choice_correlate_areas'), action: 'correlacionar' },
                    { label: t('choice_go_to_commercial'), action: 'ver_comercial' },
                    { label: t('choice_generate_recommendations'), action: 'gerar_recomendacoes' },
                  ]);
                  setIsProcessing(false);
                }, 400);
              }, 1000);
              break;
            }

            /* ========== VER COMERCIAL ========== */
            case 'ver_comercial': {
              addAssistantMessage(t('msg_loading_commercial_panel'));
              setExploredTabs((prev) => new Set(prev).add('comercial'));
              transitionDashboard('comercial', () => {
                buildComercialDashboard();
              });

              schedule(() => {
                addAssistantMessage(t('msg_commercial_panel_summary'));
                schedule(() => {
                  setChoices([
                    { label: t('choice_analyze_sources'), action: 'analisar_origens' },
                    { label: t('choice_detailed_funnel'), action: 'funil_detalhado' },
                    { label: t('choice_top_evaluators'), action: 'top_avaliadores' },
                    { label: t('choice_correlate_areas'), action: 'correlacionar' },
                  ]);
                  setIsProcessing(false);
                }, 400);
              }, 1800);
              break;
            }

            /* ========== ANALISAR ORIGENS ========== */
            case 'analisar_origens': {
              addAssistantMessage(t('msg_analyzing_sources'));
              // Esconde grafico e KPIs para focar na tabela
              schedule(() => {
                setShowChartTitle(false);
                setVisibleBars([]);
                setShowKpis(false);
              }, 100);
              // Mostra tabela com highlight pulsante
              schedule(() => {
                setShowTable(true);
                setHighlightOrigens(true);
              }, 500);
              // Reconstroi grafico apos destaque
              schedule(() => {
                setShowChartTitle(true);
                setShowKpis(true);
                chartBarsComercial.forEach((_, i) => {
                  schedule(() => setVisibleBars((prev) => [...prev, i]), i * 40);
                });
              }, 900);

              schedule(() => {
                addAssistantMessage(t('msg_sources_summary'));
                schedule(() => {
                  setChoices([
                    { label: t('choice_detailed_funnel'), action: 'funil_detalhado' },
                    { label: t('choice_top_evaluators'), action: 'top_avaliadores' },
                    { label: t('choice_correlate_areas'), action: 'correlacionar' },
                    { label: t('choice_generate_recommendations'), action: 'gerar_recomendacoes' },
                  ]);
                  setIsProcessing(false);
                }, 400);
              }, 1000);
              break;
            }

            /* ========== FUNIL DETALHADO ========== */
            case 'funil_detalhado': {
              addAssistantMessage(t('msg_detailing_funnel'));
              schedule(() => {
                setShowFunil(true);
                setAvailableSubTabs((prev) => (prev.includes('funil') ? prev : [...prev, 'funil']));
                setActiveSubTab('funil');
              }, 400);

              schedule(() => {
                addAssistantMessage(t('msg_funnel_summary'));
                schedule(() => {
                  setChoices([
                    { label: t('choice_top_evaluators'), action: 'top_avaliadores' },
                    { label: t('choice_analyze_sources'), action: 'analisar_origens' },
                    { label: t('choice_correlate_areas'), action: 'correlacionar' },
                    { label: t('choice_generate_recommendations'), action: 'gerar_recomendacoes' },
                  ]);
                  setIsProcessing(false);
                }, 400);
              }, 1200);
              break;
            }

            /* ========== TOP AVALIADORES ========== */
            case 'top_avaliadores': {
              addAssistantMessage(t('msg_analyzing_evaluators'));
              schedule(() => {
                setShowAvaliadores(true);
                setAvailableSubTabs((prev) => (prev.includes('avaliadores') ? prev : [...prev, 'avaliadores']));
                setActiveSubTab('avaliadores');
              }, 400);

              schedule(() => {
                addAssistantMessage(t('msg_evaluators_summary'));
                schedule(() => {
                  setChoices([
                    { label: t('choice_detailed_funnel'), action: 'funil_detalhado' },
                    { label: t('choice_go_to_financial'), action: 'ver_financeiro' },
                    { label: t('choice_correlate_areas'), action: 'correlacionar' },
                    { label: t('choice_generate_recommendations'), action: 'gerar_recomendacoes' },
                  ]);
                  setIsProcessing(false);
                }, 400);
              }, 1000);
              break;
            }

            /* ========== VER FINANCEIRO ========== */
            case 'ver_financeiro': {
              addAssistantMessage(t('msg_financial_panel'));
              setExploredTabs((prev) => new Set(prev).add('financeiro'));
              transitionDashboard('financeiro', () => {
                buildFinanceiroDashboard();
              });

              schedule(() => {
                addAssistantMessage(t('msg_financial_panel_summary'));
                schedule(() => {
                  setChoices([
                    { label: t('choice_analyze_delinquency'), action: 'analisar_inadimplencia' },
                    { label: t('choice_revenue_projection'), action: 'projecao_receita' },
                    { label: t('choice_expenses_by_area'), action: 'despesas_area' },
                    { label: t('choice_correlate_areas'), action: 'correlacionar' },
                  ]);
                  setIsProcessing(false);
                }, 400);
              }, 1800);
              break;
            }

            /* ========== CORRELACAO ========== */
            case 'correlacionar': {
              addAssistantMessage(t('msg_calculating_correlations'));
              setShowCorrelacaoTab(true);
              setExploredTabs((prev) => {
                const next = new Set(prev);
                next.add('financeiro');
                next.add('comercial');
                return next;
              });

              transitionDashboard('correlacao', () => {
                schedule(() => setShowInsightBanner(true), 200);
                schedule(() => setShowChartTitle(true), 400);
                correlationData.forEach((_, i) => {
                  schedule(() => setVisibleBars((prev) => [...prev, i]), 500 + i * 50);
                });
              });

              schedule(() => {
                addAssistantMessage(t('msg_correlations_summary'));
                schedule(() => {
                  setChoices([
                    { label: t('choice_go_to_financial'), action: 'ver_financeiro' },
                    { label: t('choice_go_to_commercial'), action: 'ver_comercial' },
                    { label: t('choice_generate_recommendations'), action: 'gerar_recomendacoes' },
                  ]);
                  setIsProcessing(false);
                }, 400);
              }, 2000);
              break;
            }

            /* ========== RECOMENDACOES ========== */
            case 'gerar_recomendacoes': {
              addAssistantMessage(t('msg_compiling_insights'));

              transitionDashboard('insights', () => {
                schedule(() => setShowInsightCards(true), 300);
              });

              schedule(() => {
                addAssistantMessage(t('msg_insights_summary'));
                schedule(() => {
                  setChoices([
                    { label: t('choice_back_to_financial'), action: 'ver_financeiro' },
                    { label: t('choice_back_to_commercial'), action: 'ver_comercial' },
                    { label: t('choice_restart'), action: 'recomecar' },
                  ]);
                  setIsProcessing(false);
                }, 400);
              }, 1500);
              break;
            }

            /* ========== RECOMECAR ========== */
            case 'recomecar': {
              clearAllTimeouts();
              resetState();

              schedule(() => {
                setMessages([{ role: 'assistant', text: t('welcome_message') }]);
                schedule(() => {
                  setChoices([
                    { label: t('choice_increase_revenue'), action: 'aumentar_receita' },
                    { label: t('choice_reduce_costs'), action: 'reduzir_custos' },
                    { label: t('choice_understand_funnel'), action: 'entender_funil' },
                  ]);
                  setIsProcessing(false);
                }, 300);
              }, 200);
              break;
            }

            default: {
              setIsProcessing(false);
              break;
            }
          }
        }, LOADING_DOTS_DURATION);
      }, 100);
    },
    [
      isProcessing,
      addUserMessage,
      addAssistantMessage,
      schedule,
      showDashboard,
      transitionDashboard,
      buildFinanceiroDashboard,
      buildComercialDashboard,
      clearAllTimeouts,
      resetState,
      t,
    ],
  );

  /* ============================================================
     Handler do botao play
     ============================================================ */

  const handlePlay = useCallback(() => {
    setPlayFading(true);
    setTimeout(() => {
      setShowPlayButton(false);
      setPlayFading(false);

      // Inicia com boas-vindas
      schedule(() => {
        setMessages([{ role: 'assistant', text: t('welcome_message') }]);
        schedule(() => {
          setChoices([
            { label: t('choice_increase_revenue'), action: 'aumentar_receita' },
            { label: t('choice_reduce_costs'), action: 'reduzir_custos' },
            { label: t('choice_understand_funnel'), action: 'entender_funil' },
          ]);
        }, 600);
      }, 200);
    }, 500);
  }, [schedule, t]);

  /* ============================================================
     IntersectionObserver - reseta quando sai da viewport
     ============================================================ */

  // Sincronizar refs para uso no observer (evita re-criar observer)
  handlePlayRef.current = handlePlay;
  showPlayButtonRef.current = showPlayButton;

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        const wasVisible = isVisibleRef.current;
        isVisibleRef.current = entry.isIntersecting;

        if (entry.isIntersecting && !wasVisible) {
          // Mobile: auto-play quando entra na viewport (chat esta hidden)
          const isMobile = window.innerWidth < 768;
          if (isMobile && showPlayButtonRef.current) {
            handlePlayRef.current();
          }
        }

        if (!entry.isIntersecting && wasVisible) {
          clearAllTimeouts();
          resetState();
          setShowPlayButton(true);
          setPlayFading(false);
        }
      },
      { threshold: 0.15 },
    );
    observer.observe(el);

    return () => {
      observer.disconnect();
      clearAllTimeouts();
    };
  }, [clearAllTimeouts, resetState]);

  /* ============================================================
     Helpers de render
     ============================================================ */

  // Definicoes de sub-tabs por modo
  const subTabDefinitions: Record<string, { id: string; label: string }[]> = {
    financeiro: [
      { id: 'geral', label: t('subtab_general') },
      { id: 'inadimplencia', label: t('subtab_delinquency') },
      { id: 'projecao', label: t('subtab_projection') },
      { id: 'despesas', label: t('subtab_expenses') },
    ],
    comercial: [
      { id: 'geral', label: t('subtab_general') },
      { id: 'funil', label: t('subtab_funnel') },
      { id: 'avaliadores', label: t('subtab_evaluators') },
    ],
  };

  // Sub-tabs visiveis para o modo atual (geral + exploradas)
  const subTabsToShow = (subTabDefinitions[dashboardMode] || []).filter(
    (tab) => tab.id === 'geral' || availableSubTabs.includes(tab.id),
  );

  // Cards de metricas ativos dependem do modo
  const activeMetricCards =
    dashboardMode === 'comercial' || dashboardMode === 'correlacao' || dashboardMode === 'insights'
      ? metricsCardsComercial
      : metricsCardsFinanceiro;

  // KPIs ativos
  const activeKpis = dashboardMode === 'comercial' || dashboardMode === 'correlacao' ? kpisComercial : kpisFinanceiro;

  // Titulo do header direito
  const headerTitle =
    dashboardMode === 'financeiro'
      ? t('dashboard_header_financial')
      : dashboardMode === 'comercial'
        ? t('dashboard_header_commercial')
        : dashboardMode === 'correlacao'
          ? t('dashboard_header_correlation')
          : t('dashboard_header_insights');

  // Cor do dot no header
  const headerDotColor =
    dashboardMode === 'financeiro'
      ? CORES.gradientStart
      : dashboardMode === 'comercial'
        ? '#3b82f6'
        : dashboardMode === 'correlacao'
          ? CORES.gradientMid
          : '#22c55e';

  // Tabs visiveis
  const visibleTabsList: { id: string; label: string; gradient: string }[] = [];
  if (exploredTabs.has('financeiro')) {
    visibleTabsList.push({
      id: 'financeiro',
      label: t('tab_financial'),
      gradient: `linear-gradient(135deg, ${CORES.gradientStart}, ${CORES.gradientEnd})`,
    });
  }
  if (exploredTabs.has('comercial')) {
    visibleTabsList.push({
      id: 'comercial',
      label: t('tab_commercial'),
      gradient: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
    });
  }
  if (showCorrelacaoTab) {
    visibleTabsList.push({
      id: 'correlacao',
      label: t('tab_correlation'),
      gradient: `linear-gradient(135deg, ${CORES.gradientMid}, ${CORES.gradientEnd})`,
    });
  }

  // Tab ativa atual
  const currentTabId = dashboardMode === 'insights' ? '' : dashboardMode;

  /* ============================================================
     Render dos choice buttons
     ============================================================ */

  const renderChoices = (extraClass?: string) => {
    if (choices.length === 0 || isProcessing) return null;
    return (
      <div
        className={`flex flex-wrap gap-1.5 mt-2 ${extraClass || ''}`}
        style={{ animation: 'demo-fadeInUp 0.3s ease-out' }}
      >
        {choices.map((c) => (
          <button
            key={c.action}
            onClick={(e) => {
              e.stopPropagation();
              handleChoice(c.action, c.label);
            }}
            className="px-3 py-1.5 rounded-full text-[10px] font-medium cursor-pointer"
            style={{
              border: `1px solid ${CORES.gradientMid}60`,
              color: CORES.gradientMid,
              backgroundColor: `${CORES.gradientEnd}15`,
              transition: 'all 0.2s ease',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = `${CORES.gradientEnd}30`;
              e.currentTarget.style.borderColor = CORES.gradientMid;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = `${CORES.gradientEnd}15`;
              e.currentTarget.style.borderColor = `${CORES.gradientMid}60`;
            }}
          >
            {c.label}
          </button>
        ))}
      </div>
    );
  };

  /* ============================================================
     Render
     ============================================================ */

  return (
    <>
      <style>{demoStyles}</style>
      <section id="demo" className="relative pb-16 md:pb-24 overflow-visible z-10">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          {/* Titulo da secao */}
          <div className="text-center mb-8 md:mb-12">
            <h2
              className="font-aldrich tracking-[-0.5px] text-[#061b31]"
              style={{ fontSize: 'clamp(24px, 3.5vw, 36px)' }}
            >
              {t('section_title')}
            </h2>
          </div>

          {/* Frame - phone no mobile, iPad no desktop */}
          <div
            ref={containerRef}
            className="mx-auto max-w-[320px] md:max-w-[960px] rounded-2xl md:rounded-2xl p-0 md:p-[12px] relative overflow-hidden"
            style={{
              backgroundColor: CORES.background,
              boxShadow: '0 8px 30px rgba(0,0,0,0.2)',
            }}
          >
            {/* Borda sutil com gradiente - desktop only */}
            <div
              className="absolute inset-0 rounded-2xl pointer-events-none hidden md:block"
              style={{
                background: `linear-gradient(135deg, ${CORES.gradientStart}15, transparent 40%, ${CORES.gradientEnd}10)`,
              }}
            />

            {/* ============================================================
                OVERLAY PLAY BUTTON
                ============================================================ */}
            {showPlayButton && (
              <div
                className="absolute inset-0 z-30 flex flex-col items-center justify-center cursor-pointer rounded-2xl"
                style={{
                  backgroundColor: 'rgba(0, 0, 0, 0.6)',
                  backdropFilter: 'blur(8px)',
                  opacity: playFading ? 0 : 1,
                  transition: 'opacity 0.5s ease-out',
                }}
                onClick={handlePlay}
              >
                <button
                  className="group inline-flex items-center gap-2 text-[15px] font-normal text-white rounded-[4px] px-5 py-2.5 transition-opacity hover:opacity-90"
                  style={{
                    background: 'linear-gradient(to right, #6E71F9, #8B5CF6, #7C3AED)',
                  }}
                >
                  {t('play_button')}
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    className="transition-transform group-hover:translate-x-0.5"
                  >
                    <path d="M9 18l6-6-6-6" />
                  </svg>
                </button>
              </div>
            )}

            {/* ============================================================
                TELA INTERNA - ILHAS
                ============================================================ */}
            <div
              className="relative flex gap-2 md:gap-3 h-[600px] md:h-[660px]"
              style={{
                opacity: globalOpacity,
                transition: `opacity ${FADE_DURATION}ms ease-out`,
              }}
            >
              {/* ====================================================
                    ILHA ESQUERDA - Chat
                    Mobile: visivel quando mobileView='chat'
                    Desktop: sempre visivel
                    ==================================================== */}
              <div
                className={`${mobileView === 'chat' ? 'flex' : 'hidden'} md:flex flex-col w-full md:w-[30%] md:min-w-[250px] md:max-w-[290px] rounded-2xl overflow-hidden`}
                style={{
                  backgroundColor: CORES.ilha,
                  border: `1px solid ${CORES.ilhaBorda}`,
                }}
              >
                {/* Header "oriento" */}
                <div
                  className="flex items-center justify-between px-4 py-3"
                  style={{ borderBottom: `1px solid ${CORES.ilhaBorda}` }}
                >
                  <span className="font-aldrich text-[18px] tracking-[-0.5px]" style={{ color: CORES.text }}>
                    {t('chat_header')}
                  </span>
                  <div className="flex items-center gap-1.5">
                    {/* Desktop: icones decorativos */}
                    <div
                      className="hidden md:flex w-7 h-7 rounded-lg items-center justify-center"
                      style={{ color: CORES.textMuted }}
                    >
                      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <circle cx="11" cy="11" r="8" />
                        <path d="M21 21l-4.35-4.35" />
                      </svg>
                    </div>
                    <div
                      className="hidden md:flex w-7 h-7 rounded-lg items-center justify-center"
                      style={{ color: CORES.textMuted }}
                    >
                      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9" />
                        <path d="M13.73 21a2 2 0 01-3.46 0" />
                      </svg>
                    </div>
                    {/* Mobile: seta para ir ao dashboard */}
                    {showDashboard && (
                      <button
                        className="md:hidden w-8 h-8 rounded-lg flex items-center justify-center transition-all active:scale-90"
                        style={{
                          background: `linear-gradient(135deg, ${CORES.gradientStart}30, ${CORES.gradientEnd}30)`,
                          border: `1px solid ${CORES.gradientEnd}50`,
                        }}
                        onClick={() => setMobileView('dashboard')}
                      >
                        <svg
                          width="16"
                          height="16"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke={CORES.gradientMid}
                          strokeWidth="2.5"
                        >
                          <rect x="3" y="3" width="7" height="7" rx="1" />
                          <rect x="14" y="3" width="7" height="7" rx="1" />
                          <rect x="3" y="14" width="7" height="7" rx="1" />
                          <rect x="14" y="14" width="7" height="7" rx="1" />
                        </svg>
                      </button>
                    )}
                  </div>
                </div>

                {/* Sub-header */}
                <div
                  className="flex items-center justify-between px-4 py-2"
                  style={{ borderBottom: `1px solid ${CORES.ilhaBorda}` }}
                >
                  <div className="text-[12px]" style={{ color: CORES.textMuted }}>
                    {t('chat_new_conversation')}
                  </div>
                  <div className="flex items-center gap-1">
                    <div
                      className="w-6 h-6 rounded flex items-center justify-center"
                      style={{ color: CORES.textMuted }}
                    >
                      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <circle cx="12" cy="12" r="10" />
                        <path d="M12 6v6l4 2" />
                      </svg>
                    </div>
                    <div
                      className="w-6 h-6 rounded flex items-center justify-center"
                      style={{ color: CORES.textMuted }}
                    >
                      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M12 5v14M5 12h14" />
                      </svg>
                    </div>
                  </div>
                </div>

                {/* Area de mensagens */}
                <div className="flex-1 px-3 py-3 overflow-hidden flex flex-col">
                  <div className="flex-1 overflow-y-auto space-y-3" style={{ scrollbarWidth: 'none' }}>
                    {messages.map((msg, i) => (
                      <div
                        key={i}
                        className={msg.role === 'user' ? 'flex justify-end' : ''}
                        style={{ animation: 'demo-fadeInUp 0.4s ease-out' }}
                      >
                        <div
                          className="rounded-2xl px-3.5 py-2 text-[12px] leading-[1.55]"
                          style={
                            msg.role === 'assistant'
                              ? {
                                  backgroundColor: CORES.ilhaHover,
                                  color: CORES.text,
                                  borderTopLeftRadius: '4px',
                                  maxWidth: '220px',
                                }
                              : {
                                  background: `linear-gradient(135deg, ${CORES.gradientEnd}, ${CORES.gradientMid})`,
                                  color: CORES.text,
                                  borderTopRightRadius: '4px',
                                  maxWidth: '200px',
                                }
                          }
                        >
                          {msg.text}
                        </div>
                      </div>
                    ))}

                    {showLoadingDots && (
                      <div style={{ animation: 'demo-fadeIn 0.2s ease' }}>
                        <div
                          className="rounded-2xl px-3.5 py-2.5 inline-flex items-center gap-1.5"
                          style={{ backgroundColor: CORES.ilhaHover, borderTopLeftRadius: '4px' }}
                        >
                          <span
                            className="w-1.5 h-1.5 rounded-full"
                            style={{
                              backgroundColor: CORES.gradientMid,
                              animation: 'demo-typing-dots 1.2s ease infinite 0s',
                            }}
                          />
                          <span
                            className="w-1.5 h-1.5 rounded-full"
                            style={{
                              backgroundColor: CORES.gradientMid,
                              animation: 'demo-typing-dots 1.2s ease infinite 0.2s',
                            }}
                          />
                          <span
                            className="w-1.5 h-1.5 rounded-full"
                            style={{
                              backgroundColor: CORES.gradientMid,
                              animation: 'demo-typing-dots 1.2s ease infinite 0.4s',
                            }}
                          />
                        </div>
                      </div>
                    )}

                    {/* Choice buttons no chat (desktop) */}
                    {renderChoices()}

                    <div ref={messagesEndRef} />
                  </div>
                </div>

                {/* Input do chat (decorativo) */}
                <div className="px-3 pb-2">
                  <div
                    className="rounded-xl px-3 py-2.5 flex items-center gap-2"
                    style={{ backgroundColor: CORES.ilhaHover, border: `1px solid ${CORES.ilhaBorda}` }}
                  >
                    <div className="w-4 h-4 flex-shrink-0" style={{ color: CORES.textDim }}>
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M12 5v14M5 12h14" />
                      </svg>
                    </div>
                    <span className="text-[11px] flex-1 truncate" style={{ color: CORES.textDim }}>
                      {t('chat_input_placeholder')}
                    </span>
                    <div className="w-4 h-4 flex-shrink-0" style={{ color: CORES.textDim }}>
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M22 2L11 13" />
                        <path d="M22 2l-7 20-4-9-9-4 20-7z" />
                      </svg>
                    </div>
                  </div>

                  {/* Footer usuario */}
                  <div className="flex items-center justify-between px-1 pt-2 pb-1">
                    <div className="flex items-center gap-2">
                      <div
                        className="w-6 h-6 rounded-full flex items-center justify-center text-[9px] font-bold"
                        style={{
                          background: `linear-gradient(135deg, ${CORES.gradientStart}, ${CORES.gradientEnd})`,
                          color: CORES.text,
                        }}
                      >
                        A
                      </div>
                      <div className="leading-none">
                        <div className="text-[10px] font-semibold" style={{ color: CORES.text }}>
                          {t('chat_user_role')}
                        </div>
                        <div className="text-[8px] leading-tight" style={{ color: CORES.textDim }}>
                          {t('chat_user_detail')} &middot; {t('chat_user_scope')}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-1">
                      <div
                        className="w-5 h-5 rounded flex items-center justify-center"
                        style={{ color: CORES.textDim }}
                      >
                        <svg
                          width="12"
                          height="12"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                        >
                          <path d="M7 17l9.2-9.2M17 17V7H7" />
                        </svg>
                      </div>
                      <div className="w-5 h-5 rounded flex items-center justify-center" style={{ color: '#FFD60A' }}>
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                        </svg>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* ====================================================
                    ILHA DIREITA - Dashboard
                    Mobile: visivel quando mobileView='dashboard'
                    Desktop: sempre visivel
                    ==================================================== */}
              <div
                className={`${mobileView === 'dashboard' ? 'flex' : 'hidden'} md:flex flex-1 flex-col overflow-hidden rounded-2xl`}
                style={{
                  backgroundColor: CORES.ilha,
                  border: `1px solid ${CORES.ilhaBorda}`,
                }}
              >
                {/* Header dinamico */}
                <div
                  className="flex items-center justify-between px-3 md:px-5 py-3"
                  style={{ borderBottom: `1px solid ${CORES.ilhaBorda}` }}
                >
                  <div className="flex items-center gap-2">
                    {/* Mobile: botao voltar ao chat */}
                    <button
                      className="md:hidden w-7 h-7 rounded-lg flex items-center justify-center transition-all active:scale-90"
                      style={{ color: CORES.gradientMid }}
                      onClick={() => setMobileView('chat')}
                    >
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                      >
                        <path d="M19 12H5M12 19l-7-7 7-7" />
                      </svg>
                    </button>
                    {showDashboard && (
                      <>
                        <div
                          className="w-2.5 h-2.5 rounded-full"
                          style={{
                            backgroundColor: headerDotColor,
                            transition: 'background-color 0.4s ease',
                            animation: 'demo-fadeIn 0.4s ease-out',
                          }}
                        />
                        <span
                          className="font-aldrich text-[15px] tracking-[-0.3px]"
                          style={{ color: CORES.text, animation: 'demo-fadeIn 0.4s ease-out' }}
                        >
                          {headerTitle}
                        </span>
                      </>
                    )}
                  </div>
                  <div className="flex items-center gap-1.5">
                    <div
                      className="hidden md:flex w-6 h-6 rounded items-center justify-center"
                      style={{ color: CORES.textMuted }}
                    >
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <circle cx="12" cy="12" r="3" />
                        <path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83 0 2 2 0 010-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 112.83-2.83l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z" />
                      </svg>
                    </div>
                    <div
                      className="hidden md:flex w-6 h-6 rounded items-center justify-center"
                      style={{ color: CORES.textMuted }}
                    >
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M12 5v14M5 12h14" />
                      </svg>
                    </div>
                  </div>
                </div>

                {/* Conteudo do dashboard com transicao */}
                <div
                  className="flex-1 overflow-y-auto overflow-x-hidden"
                  style={{
                    opacity: showDashboard ? dashboardOpacity : 0,
                    transition: 'opacity 0.4s ease-out',
                  }}
                >
                  {showDashboard && (
                    <>
                      {/* ========== MODO INSIGHTS (tela final de recomendacoes) ========== */}
                      {dashboardMode === 'insights' && (
                        <>
                          {/* Filtros (mantido) */}
                          <div
                            className="flex items-center gap-3 px-3 md:px-5 py-2.5"
                            style={{
                              borderBottom: `1px solid ${CORES.ilhaBorda}40`,
                              opacity: showFilters ? 1 : 0,
                              transform: showFilters ? 'translateY(0)' : 'translateY(6px)',
                              transition: 'opacity 0.6s ease-out, transform 0.6s ease-out',
                            }}
                          >
                            <div
                              className="flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[10px]"
                              style={{ border: `1px solid ${CORES.ilhaBorda}`, color: CORES.textMuted }}
                            >
                              {t('filter_period')}{' '}
                              <span className="font-medium ml-0.5" style={{ color: CORES.text }}>
                                {t('filter_all')}
                              </span>
                              <svg
                                width="10"
                                height="10"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2.5"
                                className="ml-0.5"
                              >
                                <path d="M6 9l6 6 6-6" />
                              </svg>
                            </div>
                          </div>

                          {/* Titulo resumo */}
                          <div className="px-3 md:px-5 pt-4 pb-2">
                            <div className="text-[13px] font-bold mb-1" style={{ color: CORES.text }}>
                              {t('insights_title')}
                            </div>
                            <div className="text-[10px]" style={{ color: CORES.textMuted }}>
                              {t('insights_subtitle')}
                            </div>
                          </div>

                          {/* Cards de recomendacao */}
                          <div
                            className="px-3 md:px-5 pt-2 space-y-3"
                            style={{
                              opacity: showInsightCards ? 1 : 0,
                              transform: showInsightCards ? 'translateY(0)' : 'translateY(10px)',
                              transition: 'opacity 0.6s ease-out, transform 0.6s ease-out',
                            }}
                          >
                            {recomendacoes.map((rec, i) => (
                              <div
                                key={i}
                                className="rounded-xl px-4 py-3 flex items-start gap-3"
                                style={{
                                  backgroundColor: CORES.ilhaHover,
                                  borderLeft: `3px solid ${rec.color}`,
                                  animation: showInsightCards
                                    ? `demo-fadeInUp 0.5s ease-out ${i * 0.15}s both`
                                    : 'none',
                                }}
                              >
                                {/* Icone */}
                                <div
                                  className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5"
                                  style={{ backgroundColor: rec.color + '20' }}
                                >
                                  {rec.icon === 'check' && (
                                    <svg
                                      width="16"
                                      height="16"
                                      viewBox="0 0 24 24"
                                      fill="none"
                                      stroke={rec.color}
                                      strokeWidth="2.5"
                                    >
                                      <path d="M20 6L9 17l-5-5" />
                                    </svg>
                                  )}
                                  {rec.icon === 'warning' && (
                                    <svg
                                      width="16"
                                      height="16"
                                      viewBox="0 0 24 24"
                                      fill="none"
                                      stroke={rec.color}
                                      strokeWidth="2.5"
                                    >
                                      <path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" />
                                      <line x1="12" y1="9" x2="12" y2="13" />
                                      <line x1="12" y1="17" x2="12.01" y2="17" />
                                    </svg>
                                  )}
                                  {rec.icon === 'arrow' && (
                                    <svg
                                      width="16"
                                      height="16"
                                      viewBox="0 0 24 24"
                                      fill="none"
                                      stroke={rec.color}
                                      strokeWidth="2.5"
                                    >
                                      <line x1="12" y1="19" x2="12" y2="5" />
                                      <polyline points="5 12 12 5 19 12" />
                                    </svg>
                                  )}
                                </div>
                                {/* Texto */}
                                <div className="flex-1 min-w-0">
                                  <div className="text-[12px] font-semibold mb-0.5" style={{ color: CORES.text }}>
                                    {rec.titulo}
                                  </div>
                                  <div className="text-[10px]" style={{ color: CORES.textMuted }}>
                                    {rec.descricao}
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>

                          {/* Mini resumo numerico */}
                          <div
                            className="grid grid-cols-3 gap-2 px-3 md:px-5 pt-4"
                            style={{
                              opacity: showInsightCards ? 1 : 0,
                              transform: showInsightCards ? 'translateY(0)' : 'translateY(6px)',
                              transition: 'opacity 0.8s ease-out 0.4s, transform 0.8s ease-out 0.4s',
                            }}
                          >
                            {[
                              { label: t('insight_roi_marketing'), value: '4.2x', color: '#22c55e' },
                              { label: t('insight_correlation'), value: '0.84', color: CORES.gradientMid },
                              { label: t('insight_conversion_rate'), value: '25%', color: '#3b82f6' },
                            ].map((item, i) => (
                              <div
                                key={i}
                                className="rounded-lg px-3 py-2.5 text-center"
                                style={{ backgroundColor: CORES.ilhaHover, border: `1px solid ${CORES.ilhaBorda}40` }}
                              >
                                <div
                                  className="text-[8px] uppercase tracking-wider mb-1"
                                  style={{ color: CORES.textDim }}
                                >
                                  {item.label}
                                </div>
                                <div className="text-[16px] font-bold" style={{ color: item.color }}>
                                  {item.value}
                                </div>
                              </div>
                            ))}
                          </div>
                        </>
                      )}

                      {/* ========== MODOS: financeiro, comercial, correlacao ========== */}
                      {dashboardMode !== 'insights' && (
                        <>
                          {/* Filtros */}
                          <div
                            className="flex items-center gap-3 px-3 md:px-5 py-2.5"
                            style={{
                              borderBottom: `1px solid ${CORES.ilhaBorda}40`,
                              opacity: showFilters ? 1 : 0,
                              transform: showFilters ? 'translateY(0)' : 'translateY(6px)',
                              transition: 'opacity 0.6s ease-out, transform 0.6s ease-out',
                            }}
                          >
                            <div
                              className="flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[10px]"
                              style={{ border: `1px solid ${CORES.ilhaBorda}`, color: CORES.textMuted }}
                            >
                              {t('filter_period')}{' '}
                              <span className="font-medium ml-0.5" style={{ color: CORES.text }}>
                                {t('filter_all')}
                              </span>
                              <svg
                                width="10"
                                height="10"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2.5"
                                className="ml-0.5"
                              >
                                <path d="M6 9l6 6 6-6" />
                              </svg>
                            </div>
                            <div
                              className="flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[10px]"
                              style={{ border: `1px solid ${CORES.ilhaBorda}`, color: CORES.textMuted }}
                            >
                              {t('filter_status')}{' '}
                              <span className="font-medium ml-0.5" style={{ color: CORES.text }}>
                                {t('filter_all')}
                              </span>
                              <svg
                                width="10"
                                height="10"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2.5"
                                className="ml-0.5"
                              >
                                <path d="M6 9l6 6 6-6" />
                              </svg>
                            </div>
                          </div>

                          {/* Tabs com gradiente - design melhorado */}
                          <div
                            className="px-3 md:px-5 pt-3"
                            style={{
                              opacity: showTabs ? 1 : 0,
                              transform: showTabs ? 'translateY(0)' : 'translateY(6px)',
                              transition: 'opacity 0.6s ease-out, transform 0.6s ease-out',
                            }}
                          >
                            <div
                              className="flex items-center gap-1 pb-2"
                              style={{ borderBottom: `1px solid ${CORES.ilhaBorda}30` }}
                            >
                              {visibleTabsList.map((tab) => {
                                const isActive = tab.id === currentTabId;
                                return (
                                  <div
                                    key={tab.id}
                                    className="text-center py-1.5 px-3 rounded-lg text-[10px] font-medium"
                                    style={
                                      isActive
                                        ? {
                                            background: tab.gradient,
                                            color: CORES.text,
                                            animation: 'demo-fadeIn 0.3s ease',
                                          }
                                        : {
                                            backgroundColor: 'transparent',
                                            border: `1px solid ${CORES.ilhaBorda}`,
                                            color: CORES.textMuted,
                                          }
                                    }
                                  >
                                    {tab.label}
                                  </div>
                                );
                              })}
                              <div className="flex-1" />
                              <div
                                className="w-6 h-6 rounded flex items-center justify-center flex-shrink-0"
                                style={{ color: CORES.textDim }}
                              >
                                <svg
                                  width="12"
                                  height="12"
                                  viewBox="0 0 24 24"
                                  fill="none"
                                  stroke="currentColor"
                                  strokeWidth="2"
                                >
                                  <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7" />
                                  <path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z" />
                                </svg>
                              </div>
                            </div>
                          </div>

                          {/* Insight Banner (modo correlacao) */}
                          {dashboardMode === 'correlacao' && (
                            <div
                              className="mx-3 md:mx-5 mt-3 rounded-xl px-4 py-3"
                              style={{
                                backgroundColor: CORES.ilhaHover,
                                borderLeft: `3px solid transparent`,
                                borderImage: `linear-gradient(180deg, ${CORES.gradientStart}, ${CORES.gradientMid}, ${CORES.gradientEnd}) 1`,
                                opacity: showInsightBanner ? 1 : 0,
                                transform: showInsightBanner ? 'translateY(0)' : 'translateY(8px)',
                                transition: 'opacity 0.5s ease-out, transform 0.5s ease-out',
                              }}
                            >
                              <div className="flex items-center gap-2 mb-1.5">
                                <svg
                                  width="14"
                                  height="14"
                                  viewBox="0 0 24 24"
                                  fill="none"
                                  stroke={CORES.gradientMid}
                                  strokeWidth="2"
                                >
                                  <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
                                </svg>
                                <span className="text-[11px] font-bold" style={{ color: CORES.gradientMid }}>
                                  {t('correlation_banner_title')}
                                </span>
                                <span
                                  className="text-[9px] px-1.5 py-0.5 rounded-full font-medium"
                                  style={{ backgroundColor: '#22c55e20', color: '#22c55e' }}
                                >
                                  {t('correlation_banner_badge')}
                                </span>
                              </div>
                              <div className="text-[10px] leading-relaxed" style={{ color: CORES.textMuted }}>
                                {t('correlation_banner_detail')}
                              </div>
                            </div>
                          )}

                          {/* Cards de metricas (financeiro ou comercial) */}
                          {dashboardMode !== 'correlacao' && (
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-2 px-3 md:px-5 pt-3">
                              {activeMetricCards.map((card, i) => {
                                const isVisible = visibleCards.includes(i);
                                const isAtrasado = i === 2 && dashboardMode === 'financeiro';
                                const shouldPulse = isAtrasado && highlightAtrasado;

                                return (
                                  <div
                                    key={`${dashboardMode}-card-${i}`}
                                    className="rounded-xl px-2.5 py-2"
                                    style={{
                                      backgroundColor: CORES.ilhaHover,
                                      border: `1px solid ${isVisible ? card.borderColor + '40' : CORES.ilhaBorda}`,
                                      opacity: isVisible ? 1 : 0,
                                      transform: isVisible ? 'translateY(0)' : 'translateY(10px)',
                                      transition:
                                        'opacity 0.5s ease-out, transform 0.5s ease-out, border-color 0.5s ease-out, box-shadow 0.5s ease-out',
                                      animation: shouldPulse ? 'demo-pulse-border 1.5s ease infinite' : 'none',
                                    }}
                                  >
                                    <div className="flex items-center justify-between mb-0.5">
                                      <span
                                        className="text-[9px] font-semibold tracking-wide"
                                        style={{ color: card.color }}
                                      >
                                        {card.label}
                                      </span>
                                      {card.count > 0 && (
                                        <span
                                          className="text-[8px] px-1.5 py-0.5 rounded-full font-medium"
                                          style={{ backgroundColor: CORES.ilha, color: CORES.textMuted }}
                                        >
                                          {card.count}
                                        </span>
                                      )}
                                    </div>
                                    <div
                                      className="text-[12px] md:text-[14px] font-bold tracking-[-0.3px] mb-0.5"
                                      style={{ color: card.color }}
                                    >
                                      {card.value}
                                    </div>
                                    <div className="text-[7px] truncate" style={{ color: CORES.textDim }}>
                                      {card.media}
                                    </div>
                                  </div>
                                );
                              })}
                            </div>
                          )}

                          {/* KPIs secundarios (financeiro e comercial) */}
                          {dashboardMode !== 'correlacao' && (
                            <div
                              className="grid grid-cols-4 gap-2 px-3 md:px-5 pt-2"
                              style={{
                                opacity: showKpis ? 1 : 0,
                                transform: showKpis ? 'translateY(0)' : 'translateY(6px)',
                                transition: 'opacity 0.5s ease-out, transform 0.5s ease-out',
                              }}
                            >
                              {activeKpis.map((kpi, i) => (
                                <div
                                  key={`${dashboardMode}-kpi-${i}`}
                                  className="flex items-center gap-1.5 px-2 py-1.5 rounded-lg"
                                  style={{ backgroundColor: CORES.ilhaHover, border: `1px solid ${CORES.ilhaBorda}40` }}
                                >
                                  <div className="flex-1 min-w-0">
                                    <div className="text-[7px] truncate" style={{ color: CORES.textDim }}>
                                      {kpi.label}
                                    </div>
                                    <div className="text-[11px] font-bold" style={{ color: CORES.text }}>
                                      {kpi.value}
                                    </div>
                                  </div>
                                  <div
                                    className="text-[8px] font-semibold flex-shrink-0"
                                    style={{ color: kpi.up ? '#22c55e' : '#ef4444' }}
                                  >
                                    {kpi.up ? '\u2191' : '\u2193'} {kpi.trend}
                                  </div>
                                </div>
                              ))}
                            </div>
                          )}

                          {/* ========== BARRA DE SUB-TABS (segunda linha de navegacao) ========== */}
                          {dashboardMode !== 'correlacao' && availableSubTabs.length > 0 && (
                            <div
                              className="flex items-center gap-1.5 px-3 md:px-5 pt-2"
                              style={{ animation: 'demo-fadeIn 0.3s ease-out' }}
                            >
                              {subTabsToShow.map((tab) => {
                                const isActive = tab.id === activeSubTab;
                                return (
                                  <button
                                    key={tab.id}
                                    onClick={() => setActiveSubTab(tab.id)}
                                    className="text-[9px] font-medium px-2.5 py-1 rounded-md transition-all cursor-pointer"
                                    style={
                                      isActive
                                        ? {
                                            background: `linear-gradient(135deg, ${CORES.gradientStart}30, ${CORES.gradientEnd}30)`,
                                            color: CORES.text,
                                            border: `1px solid ${CORES.gradientMid}40`,
                                          }
                                        : {
                                            color: CORES.textDim,
                                            border: '1px solid transparent',
                                          }
                                    }
                                  >
                                    {tab.label}
                                  </button>
                                );
                              })}
                            </div>
                          )}

                          {/* ========== CONTEUDO BASEADO NA SUB-TAB ATIVA ========== */}

                          {/* Sub-tab: Geral - Grafico + Tabela (padrao) */}
                          {(activeSubTab === 'geral' || dashboardMode === 'correlacao') && (
                            <>
                              {/* Titulo do grafico */}
                              <div
                                className="flex items-center justify-between px-3 md:px-5 pt-3 pb-1"
                                style={{
                                  opacity: showChartTitle ? 1 : 0,
                                  transform: showChartTitle ? 'translateY(0)' : 'translateY(6px)',
                                  transition: 'opacity 0.5s ease-out, transform 0.5s ease-out',
                                }}
                              >
                                <div className="text-[10px] font-semibold" style={{ color: CORES.text }}>
                                  {dashboardMode === 'financeiro' && t('chart_financial_title')}
                                  {dashboardMode === 'comercial' && t('chart_commercial_title')}
                                  {dashboardMode === 'correlacao' && t('chart_correlation_title')}
                                </div>
                                <div className="flex items-center gap-2">
                                  {dashboardMode === 'financeiro' && (
                                    <>
                                      <div className="flex items-center gap-1">
                                        <div className="w-2 h-2 rounded-sm" style={{ backgroundColor: '#22c55e' }} />
                                        <span className="text-[7px]" style={{ color: CORES.textDim }}>
                                          {t('chart_legend_received')}
                                        </span>
                                      </div>
                                      <div className="flex items-center gap-1">
                                        <div className="w-2 h-2 rounded-sm" style={{ backgroundColor: '#3b82f6' }} />
                                        <span className="text-[7px]" style={{ color: CORES.textDim }}>
                                          {t('chart_legend_to_receive')}
                                        </span>
                                      </div>
                                      <div className="flex items-center gap-1">
                                        <div className="w-2 h-2 rounded-sm" style={{ backgroundColor: '#ef4444' }} />
                                        <span className="text-[7px]" style={{ color: CORES.textDim }}>
                                          {t('chart_legend_delinquency')}
                                        </span>
                                      </div>
                                    </>
                                  )}
                                  {dashboardMode === 'comercial' && (
                                    <>
                                      <div className="flex items-center gap-1">
                                        <div className="w-2 h-2 rounded-sm" style={{ backgroundColor: '#3b82f6' }} />
                                        <span className="text-[7px]" style={{ color: CORES.textDim }}>
                                          {t('chart_legend_leads')}
                                        </span>
                                      </div>
                                      <div className="flex items-center gap-1">
                                        <div className="w-2 h-2 rounded-sm" style={{ backgroundColor: '#f59e0b' }} />
                                        <span className="text-[7px]" style={{ color: CORES.textDim }}>
                                          {t('chart_legend_appointments')}
                                        </span>
                                      </div>
                                      <div className="flex items-center gap-1">
                                        <div className="w-2 h-2 rounded-sm" style={{ backgroundColor: '#22c55e' }} />
                                        <span className="text-[7px]" style={{ color: CORES.textDim }}>
                                          {t('chart_legend_sales')}
                                        </span>
                                      </div>
                                    </>
                                  )}
                                  {dashboardMode === 'correlacao' && (
                                    <>
                                      <div className="flex items-center gap-1">
                                        <div className="w-2 h-2 rounded-sm" style={{ backgroundColor: '#f59e0b' }} />
                                        <span className="text-[7px]" style={{ color: CORES.textDim }}>
                                          {t('chart_legend_marketing')}
                                        </span>
                                      </div>
                                      <div className="flex items-center gap-1">
                                        <div className="w-2 h-2 rounded-sm" style={{ backgroundColor: '#22c55e' }} />
                                        <span className="text-[7px]" style={{ color: CORES.textDim }}>
                                          {t('chart_legend_revenue')}
                                        </span>
                                      </div>
                                    </>
                                  )}
                                </div>
                              </div>

                              {/* Grafico de barras / linhas */}
                              <div
                                className="px-3 md:px-5 pt-1 pb-2"
                                style={{
                                  opacity: showChartTitle ? 1 : 0,
                                  transition: 'opacity 0.5s ease-out',
                                }}
                              >
                                <div className="flex items-end gap-[3px] md:gap-[5px]" style={{ height: '100px' }}>
                                  {dashboardMode === 'financeiro' &&
                                    chartBarsFinanceiro.map((bar, i) => {
                                      const isVisible = visibleBars.includes(i);
                                      const total = bar.recebido + bar.aReceber + bar.inadimplencia;
                                      const h = (total / MAX_BAR_VALUE_FIN) * 100;
                                      const recPct = total > 0 ? (bar.recebido / total) * 100 : 0;
                                      const aRecPct = total > 0 ? (bar.aReceber / total) * 100 : 0;
                                      const inadPct = total > 0 ? (bar.inadimplencia / total) * 100 : 0;

                                      return (
                                        <div key={i} className="flex-1 h-full flex flex-col justify-end items-center">
                                          <div
                                            className="w-full flex flex-col rounded-t overflow-hidden"
                                            style={{
                                              height: isVisible ? `${h}%` : '0%',
                                              opacity: isVisible ? 1 : 0,
                                              transition: `height 0.7s cubic-bezier(0.25, 0.46, 0.45, 0.94) ${i * 0.05}s, opacity 0.3s ease ${i * 0.05}s`,
                                            }}
                                          >
                                            <div
                                              style={{
                                                height: `${inadPct}%`,
                                                backgroundColor: '#ef4444',
                                                minHeight: '1px',
                                              }}
                                            />
                                            <div
                                              style={{
                                                height: `${aRecPct}%`,
                                                backgroundColor: '#3b82f6',
                                                minHeight: '1px',
                                              }}
                                            />
                                            <div
                                              style={{
                                                height: `${recPct}%`,
                                                backgroundColor: '#22c55e',
                                                minHeight: '1px',
                                              }}
                                            />
                                          </div>
                                          <span className="text-[7px] mt-1 shrink-0" style={{ color: CORES.textDim }}>
                                            {bar.label}
                                          </span>
                                        </div>
                                      );
                                    })}

                                  {dashboardMode === 'comercial' &&
                                    chartBarsComercial.map((bar, i) => {
                                      const isVisible = visibleBars.includes(i);
                                      const h = (bar.leads / MAX_BAR_VALUE_COM) * 100;
                                      const leadsPct =
                                        bar.leads > 0 ? ((bar.leads - bar.agendamentos) / bar.leads) * 100 : 0;
                                      const agendPct =
                                        bar.leads > 0 ? ((bar.agendamentos - bar.vendas) / bar.leads) * 100 : 0;
                                      const vendasPct = bar.leads > 0 ? (bar.vendas / bar.leads) * 100 : 0;

                                      return (
                                        <div key={i} className="flex-1 h-full flex flex-col justify-end items-center">
                                          <div
                                            className="w-full flex flex-col rounded-t overflow-hidden"
                                            style={{
                                              height: isVisible ? `${h}%` : '0%',
                                              opacity: isVisible ? 1 : 0,
                                              transition: `height 0.7s cubic-bezier(0.25, 0.46, 0.45, 0.94) ${i * 0.05}s, opacity 0.3s ease ${i * 0.05}s`,
                                            }}
                                          >
                                            <div
                                              style={{
                                                height: `${leadsPct}%`,
                                                backgroundColor: '#3b82f640',
                                                minHeight: '1px',
                                              }}
                                            />
                                            <div
                                              style={{
                                                height: `${agendPct}%`,
                                                backgroundColor: '#f59e0b',
                                                minHeight: '1px',
                                              }}
                                            />
                                            <div
                                              style={{
                                                height: `${vendasPct}%`,
                                                backgroundColor: '#22c55e',
                                                minHeight: '1px',
                                              }}
                                            />
                                          </div>
                                          <span className="text-[7px] mt-1 shrink-0" style={{ color: CORES.textDim }}>
                                            {bar.label}
                                          </span>
                                        </div>
                                      );
                                    })}

                                  {dashboardMode === 'correlacao' &&
                                    correlationData.map((point, i) => {
                                      const isVisible = visibleBars.includes(i);

                                      return (
                                        <div key={i} className="flex-1 h-full flex flex-col justify-end items-center">
                                          <div className="w-full flex-1 relative">
                                            <div
                                              className="absolute bottom-0 rounded-t"
                                              style={{
                                                width: '42%',
                                                left: '4%',
                                                height: isVisible ? `${point.marketing}%` : '0%',
                                                backgroundColor: '#f59e0b80',
                                                transition: `height 0.7s cubic-bezier(0.25, 0.46, 0.45, 0.94) ${i * 0.05}s`,
                                              }}
                                            />
                                            <div
                                              className="absolute bottom-0 rounded-t"
                                              style={{
                                                width: '42%',
                                                right: '4%',
                                                height: isVisible ? `${point.receita}%` : '0%',
                                                backgroundColor: '#22c55e80',
                                                transition: `height 0.7s cubic-bezier(0.25, 0.46, 0.45, 0.94) ${i * 0.05 + 0.08}s`,
                                              }}
                                            />
                                          </div>
                                          <span className="text-[7px] mt-1 shrink-0" style={{ color: CORES.textDim }}>
                                            {point.label}
                                          </span>
                                        </div>
                                      );
                                    })}
                                </div>
                              </div>

                              {/* Tabela - Top Devedores (financeiro) */}
                              {dashboardMode === 'financeiro' && (
                                <div
                                  className="mx-3 md:mx-5 mb-3 rounded-xl overflow-hidden"
                                  style={{
                                    backgroundColor: CORES.ilhaHover,
                                    border: `1px solid ${CORES.ilhaBorda}40`,
                                    opacity: showTable ? 1 : 0,
                                    transform: showTable ? 'translateY(0)' : 'translateY(10px)',
                                    transition: 'opacity 0.5s ease-out, transform 0.5s ease-out',
                                  }}
                                >
                                  <div
                                    className="px-3 py-2 flex items-center justify-between"
                                    style={{ borderBottom: `1px solid ${CORES.ilhaBorda}30` }}
                                  >
                                    <span className="text-[9px] font-semibold" style={{ color: CORES.text }}>
                                      {t('table_top_debtors_title')}
                                    </span>
                                    <span className="text-[8px]" style={{ color: CORES.textDim }}>
                                      {t('table_top_debtors_columns')}
                                    </span>
                                  </div>
                                  {topDevedores.map((d, i) => (
                                    <div
                                      key={i}
                                      className="flex items-center justify-between px-3 py-1.5"
                                      style={{
                                        borderBottom:
                                          i < topDevedores.length - 1 ? `1px solid ${CORES.ilhaBorda}20` : 'none',
                                      }}
                                    >
                                      <div className="flex items-center gap-2">
                                        <span className="text-[8px] font-bold w-3" style={{ color: CORES.textDim }}>
                                          {i + 1}
                                        </span>
                                        <span className="text-[9px]" style={{ color: CORES.text }}>
                                          {d.nome}
                                        </span>
                                      </div>
                                      <div className="flex items-center gap-3">
                                        <span className="text-[9px] font-semibold" style={{ color: '#ef4444' }}>
                                          {d.valor}
                                        </span>
                                        <span className="text-[8px]" style={{ color: CORES.textDim }}>
                                          {d.dias}d
                                        </span>
                                      </div>
                                    </div>
                                  ))}
                                </div>
                              )}

                              {/* Tabela - Top Origens (comercial) */}
                              {dashboardMode === 'comercial' && (
                                <div
                                  className="mx-3 md:mx-5 mb-3 rounded-xl overflow-hidden"
                                  style={{
                                    backgroundColor: CORES.ilhaHover,
                                    border: `1px solid ${highlightOrigens ? '#3b82f680' : CORES.ilhaBorda + '40'}`,
                                    opacity: showTable ? 1 : 0,
                                    transform: showTable ? 'translateY(0)' : 'translateY(10px)',
                                    transition:
                                      'opacity 0.5s ease-out, transform 0.5s ease-out, border-color 0.5s ease-out',
                                    animation: highlightOrigens ? 'demo-pulse-border 1.5s ease infinite' : 'none',
                                  }}
                                >
                                  <div
                                    className="px-3 py-2 flex items-center justify-between"
                                    style={{ borderBottom: `1px solid ${CORES.ilhaBorda}30` }}
                                  >
                                    <span className="text-[9px] font-semibold" style={{ color: CORES.text }}>
                                      {t('table_top_lead_sources_title')}
                                    </span>
                                    <span className="text-[8px]" style={{ color: CORES.textDim }}>
                                      {t('table_top_lead_sources_columns')}
                                    </span>
                                  </div>
                                  {topOrigens.map((o, i) => (
                                    <div
                                      key={i}
                                      className="flex items-center justify-between px-3 py-1.5"
                                      style={{
                                        borderBottom:
                                          i < topOrigens.length - 1 ? `1px solid ${CORES.ilhaBorda}20` : 'none',
                                      }}
                                    >
                                      <div className="flex items-center gap-2">
                                        <span className="text-[8px] font-bold w-3" style={{ color: CORES.textDim }}>
                                          {i + 1}
                                        </span>
                                        <span className="text-[9px]" style={{ color: CORES.text }}>
                                          {o.nome}
                                        </span>
                                      </div>
                                      <div className="flex items-center gap-3">
                                        <span className="text-[9px] font-semibold" style={{ color: '#3b82f6' }}>
                                          {o.leads}
                                        </span>
                                        <span className="text-[8px] font-medium" style={{ color: '#22c55e' }}>
                                          {o.conversao}
                                        </span>
                                      </div>
                                    </div>
                                  ))}
                                </div>
                              )}
                            </>
                          )}

                          {/* Sub-tab: Inadimplencia (deep dive financeiro) */}
                          {activeSubTab === 'inadimplencia' && dashboardMode === 'financeiro' && (
                            <div
                              className="mx-3 md:mx-5 mt-3 rounded-xl px-3 py-2.5"
                              style={{
                                backgroundColor: CORES.ilhaHover,
                                border: `1px solid ${CORES.ilhaBorda}40`,
                                animation: showFaixaAtraso ? 'demo-fadeInUp 0.5s ease-out' : 'none',
                              }}
                            >
                              <div className="text-[9px] font-semibold mb-2" style={{ color: CORES.text }}>
                                {t('delinquency_by_range_title')}
                              </div>
                              <div className="space-y-1.5">
                                {faixasAtraso.map((faixa, i) => (
                                  <div key={i} className="flex items-center gap-2">
                                    <div
                                      className="text-[8px] w-[52px] flex-shrink-0 text-right"
                                      style={{ color: CORES.textMuted }}
                                    >
                                      {faixa.faixa}
                                    </div>
                                    <div
                                      className="flex-1 h-[10px] rounded-full overflow-hidden"
                                      style={{ backgroundColor: CORES.ilha }}
                                    >
                                      <div
                                        className="h-full rounded-full"
                                        style={{
                                          width: `${faixa.pct * 2.5}%`,
                                          backgroundColor: faixa.color,
                                          animation: `demo-fadeIn 0.5s ease-out ${i * 0.1}s both`,
                                        }}
                                      />
                                    </div>
                                    <div
                                      className="text-[8px] font-medium w-[44px] flex-shrink-0"
                                      style={{ color: faixa.color }}
                                    >
                                      {faixa.valor}
                                    </div>
                                    <div
                                      className="text-[7px] w-[24px] flex-shrink-0 text-right"
                                      style={{ color: CORES.textDim }}
                                    >
                                      {faixa.pct}%
                                    </div>
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}

                          {/* Sub-tab: Projecao (deep dive financeiro) */}
                          {activeSubTab === 'projecao' && dashboardMode === 'financeiro' && (
                            <div
                              className="mx-3 md:mx-5 mt-3 rounded-xl px-3 py-2.5"
                              style={{
                                backgroundColor: CORES.ilhaHover,
                                border: `1px solid ${CORES.ilhaBorda}40`,
                                animation: showProjecao ? 'demo-fadeInUp 0.5s ease-out' : 'none',
                              }}
                            >
                              <div className="text-[9px] font-semibold mb-2" style={{ color: CORES.text }}>
                                {t('projection_title')}
                              </div>
                              <div className="grid grid-cols-4 gap-1.5">
                                {projecaoData.map((p, i) => (
                                  <div
                                    key={i}
                                    className="rounded-lg px-2 py-1.5 text-center"
                                    style={{
                                      backgroundColor: CORES.ilha,
                                      animation: `demo-fadeIn 0.4s ease-out ${i * 0.08}s both`,
                                    }}
                                  >
                                    <div className="text-[7px]" style={{ color: CORES.textDim }}>
                                      {p.mes}
                                    </div>
                                    <div className="text-[10px] font-bold" style={{ color: CORES.text }}>
                                      {p.projetado}
                                    </div>
                                    <div
                                      className="text-[7px] font-medium"
                                      style={{ color: p.variacao.startsWith('+') ? '#22c55e' : '#ef4444' }}
                                    >
                                      {p.variacao}
                                    </div>
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}

                          {/* Sub-tab: Despesas (deep dive financeiro) */}
                          {activeSubTab === 'despesas' && dashboardMode === 'financeiro' && (
                            <div
                              className="mx-3 md:mx-5 mt-3 rounded-xl px-3 py-2.5"
                              style={{
                                backgroundColor: CORES.ilhaHover,
                                border: `1px solid ${CORES.ilhaBorda}40`,
                                animation: showDespesas ? 'demo-fadeInUp 0.5s ease-out' : 'none',
                              }}
                            >
                              <div className="text-[9px] font-semibold mb-2" style={{ color: CORES.text }}>
                                {t('expenses_by_cost_center_title')}
                              </div>
                              <div className="space-y-1.5">
                                {despesasCentroCusto.map((d, i) => (
                                  <div key={i} className="flex items-center gap-2">
                                    <div
                                      className="text-[8px] w-[70px] flex-shrink-0"
                                      style={{ color: CORES.textMuted }}
                                    >
                                      {d.centro}
                                    </div>
                                    <div
                                      className="flex-1 h-[10px] rounded-full overflow-hidden"
                                      style={{ backgroundColor: CORES.ilha }}
                                    >
                                      <div
                                        className="h-full rounded-full"
                                        style={{
                                          width: `${d.pct * 2.5}%`,
                                          backgroundColor: d.color,
                                          animation: `demo-fadeIn 0.5s ease-out ${i * 0.1}s both`,
                                        }}
                                      />
                                    </div>
                                    <div
                                      className="text-[8px] font-medium w-[38px] flex-shrink-0"
                                      style={{ color: d.color }}
                                    >
                                      {d.valor}
                                    </div>
                                    <div
                                      className="text-[7px] w-[24px] flex-shrink-0 text-right"
                                      style={{ color: CORES.textDim }}
                                    >
                                      {d.pct}%
                                    </div>
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}

                          {/* Sub-tab: Funil (deep dive comercial) */}
                          {activeSubTab === 'funil' && dashboardMode === 'comercial' && (
                            <div
                              className="mx-3 md:mx-5 mt-3 rounded-xl px-3 py-2.5"
                              style={{
                                backgroundColor: CORES.ilhaHover,
                                border: `1px solid ${CORES.ilhaBorda}40`,
                                animation: showFunil ? 'demo-fadeInUp 0.5s ease-out' : 'none',
                              }}
                            >
                              <div className="text-[9px] font-semibold mb-2" style={{ color: CORES.text }}>
                                {t('funnel_title')}
                              </div>
                              <div className="space-y-1">
                                {funilDetalhado.map((f, i) => (
                                  <div key={i} className="flex items-center gap-2">
                                    <div
                                      className="text-[8px] w-[65px] flex-shrink-0"
                                      style={{ color: CORES.textMuted }}
                                    >
                                      {f.etapa}
                                    </div>
                                    <div
                                      className="flex-1 h-[12px] rounded-full overflow-hidden"
                                      style={{ backgroundColor: CORES.ilha }}
                                    >
                                      <div
                                        className="h-full rounded-full flex items-center justify-end pr-1"
                                        style={{
                                          width: `${f.pct}%`,
                                          backgroundColor: f.color,
                                          animation: `demo-fadeIn 0.5s ease-out ${i * 0.1}s both`,
                                        }}
                                      >
                                        <span className="text-[6px] font-bold text-white">{f.qtd}</span>
                                      </div>
                                    </div>
                                    <div
                                      className="text-[7px] w-[24px] flex-shrink-0 text-right font-medium"
                                      style={{ color: f.color }}
                                    >
                                      {f.pct}%
                                    </div>
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}

                          {/* Sub-tab: Avaliadores (deep dive comercial) */}
                          {activeSubTab === 'avaliadores' && dashboardMode === 'comercial' && (
                            <div
                              className="mx-3 md:mx-5 mt-3 rounded-xl overflow-hidden"
                              style={{
                                backgroundColor: CORES.ilhaHover,
                                border: `1px solid ${CORES.ilhaBorda}40`,
                                animation: showAvaliadores ? 'demo-fadeInUp 0.5s ease-out' : 'none',
                              }}
                            >
                              <div
                                className="px-3 py-2 flex items-center justify-between"
                                style={{ borderBottom: `1px solid ${CORES.ilhaBorda}30` }}
                              >
                                <span className="text-[9px] font-semibold" style={{ color: CORES.text }}>
                                  {t('table_top_evaluators_title')}
                                </span>
                                <span className="text-[8px]" style={{ color: CORES.textDim }}>
                                  {t('table_top_evaluators_columns')}
                                </span>
                              </div>
                              {topAvaliadores.map((a, i) => (
                                <div
                                  key={i}
                                  className="flex items-center justify-between px-3 py-1.5"
                                  style={{
                                    borderBottom:
                                      i < topAvaliadores.length - 1 ? `1px solid ${CORES.ilhaBorda}20` : 'none',
                                  }}
                                >
                                  <div className="flex items-center gap-2">
                                    <span className="text-[8px] font-bold w-3" style={{ color: CORES.textDim }}>
                                      {i + 1}
                                    </span>
                                    <span className="text-[9px]" style={{ color: CORES.text }}>
                                      {a.nome}
                                    </span>
                                  </div>
                                  <div className="flex items-center gap-2.5">
                                    <span className="text-[8px] font-semibold" style={{ color: '#22c55e' }}>
                                      {a.vendas}
                                    </span>
                                    <span className="text-[8px]" style={{ color: CORES.textMuted }}>
                                      {a.ticket}
                                    </span>
                                    <span className="text-[8px] font-medium" style={{ color: '#3b82f6' }}>
                                      {a.conversao}
                                    </span>
                                  </div>
                                </div>
                              ))}
                            </div>
                          )}
                        </>
                      )}
                    </>
                  )}
                </div>
              </div>
            </div>

            {/* Spacer mobile */}
            <div className="md:hidden h-1" />
          </div>
        </div>
      </section>
    </>
  );
};

export default OrientoDemoAnimation;
