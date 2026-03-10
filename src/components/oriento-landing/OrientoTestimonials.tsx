import { useState, useCallback, useEffect, useRef, useMemo } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import AnimatedSection from './AnimatedSection';
import { useT } from '@/i18n/context';
import {
  ChartMargem,
  ChartFaturamento,
  ChartFunil,
  ChartCustos,
  ChartAvaliadores,
  ChartInadimplencia,
  ChartCanais,
  ChartSazonalidade,
  ChartPareto,
  ChartPagamentos,
  ChartServicos,
  ChartScatter,
  ChartSeasonChannel,
  ChartTicket,
} from './OrientoIndustryCards';
import {
  ChartEcAnatomia,
  ChartEcFunil,
  ChartEcBump,
  ChartEcCascata,
  ChartEcFadiga,
  ChartEcRoas,
  ChartEcCarrinho,
  ChartEcHeroi,
  ChartEcHeatmap,
  ChartEcRecompra,
  ChartEcFrete,
  ChartEcMargem,
  ChartEcLtv,
  ChartEcRetarget,
} from './EcommerceCharts';
import {
  ChartRestAnatomia,
  ChartRestFunil,
  ChartRestHorario,
  ChartRestCombo,
  ChartRestDesperdicio,
  ChartRestCanal,
  ChartRestOcupacao,
  ChartRestCMV,
  ChartRestRetencao,
  ChartRestAvaliacao,
  ChartRestMix,
  ChartRestSazonalidade,
  ChartRestFixoVar,
  ChartRestMargemCanal,
} from './RestauranteCharts';
import {
  ChartAdvAnatomia,
  ChartAdvFunil,
  ChartAdvTempo,
  ChartAdvTicket,
  ChartAdvExito,
  ChartAdvInadimplencia,
  ChartAdvCaptacao,
  ChartAdvHoras,
  ChartAdvRecorrencia,
  ChartAdvCusto,
  ChartAdvSazonalidade,
  ChartAdvConsultoria,
  ChartAdvLtv,
  ChartAdvDigital,
} from './AdvocaciaCharts';
import {
  ChartAgAnatomia,
  ChartAgFunil,
  ChartAgRoas,
  ChartAgChurn,
  ChartAgTicket,
  ChartAgHoras,
  ChartAgMix,
  ChartAgNps,
  ChartAgMargem,
  ChartAgSazonalidade,
  ChartAgPareto,
  ChartAgCac,
  ChartAgLtv,
  ChartAgProdutividade,
} from './AgenciaCharts';
import {
  ChartAcadAnatomia,
  ChartAcadFunil,
  ChartAcadChurn,
  ChartAcadHorario,
  ChartAcadUpgrade,
  ChartAcadRetencao,
  ChartAcadMix,
  ChartAcadOcupacao,
  ChartAcadCusto,
  ChartAcadSazonalidade,
  ChartAcadServicos,
  ChartAcadCacLtv,
  ChartAcadInadimplencia,
  ChartAcadDigital,
} from './AcademiaCharts';
import {
  ChartImobAnatomia,
  ChartImobFunil,
  ChartImobCiclo,
  ChartImobTicket,
  ChartImobCorretor,
  ChartImobSazonalidade,
  ChartImobCanal,
  ChartImobTempo,
  ChartImobMix,
  ChartImobVacancia,
  ChartImobComissao,
  ChartImobRetencao,
  ChartImobRoi,
  ChartImobLocVenda,
} from './ImobiliariaCharts';
import {
  ChartContAnatomia,
  ChartContFunil,
  ChartContChurn,
  ChartContTicket,
  ChartContTempo,
  ChartContSazonalidade,
  ChartContMix,
  ChartContHoras,
  ChartContPareto,
  ChartContRetencao,
  ChartContCusto,
  ChartContDigital,
  ChartContLtv,
  ChartContMargem,
} from './ContabilidadeCharts';

/* ============================================================
   Dados por segmento
   ============================================================ */

interface Insight {
  label: string;
  metric: string;
  detail: string;
}

interface ChartBar {
  label: string;
  antes: number;
  depois: number;
}

interface SegmentData {
  id: string;
  name: string;
  subtitle: string;
  image: string;
  color: string;
  insights: Insight[];
  chart: {
    title: string;
    unit: string;
    bars: ChartBar[];
  };
}

/* Dados estaticos de cada segmento (nao traduzidos) */
const SEGMENT_STATIC = [
  {
    id: 'clinicas',
    image: '/cards/seg-clinicas.jpg',
    color: '#8B5CF6',
    insightCount: 3,
    bars: [
      { label: 'Jan', antes: 180, depois: 220 },
      { label: 'Fev', antes: 165, depois: 215 },
      { label: 'Mar', antes: 190, depois: 240 },
      { label: 'Abr', antes: 175, depois: 230 },
      { label: 'Mai', antes: 185, depois: 245 },
    ],
  },
  {
    id: 'ecommerce',
    image: '/cards/seg-ecommerce.jpg',
    color: '#6E71F9',
    insightCount: 3,
    bars: [
      { label: 'Jan', antes: 18, depois: 22 },
      { label: 'Fev', antes: 17, depois: 24 },
      { label: 'Mar', antes: 19, depois: 26 },
      { label: 'Abr', antes: 16, depois: 25 },
      { label: 'Mai', antes: 20, depois: 28 },
    ],
  },
  {
    id: 'restaurantes',
    image: '/cards/seg-restaurantes.jpg',
    color: '#F97171',
    insightCount: 2,
    bars: [
      { label: 'Jan', antes: 82, depois: 68 },
      { label: 'Fev', antes: 78, depois: 65 },
      { label: 'Mar', antes: 85, depois: 70 },
      { label: 'Abr', antes: 80, depois: 66 },
      { label: 'Mai', antes: 76, depois: 62 },
    ],
  },
  {
    id: 'advocacia',
    image: '/cards/seg-advocacia.jpg',
    color: '#C084FC',
    insightCount: 2,
    bars: [
      { label: 'Sem 1', antes: 25, depois: 36 },
      { label: 'Sem 2', antes: 22, depois: 35 },
      { label: 'Sem 3', antes: 28, depois: 38 },
      { label: 'Sem 4', antes: 24, depois: 37 },
    ],
  },
  {
    id: 'agencias',
    image: '/cards/seg-agencias.jpg',
    color: '#8B5CF6',
    insightCount: 2,
    bars: [
      { label: 'Google', antes: 1.8, depois: 2.4 },
      { label: 'Meta', antes: 1.2, depois: 2.1 },
      { label: 'Orgânico', antes: 2.5, depois: 3.8 },
      { label: 'Indicação', antes: 3.0, depois: 4.2 },
    ],
  },
  {
    id: 'academias',
    image: '/cards/seg-academias.jpg',
    color: '#6E71F9',
    insightCount: 2,
    bars: [
      { label: 'Jan', antes: 72, depois: 85 },
      { label: 'Fev', antes: 68, depois: 82 },
      { label: 'Mar', antes: 70, depois: 88 },
      { label: 'Abr', antes: 65, depois: 84 },
      { label: 'Mai', antes: 71, depois: 90 },
    ],
  },
  {
    id: 'imobiliarias',
    image: '/cards/seg-imobiliarias.jpg',
    color: '#C084FC',
    insightCount: 2,
    bars: [
      { label: 'Jan', antes: 90, depois: 72 },
      { label: 'Fev', antes: 95, depois: 68 },
      { label: 'Mar', antes: 88, depois: 65 },
      { label: 'Abr', antes: 92, depois: 70 },
      { label: 'Mai', antes: 85, depois: 62 },
    ],
  },
  {
    id: 'contabilidade',
    image: '/cards/seg-contabilidade.jpg',
    color: '#F97171',
    insightCount: 2,
    bars: [
      { label: 'Jan', antes: 48, depois: 12 },
      { label: 'Fev', antes: 52, depois: 10 },
      { label: 'Mar', antes: 45, depois: 8 },
      { label: 'Abr', antes: 50, depois: 9 },
      { label: 'Mai', antes: 46, depois: 6 },
    ],
  },
] as const;

/* Monta os segmentos traduzidos a partir dos dados estaticos */
function buildSegments(t: (key: string) => string): SegmentData[] {
  return SEGMENT_STATIC.map((s, i) => ({
    id: s.id,
    name: t(`seg${i}_name`),
    subtitle: t(`seg${i}_subtitle`),
    image: s.image,
    color: s.color,
    insights: Array.from({ length: s.insightCount }, (_, j) => ({
      label: t(`seg${i}_insight${j}_label`),
      metric: t(`seg${i}_insight${j}_metric`),
      detail: t(`seg${i}_insight${j}_detail`),
    })),
    chart: {
      title: t(`seg${i}_chart_title`),
      unit: t(`seg${i}_chart_unit`),
      bars: [...s.bars],
    },
  }));
}

/* ============================================================
   Grafico de barras antes/depois (SVG)
   ============================================================ */

const MiniChart = ({
  data,
  color,
  legendBefore,
  legendAfter,
}: {
  data: SegmentData['chart'];
  color: string;
  legendBefore: string;
  legendAfter: string;
}) => {
  const maxVal = Math.max(...data.bars.flatMap((b) => [b.antes, b.depois])) * 1.15;
  const barW = 24;
  const gap = 8;
  const groupW = barW * 2 + gap;
  const groupGap = 20;
  const chartH = 120;
  const chartW = data.bars.length * (groupW + groupGap) - groupGap;

  return (
    <div>
      <div className="flex items-center justify-between mb-3">
        <span className="text-[13px] text-white/50">{data.title}</span>
        <div className="flex items-center gap-4 text-[11px]">
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-sm bg-white/15" />
            <span className="text-white/30">{legendBefore}</span>
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-sm" style={{ background: color }} />
            <span className="text-white/50">{legendAfter}</span>
          </span>
        </div>
      </div>
      <svg width="100%" viewBox={`0 0 ${chartW + 20} ${chartH + 25}`} className="overflow-visible">
        {data.bars.map((bar, i) => {
          const x = i * (groupW + groupGap) + 10;
          const hAntes = (bar.antes / maxVal) * chartH;
          const hDepois = (bar.depois / maxVal) * chartH;
          return (
            <g key={bar.label}>
              <rect x={x} y={chartH - hAntes} width={barW} height={hAntes} rx={4} fill="rgba(255,255,255,0.08)" />
              <rect
                x={x + barW + gap}
                y={chartH - hDepois}
                width={barW}
                height={hDepois}
                rx={4}
                fill={color}
                fillOpacity={0.7}
              />
              <text
                x={x + groupW / 2}
                y={chartH + 16}
                textAnchor="middle"
                fill="rgba(255,255,255,0.25)"
                fontSize="11"
                fontFamily="system-ui"
              >
                {bar.label}
              </text>
            </g>
          );
        })}
        <line x1="0" y1={chartH} x2={chartW + 20} y2={chartH} stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
      </svg>
    </div>
  );
};

/* ============================================================
   Popup com flip 3D - gira e expande para o centro
   ============================================================ */

/* Paginas de odontologia (hardcoded, sem i18n por enquanto) */
interface OdontoPage {
  page: number;
  title: string;
  discovery: string;
  stats: { label: string; value: string }[];
  chart: (props?: { t?: (k: string) => string }) => JSX.Element;
}

const ODONTO_PAGES: OdontoPage[] = [
  {
    page: 1,
    title: 'O Caminho até os 30%',
    discovery:
      'Clínicas odontológicas com faturamento acima de R$ 5M/ano operam com margem líquida de 30%. Esta clínica está em 10.3%. As próximas descobertas mostram onde estão os 19.7 pontos perdidos.',
    stats: [
      { label: 'Margem referência', value: '30%' },
      { label: 'Margem atual', value: '10.3%' },
      { label: 'Gap', value: '19.7 pontos' },
    ],
    chart: () => <ChartMargem />,
  },
  {
    page: 2,
    title: 'Faturamento Real',
    discovery:
      'Apenas 90% da receita é efetivamente recebida — 9.8% vira inadimplência. A margem real é de 10.3%, com receita anual de R$ 6.6M',
    stats: [
      { label: 'Ticket médio', value: 'R$ 7.2k' },
      { label: 'Margem líquida', value: '10.3%' },
      { label: 'Recebimento efetivo', value: '90%' },
    ],
    chart: () => <ChartFaturamento />,
  },
  {
    page: 3,
    title: 'Funil de Pacientes',
    discovery:
      'De cada 100 leads, apenas 16 comparecem e 5 viram pacientes — 84% se perde antes da avaliação. Cada lead custou R$ 258 para adquirir',
    stats: [
      { label: 'Taxa conversão', value: '5%' },
      { label: 'Custo/lead', value: 'R$ 258' },
      { label: 'Comparecimento', value: '16%' },
    ],
    chart: () => (
      <ChartFunil
        t={(k: string) => {
          const map: Record<string, string> = {
            chart_funnel_leads: 'Leads',
            chart_funnel_attended: 'Avaliação',
            chart_funnel_closed: 'Venda',
          };
          return map[k] || k;
        }}
      />
    ),
  },
  {
    page: 4,
    title: 'Raio-X dos Custos',
    discovery:
      '90% da receita é consumida por custos operacionais — Estrutura (16%), Insumos (16%) e Dentistas (13%) lideram. Produção sozinha consome 44%',
    stats: [
      { label: 'Custo/receita', value: '89.7%' },
      { label: 'Produção', value: '44%' },
      { label: 'Vendas', value: '23%' },
    ],
    chart: () => <ChartCustos t={(k: string) => (k === 'chart_costs_label' ? 'Custo/Receita' : k)} />,
  },
  {
    page: 5,
    title: 'Quem Vende Mais',
    discovery:
      'O melhor vendedor converte 57% dos orçamentos enquanto o pior converte 38% — diferença de 1.5x na mesma clínica',
    stats: [
      { label: 'Melhor taxa', value: '57%' },
      { label: 'Pior taxa', value: '38%' },
      { label: 'Total vendas', value: '1.038' },
    ],
    chart: () => <ChartAvaliadores />,
  },
  {
    page: 6,
    title: 'Inadimplência Oculta',
    discovery: 'R$ 818 mil parados em 951 parcelas vencidas — 58% já passaram de 90 dias, média de 112 dias de atraso',
    stats: [
      { label: 'Valor em atraso', value: 'R$ 818k' },
      { label: 'Parcelas', value: '951' },
      { label: 'Média atraso', value: '112 dias' },
    ],
    chart: () => <ChartInadimplencia />,
  },
  {
    page: 7,
    title: 'ROI por Canal',
    discovery:
      'Indicação converte 8x mais que Facebook (27% vs 3.5%) — mas Facebook traz 16x mais volume. Google tem o pior ROI: 526 leads, só 13 vendas',
    stats: [
      { label: 'Indicação', value: '27.3%' },
      { label: 'Facebook', value: '3.5%' },
      { label: 'Google', value: '2.5%' },
    ],
    chart: () => <ChartCanais />,
  },
  {
    page: 8,
    title: 'Sazonalidade',
    discovery:
      'Agosto é o único mês com margem negativa — receita R$ 462k contra R$ 507k de despesa. Fevereiro é o melhor mês (R$ 598k). Variação anual de 29%',
    stats: [
      { label: 'Melhor mês', value: 'Fev R$ 598k' },
      { label: 'Pior mês', value: 'Ago R$ 462k' },
      { label: 'Variação', value: '29%' },
    ],
    chart: () => <ChartSazonalidade />,
  },
  {
    page: 9,
    title: 'Concentração 80/20',
    discovery:
      '20% dos pacientes geram metade do faturamento. Perder 1 paciente VIP equivale a perder 15 pacientes regulares',
    stats: [
      { label: 'Top 10%', value: '32% receita' },
      { label: 'Top 20%', value: '50% receita' },
      { label: 'Total pacientes', value: '1.470' },
    ],
    chart: () => <ChartPareto />,
  },
  {
    page: 10,
    title: 'Risco por Pagamento',
    discovery:
      '60% da receita vem de boletos — e 6% dos boletos viram inadimplência. Migrar 10% para PIX eliminaria R$ 130k em atraso',
    stats: [
      { label: 'Boleto', value: '60% receita' },
      { label: 'Inadimpl. boleto', value: '6%' },
      { label: 'PIX inadimpl.', value: '0%' },
    ],
    chart: () => <ChartPagamentos />,
  },
  {
    page: 11,
    title: 'Serviços Top',
    discovery:
      '4 procedimentos geram 75% da receita. Protocolo + Implante somam R$ 3.3M. Profilaxia tem 455 procedimentos mas gera apenas R$ 144k',
    stats: [
      { label: 'Top 4', value: '75% receita' },
      { label: 'Protocolo', value: 'R$ 1.8M' },
      { label: 'Implante', value: 'R$ 1.5M' },
    ],
    chart: () => <ChartServicos />,
  },
  {
    page: 12,
    title: 'Dispersão de Risco',
    discovery:
      'Contratos acima de R$ 15k com mais de 24 parcelas concentram 30% de inadimplência. Correlação de 0.49 entre valor e parcelamento — quanto maior o contrato, mais parcelas e mais risco',
    stats: [
      { label: 'Correlação', value: '0.49' },
      { label: 'Média parcelas', value: '12.7' },
      { label: 'Vendas c/ atraso', value: '21.4%' },
    ],
    chart: () => <ChartScatter />,
  },
  {
    page: 13,
    title: 'Sazonalidade por Canal',
    discovery:
      'Google converte 10.4% em maio (3x a média) mas cai para 2% em junho. Indicação explode em agosto (47%) enquanto Facebook fica estável o ano todo em 3-5%. Investir em Google só no Q2 economizaria 40% do budget',
    stats: [
      { label: 'Melhor combo', value: 'Google Mai 10.4%' },
      { label: 'Indicação pico', value: 'Ago 47%' },
      { label: 'Facebook range', value: '2.4-5.1%' },
    ],
    chart: () => <ChartSeasonChannel />,
  },
  {
    page: 14,
    title: 'Ticket Médio',
    discovery:
      'Ticket médio cai 41% de março (R$ 9.9k) para setembro (R$ 5.9k). Q1 concentra os melhores tickets — ajustar mix de serviços e pricing sazonal pode recuperar R$ 400k/ano',
    stats: [
      { label: 'Pico', value: 'Mar R$ 9.9k' },
      { label: 'Vale', value: 'Set R$ 5.9k' },
      { label: 'Variação', value: '-41%' },
    ],
    chart: () => <ChartTicket />,
  },
];

const ECOMMERCE_PAGES: OdontoPage[] = [
  {
    page: 1,
    title: 'Anatomia do Pedido',
    discovery:
      'De cada R$100 em vendas, sobram R$4 de lucro. Ads e produto consomem 63% da receita. Sem upsell, o e-commerce opera no limite do prejuizo',
    stats: [
      { label: 'Custo produto', value: '35%' },
      { label: 'Custo ads', value: '28%' },
      { label: 'Margem liquida', value: '4%' },
    ],
    chart: () => <ChartEcAnatomia />,
  },
  {
    page: 2,
    title: 'Funil de Conversao',
    discovery:
      'De 10.000 impressoes, 210 compram. O maior gargalo e do clique ao carrinho — 97% dos visitantes saem sem adicionar',
    stats: [
      { label: 'Impressoes>Clique', value: '3.2%' },
      { label: 'Clique>Compra', value: '0.21%' },
      { label: 'Abandono', value: '97%' },
    ],
    chart: () => <ChartEcFunil />,
  },
  {
    page: 3,
    title: 'Poder do Order Bump',
    discovery:
      'Order bump de R$47 com 32% de aceitacao eleva o AOV de R$127 para R$198. Sem alterar trafego, receita sobe 56%',
    stats: [
      { label: 'Sem bump', value: 'R$127' },
      { label: 'Com bump', value: 'R$198' },
      { label: 'Aumento', value: '+56%' },
    ],
    chart: () => <ChartEcBump />,
  },
  {
    page: 4,
    title: 'Cascata de Ofertas',
    discovery: 'A cascata bump>upsell>downsell adiciona R$44 ao pedido medio sem gastar 1 real a mais em ads',
    stats: [
      { label: 'AOV base', value: 'R$97' },
      { label: 'AOV efetivo', value: 'R$141' },
      { label: 'Ganho/pedido', value: '+R$44' },
    ],
    chart: () => <ChartEcCascata />,
  },
  {
    page: 5,
    title: 'Fadiga de Criativo',
    discovery:
      'CTR cai 56% nos primeiros 7 dias. Apos dia 10, o ROAS fica abaixo do break-even. Trocar criativo a cada 10 dias mantem performance',
    stats: [
      { label: 'CTR dia 1', value: '3.2%' },
      { label: 'CTR dia 30', value: '0.8%' },
      { label: 'Queda', value: '-75%' },
    ],
    chart: () => <ChartEcFadiga />,
  },
  {
    page: 6,
    title: 'ROAS por Canal',
    discovery: 'TikTok ultrapassou Facebook em ROAS no mes 3. Em 6 meses, TikTok subiu 50% enquanto Facebook caiu 26%',
    stats: [
      { label: 'TikTok', value: '4.2x' },
      { label: 'Facebook', value: '2.8x' },
      { label: 'Google', value: '3.4x' },
    ],
    chart: () => <ChartEcRoas />,
  },
  {
    page: 7,
    title: 'Abandono de Carrinho',
    discovery:
      '40% dos carrinhos morrem no calculo de frete. Frete gratis acima de R$150 recuperaria 23% dessas vendas',
    stats: [
      { label: 'Frete alto', value: '40%' },
      { label: 'Pgto recusado', value: '25%' },
      { label: 'Taxa abandono', value: '69.8%' },
    ],
    chart: () => <ChartEcCarrinho />,
  },
  {
    page: 8,
    title: 'Produto Heroi',
    discovery:
      'O produto heroi de R$49 paga o trafego com 3% de margem. O backend de R$297 entrega 45% de margem — e onde mora o lucro',
    stats: [
      { label: 'Entrada', value: 'R$49 / 3%' },
      { label: 'Backend', value: 'R$297 / 45%' },
      { label: 'Estrategia', value: 'Isca>Lucro' },
    ],
    chart: () => <ChartEcHeroi />,
  },
  {
    page: 9,
    title: 'Mapa de Conversao',
    discovery:
      'Domingo 20h-22h converte 2.4x mais que segunda de manha. Concentrar 40% do budget nesse horario otimiza ROAS em 35%',
    stats: [
      { label: 'Pico', value: 'Dom 20-22h' },
      { label: 'Vale', value: 'Seg 8-12h' },
      { label: 'Diferenca', value: '2.4x' },
    ],
    chart: () => <ChartEcHeatmap />,
  },
  {
    page: 10,
    title: 'Curva de Recompra',
    discovery:
      '28% dos clientes recompram em 90 dias — e gastam 2.4x mais no 2o pedido. Email de recompra no dia 15 aumenta taxa em 40%',
    stats: [
      { label: 'Recompra 90d', value: '28%' },
      { label: 'Ticket 2o pedido', value: '2.4x maior' },
      { label: 'Meta', value: '30%' },
    ],
    chart: () => <ChartEcRecompra />,
  },
  {
    page: 11,
    title: 'Estrategia de Frete',
    discovery:
      'Frete gratis acima de R$150 e o sweet spot: ticket sobe 36% e conversao 56%. Acima de R$200 o ticket sobe mais mas a conversao cai',
    stats: [
      { label: 'Cobrado', value: 'R$112 / 1.8%' },
      { label: 'Gratis >150', value: 'R$152 / 2.8%' },
      { label: 'Melhor', value: '>R$150' },
    ],
    chart: () => <ChartEcFrete />,
  },
  {
    page: 12,
    title: 'Distribuicao de Margem',
    discovery:
      'Sem upsell, 60% dos pedidos dao prejuizo. Com a cascata de ofertas, so 15% ficam no vermelho — e o lucro medio salta de R$4 para R$28',
    stats: [
      { label: 'Sem upsell', value: '60% prejuizo' },
      { label: 'Com upsell', value: '15% prejuizo' },
      { label: 'Lucro medio', value: 'R$4>R$28' },
    ],
    chart: () => <ChartEcMargem />,
  },
  {
    page: 13,
    title: 'LTV por Origem',
    discovery:
      'TikTok tem o menor ticket inicial (R$98) mas o maior LTV em 90 dias (R$310). Cliente jovem recompra 3x mais que Google',
    stats: [
      { label: 'TikTok LTV', value: 'R$310' },
      { label: 'Facebook LTV', value: 'R$245' },
      { label: 'Google LTV', value: 'R$195' },
    ],
    chart: () => <ChartEcLtv />,
  },
  {
    page: 14,
    title: 'Retargeting vs Frio',
    discovery:
      'Retargeting converte 6x mais que trafego frio a 1/6 do custo. Cada R$1 em remarketing gera R$11.30 — mas so 15% das lojas usam',
    stats: [
      { label: 'Conv. frio', value: '2.1%' },
      { label: 'Conv. retarget', value: '12.4%' },
      { label: 'ROAS retarget', value: '11.3x' },
    ],
    chart: () => <ChartEcRetarget />,
  },
];

const RESTAURANTE_PAGES: OdontoPage[] = [
  {
    page: 1,
    title: 'Anatomia do Prato',
    discovery:
      'De cada R$45 de um prato vendido, R$40 sao consumidos por ingredientes, mao de obra, aluguel, impostos e taxas de app. Sobram R$5 — margem de apenas 11%',
    stats: [
      { label: 'Preco prato', value: 'R$45' },
      { label: 'Custos totais', value: 'R$40' },
      { label: 'Margem', value: '11%' },
    ],
    chart: () => <ChartRestAnatomia />,
  },
  {
    page: 2,
    title: 'Funil de Pedidos',
    discovery:
      'De cada 100 impressoes no app de delivery, apenas 3.1 viram pedido. 97% dos visitantes saem antes de adicionar ao carrinho — o gargalo esta entre o clique e a decisao',
    stats: [
      { label: 'Impressoes>Clique', value: '12%' },
      { label: 'Clique>Pedido', value: '3.1%' },
      { label: 'Abandono', value: '97%' },
    ],
    chart: () => <ChartRestFunil />,
  },
  {
    page: 3,
    title: 'Mapa de Calor de Pedidos',
    discovery:
      'Sexta 20h e domingo 12h sao os picos absolutos de demanda. Terras e quartas entre 11-13h operam a 40% da capacidade — oportunidade de promocao off-peak',
    stats: [
      { label: 'Pico 1', value: 'Sex 20h' },
      { label: 'Pico 2', value: 'Dom 12h' },
      { label: 'Menor demanda', value: 'Seg 11h' },
    ],
    chart: () => <ChartRestHorario />,
  },
  {
    page: 4,
    title: 'Poder do Combo',
    discovery:
      'Ticket medio sobe 50% com estrategia de combo — de R$32 para R$48 por pedido. Sem alterar o volume de clientes, a receita sobe proporcional',
    stats: [
      { label: 'Sem combo', value: 'R$32' },
      { label: 'Com combo', value: 'R$48' },
      { label: 'Aumento', value: '+50%' },
    ],
    chart: () => <ChartRestCombo />,
  },
  {
    page: 5,
    title: 'Desperdicio de Pereciveis',
    discovery:
      'Aproveitamento cai de 100% para 30% em 5 dias. Apos dia 3, ja esta abaixo do limite seguro de 70%. Compras menores e mais frequentes economizam 15% em insumos',
    stats: [
      { label: 'Dia 0', value: '100%' },
      { label: 'Dia 3', value: '60%' },
      { label: 'Limite seguro', value: '70%' },
    ],
    chart: () => <ChartRestDesperdicio />,
  },
  {
    page: 6,
    title: 'iFood vs Delivery Proprio',
    discovery:
      'Delivery proprio opera com margem de 28% contra 8% no iFood — 3.5x melhor. Migrar 20% do volume para canal proprio recupera R$12k/ano em comissoes',
    stats: [
      { label: 'Margem iFood', value: '8%' },
      { label: 'Margem proprio', value: '28%' },
      { label: 'Diferenca', value: '3.5x' },
    ],
    chart: () => <ChartRestCanal />,
  },
  {
    page: 7,
    title: 'Ocupacao por Dia',
    discovery:
      'Sexta e sabado operam a 88-92% de ocupacao enquanto segunda fica em 45%. Equilibrar a demanda com promocoes seg-qua pode elevar a receita em 20%',
    stats: [
      { label: 'Sabado', value: '92%' },
      { label: 'Sexta', value: '88%' },
      { label: 'Segunda', value: '45%' },
    ],
    chart: () => <ChartRestOcupacao />,
  },
  {
    page: 8,
    title: 'Composicao do CMV',
    discovery:
      'Carnes sozinhas representam 42% do custo de mercadoria vendida. Hortifruti (18%) e bebidas (15%) completam 75%. Negociar carnes pode reduzir o CMV em 8%',
    stats: [
      { label: 'Carnes', value: '42%' },
      { label: 'Hortifruti', value: '18%' },
      { label: 'Bebidas', value: '15%' },
    ],
    chart: () => <ChartRestCMV />,
  },
  {
    page: 9,
    title: 'Retencao de Clientes',
    discovery:
      '48% dos clientes retornam em 90 dias, mas a meta e 50%. O salto maior e entre 30-60 dias (+7pp) — programa de fidelidade ativado no dia 30 pode fechar o gap',
    stats: [
      { label: 'Retorno 30d', value: '35%' },
      { label: 'Retorno 90d', value: '48%' },
      { label: 'Meta', value: '50%' },
    ],
    chart: () => <ChartRestRetencao />,
  },
  {
    page: 10,
    title: 'Nota vs Volume',
    discovery:
      'Nota no app subiu de 3.5 para 4.7 em 6 meses, e pedidos/dia dobraram de 40 para 85. Correlacao direta — cada 0.5 ponto de nota gera +35% de pedidos',
    stats: [
      { label: 'Nota inicial', value: '3.5' },
      { label: 'Nota atual', value: '4.7' },
      { label: 'Pedidos/dia', value: '40>85' },
    ],
    chart: () => <ChartRestAvaliacao />,
  },
  {
    page: 11,
    title: 'Top 5 Pratos',
    discovery:
      'Hamburguer (28%) e pizza (22%) geram metade do faturamento. Os 5 pratos mais vendidos somam 85% — concentracao alta, risco se o carro-chefe perder apelo',
    stats: [
      { label: 'Hamburguer', value: '28%' },
      { label: 'Pizza', value: '22%' },
      { label: 'Top 5', value: '85%' },
    ],
    chart: () => <ChartRestMix />,
  },
  {
    page: 12,
    title: 'Sazonalidade Anual',
    discovery:
      'Dezembro e o pico absoluto (R$180k) e fevereiro o vale (R$95k) — variacao de 89%. Planejar estoque e equipe para esses extremos evita desperdicio e ruptura',
    stats: [
      { label: 'Pico', value: 'Dez R$180k' },
      { label: 'Vale', value: 'Fev R$95k' },
      { label: 'Variacao', value: '89%' },
    ],
    chart: () => <ChartRestSazonalidade />,
  },
  {
    page: 13,
    title: 'Custos Fixos vs Variaveis',
    discovery:
      'Custos fixos concentrados em R$28k/mes (aluguel, folha) com pouca variacao. Custos variaveis ficam em R$15k mas com cauda longa — imprevisibilidade e o risco',
    stats: [
      { label: 'Fixos', value: 'R$28k/mes' },
      { label: 'Variaveis', value: 'R$15k/mes' },
      { label: 'Risco', value: 'Fixos altos' },
    ],
    chart: () => <ChartRestFixoVar />,
  },
  {
    page: 14,
    title: 'Margem por Canal',
    discovery:
      'Delivery proprio tem a melhor margem (28%) com 20% do volume. iFood puxa o volume (35%) mas com margem de apenas 8%. Rebalancear para proprio gera +R$25k/ano',
    stats: [
      { label: 'Del. Proprio', value: '28% margem' },
      { label: 'Salao', value: '22% margem' },
      { label: 'iFood', value: '8% margem' },
    ],
    chart: () => <ChartRestMargemCanal />,
  },
];

const ADVOCACIA_PAGES: OdontoPage[] = [
  {
    page: 1,
    title: 'Anatomia do Honorario',
    discovery:
      'De cada R$15k de honorario, R$12.5k sao consumidos por impostos, aluguel, pessoal e sistemas. Sobram R$2.5k — margem de 17%. Escritorios de ponta chegam a 30%',
    stats: [
      { label: 'Honorario', value: 'R$15k' },
      { label: 'Custos', value: 'R$12.5k' },
      { label: 'Margem', value: '17%' },
    ],
    chart: () => <ChartAdvAnatomia />,
  },
  {
    page: 2,
    title: 'Funil Juridico',
    discovery:
      'De cada 100 consultas iniciais, apenas 18 viram contrato e 12 pagam integralmente. 88% dos potenciais clientes desistem antes de assinar',
    stats: [
      { label: 'Consulta>Contrato', value: '18%' },
      { label: 'Pag. Integral', value: '12%' },
      { label: 'Perda total', value: '88%' },
    ],
    chart: () => <ChartAdvFunil />,
  },
  {
    page: 3,
    title: 'Tempo por Area',
    discovery:
      'Tributario leva 24 meses em media para resolucao enquanto trabalhista leva 8. O dinheiro fica preso de 8 a 24 meses dependendo da area — fluxo de caixa e critico',
    stats: [
      { label: 'Tributario', value: '24 meses' },
      { label: 'Criminal', value: '18 meses' },
      { label: 'Trabalhista', value: '8 meses' },
    ],
    chart: () => <ChartAdvTempo />,
  },
  {
    page: 4,
    title: 'Avulso vs Contrato',
    discovery:
      'Honorario avulso de R$3.5k gera receita unica. Contrato mensal de R$2.8k gera LTV de R$33.6k/ano — 9.6x mais valor no mesmo cliente',
    stats: [
      { label: 'Avulso', value: 'R$3.5k' },
      { label: 'Mensal', value: 'R$2.8k/mes' },
      { label: 'LTV anual', value: 'R$33.6k' },
    ],
    chart: () => <ChartAdvTicket />,
  },
  {
    page: 5,
    title: 'Taxa de Exito',
    discovery:
      'Trabalhista tem taxa de exito de 72% contra 45% do tributario — 27 pontos de diferenca. Focar na area com melhor taxa otimiza receita e reputacao',
    stats: [
      { label: 'Trabalhista', value: '72%' },
      { label: 'Tributario', value: '45%' },
      { label: 'Diferenca', value: '+27pp' },
    ],
    chart: () => <ChartAdvExito />,
  },
  {
    page: 6,
    title: 'Inadimplencia por Cliente',
    discovery:
      'Pessoa fisica inadimple 32% enquanto grandes empresas ficam em 5% — 6.4x mais risco. Migrar 10% da carteira PF para PME reduz inadimplencia em 40%',
    stats: [
      { label: 'PF', value: '32%' },
      { label: 'PME', value: '15%' },
      { label: 'Grande Emp.', value: '5%' },
    ],
    chart: () => <ChartAdvInadimplencia />,
  },
  {
    page: 7,
    title: 'Captacao de Clientes',
    discovery:
      '45% dos clientes vem por indicacao — o canal mais forte mas tambem o mais fragil. Google (22%) e o unico escalavel. Diversificar canais reduz dependencia',
    stats: [
      { label: 'Indicacao', value: '45%' },
      { label: 'Google', value: '22%' },
      { label: 'OAB', value: '12%' },
    ],
    chart: () => <ChartAdvCaptacao />,
  },
  {
    page: 8,
    title: 'Alocacao de Horas',
    discovery:
      'Apenas 55% do tempo do advogado gera receita diretamente. 25% vai para administrativo e 12% para comercial — quase metade do tempo e improdutivo',
    stats: [
      { label: 'Produtivas', value: '55%' },
      { label: 'Administrativo', value: '25%' },
      { label: 'Comercial', value: '12%' },
    ],
    chart: () => <ChartAdvHoras />,
  },
  {
    page: 9,
    title: 'Recorrencia de Clientes',
    discovery:
      '52% dos clientes retornam em 24 meses — meta e 60%. O salto maior e entre 6-12 meses (+10pp). Nurturing ativo nesse periodo pode fechar o gap',
    stats: [
      { label: 'Retorno 12m', value: '38%' },
      { label: 'Retorno 24m', value: '52%' },
      { label: 'Meta', value: '60%' },
    ],
    chart: () => <ChartAdvRecorrencia />,
  },
  {
    page: 10,
    title: 'Custo por Processo',
    discovery:
      'Cada processo custa R$3.2k antes de gerar receita — custas (R$1.2k), pericias (R$0.8k) e pesquisa (R$0.6k) lideram. Capital de giro e essencial',
    stats: [
      { label: 'Custas', value: 'R$1.2k' },
      { label: 'Pericias', value: 'R$0.8k' },
      { label: 'Total/processo', value: 'R$3.2k' },
    ],
    chart: () => <ChartAdvCusto />,
  },
  {
    page: 11,
    title: 'Sazonalidade Juridica',
    discovery:
      'Marco (IRPF) e setembro (trabalhista) sao os picos de demanda. Julho e dezembro sao os vales — recesso forense impacta diretamente a captacao',
    stats: [
      { label: 'Pico 1', value: 'Mar (IRPF)' },
      { label: 'Pico 2', value: 'Set (Trab.)' },
      { label: 'Vales', value: 'Jul/Dez' },
    ],
    chart: () => <ChartAdvSazonalidade />,
  },
  {
    page: 12,
    title: 'Contencioso vs Consultoria',
    discovery:
      'Consultoria preventiva tem margem de 45% contra 15% do contencioso — 3x maior. Migrar 20% da carteira para consultoria gera mais lucro com menos risco',
    stats: [
      { label: 'Contencioso', value: '15%' },
      { label: 'Consultoria', value: '45%' },
      { label: 'Diferenca', value: '3x' },
    ],
    chart: () => <ChartAdvConsultoria />,
  },
  {
    page: 13,
    title: 'LTV por Segmento',
    discovery:
      'Corporativo tem LTV de R$180k contra R$8k do PF — 22x mais. PME (R$42k) e o sweet spot: volume razoavel com ticket alto. Focar em PME/Corporativo maximiza receita',
    stats: [
      { label: 'PF LTV', value: 'R$8k' },
      { label: 'PME LTV', value: 'R$42k' },
      { label: 'Corporativo LTV', value: 'R$180k' },
    ],
    chart: () => <ChartAdvLtv />,
  },
  {
    page: 14,
    title: 'Presencial vs Digital',
    discovery:
      'Atendimento digital permite 8.5 clientes/dia contra 3.2 do presencial — 2.7x mais eficiente. Escalabilidade sem custo fixo adicional',
    stats: [
      { label: 'Presencial', value: '3.2/dia' },
      { label: 'Digital', value: '8.5/dia' },
      { label: 'Eficiencia', value: '2.7x' },
    ],
    chart: () => <ChartAdvDigital />,
  },
];

const AGENCIA_PAGES: OdontoPage[] = [
  {
    page: 1,
    title: 'Anatomia do Fee',
    discovery:
      'De cada R$10k de fee, R$8k sao consumidos — equipe (R$3.5k), ferramentas (R$2k) e impostos (R$1.2k) lideram. Margem de 20% exige eficiencia operacional',
    stats: [
      { label: 'Fee mensal', value: 'R$10k' },
      { label: 'Custos', value: 'R$8k' },
      { label: 'Margem', value: '20%' },
    ],
    chart: () => <ChartAgAnatomia />,
  },
  {
    page: 2,
    title: 'Funil Comercial',
    discovery:
      'De cada 100 leads, apenas 8 fecham contrato. 92% nao chegam sequer a fase de proposta — o gargalo esta entre lead e reuniao (65% de perda)',
    stats: [
      { label: 'Lead>Reuniao', value: '35%' },
      { label: 'Reuniao>Proposta', value: '18%' },
      { label: 'Fechamento', value: '8%' },
    ],
    chart: () => <ChartAgFunil />,
  },
  {
    page: 3,
    title: 'ROAS com IA vs sem IA',
    discovery:
      'Com IA, ROAS sobe de 2.8x para 4.5x em 6 meses. Sem IA, ROAS cai para 2.2x no mesmo periodo — a diferenca cresce a cada mes por otimizacao automatica',
    stats: [
      { label: 'Com IA (6m)', value: '4.5x' },
      { label: 'Sem IA (6m)', value: '2.2x' },
      { label: 'Gap', value: '2x' },
    ],
    chart: () => <ChartAgRoas />,
  },
  {
    page: 4,
    title: 'Churn de Clientes',
    discovery:
      '62% dos clientes saem em 12 meses. A curva cruza a zona critica de 50% no mes 9 — acoes de retencao antes do mes 6 sao decisivas para inverter a tendencia',
    stats: [
      { label: 'Retencao 6m', value: '65%' },
      { label: 'Retencao 12m', value: '38%' },
      { label: 'Perda total', value: '62%' },
    ],
    chart: () => <ChartAgChurn />,
  },
  {
    page: 5,
    title: 'Fee Basico vs Performance',
    discovery:
      'Fee basico de R$3.5k sobe para R$8.2k com modelo de performance — aumento de 134%. Alinhar incentivos com resultados do cliente e a chave',
    stats: [
      { label: 'Fee basico', value: 'R$3.5k' },
      { label: 'Fee+Perform.', value: 'R$8.2k' },
      { label: 'Aumento', value: '+134%' },
    ],
    chart: () => <ChartAgTicket />,
  },
  {
    page: 6,
    title: 'Alocacao de Horas',
    discovery:
      'Apenas 45% do tempo gera valor direto ao cliente. Relatorios (22%) e reunioes (18%) consomem 40% — automacao de relatorios pode liberar 15 horas/semana',
    stats: [
      { label: 'Execucao', value: '45%' },
      { label: 'Relatorios', value: '22%' },
      { label: 'Reunioes', value: '18%' },
    ],
    chart: () => <ChartAgHoras />,
  },
  {
    page: 7,
    title: 'Mix de Receita',
    discovery:
      '55% da receita vem de fee fixo (estavel) e 20% de success fee (volatil). 75% e previsivel — meta saudavel e manter fee fixo acima de 60%',
    stats: [
      { label: 'Fee fixo', value: '55%' },
      { label: 'Success fee', value: '20%' },
      { label: 'Previsivel', value: '75%' },
    ],
    chart: () => <ChartAgMix />,
  },
  {
    page: 8,
    title: 'NPS vs Retencao',
    discovery:
      'Agencias com NPS 90 retem 95% dos clientes enquanto NPS 20 retem apenas 40%. Cada 10 pontos de NPS gera +8% de retencao — investir em satisfacao e retorno direto',
    stats: [
      { label: 'NPS 90', value: '95% retencao' },
      { label: 'NPS 20', value: '40% retencao' },
      { label: 'Correlacao', value: 'Forte' },
    ],
    chart: () => <ChartAgNps />,
  },
  {
    page: 9,
    title: 'Margem por Servico',
    discovery:
      'Consultoria tem margem de 55% enquanto design fica em 18%. Gestao de trafego (35%) e o servico que combina volume e margem — focar nesse mix otimiza lucro',
    stats: [
      { label: 'Consultoria', value: '55%' },
      { label: 'Gestao trafego', value: '35%' },
      { label: 'Design', value: '18%' },
    ],
    chart: () => <ChartAgMargem />,
  },
  {
    page: 10,
    title: 'Sazonalidade',
    discovery:
      'Q4 e o pico por Black Friday e orcamentos de final de ano. Q1 e o vale — queda de 35% na demanda. Reservar caixa no Q4 para sobreviver ao Q1 e essencial',
    stats: [
      { label: 'Pico', value: 'Nov-Dez' },
      { label: 'Vale', value: 'Jan-Fev' },
      { label: 'Variacao', value: '2.8x' },
    ],
    chart: () => <ChartAgSazonalidade />,
  },
  {
    page: 11,
    title: 'Concentracao 80/20',
    discovery:
      '20% dos clientes geram 65% da receita — risco alto de concentracao. Perder 1 cliente grande equivale a perder 10 pequenos. Diversificar a base e urgente',
    stats: [
      { label: 'Top 20%', value: '65% receita' },
      { label: 'Medio 30%', value: '25% receita' },
      { label: 'Cauda 50%', value: '10% receita' },
    ],
    chart: () => <ChartAgPareto />,
  },
  {
    page: 12,
    title: 'CAC por Canal',
    discovery:
      'Indicacao custa R$200 por cliente contra R$2k de eventos. CAC medio e R$1.1k — indicacao e 5.5x mais eficiente. Programa de referral e o melhor investimento',
    stats: [
      { label: 'Indicacao', value: 'R$200' },
      { label: 'Evento', value: 'R$2k' },
      { label: 'CAC medio', value: 'R$1.1k' },
    ],
    chart: () => <ChartAgCac />,
  },
  {
    page: 13,
    title: 'LTV por Porte',
    discovery:
      'Enterprise tem LTV de R$300k contra R$18k de startup — 16x mais. PME (R$72k) e o segmento com melhor relacao esforco/retorno para a maioria das agencias',
    stats: [
      { label: 'Startup LTV', value: 'R$18k' },
      { label: 'PME LTV', value: 'R$72k' },
      { label: 'Enterprise LTV', value: 'R$300k' },
    ],
    chart: () => <ChartAgLtv />,
  },
  {
    page: 14,
    title: 'Produtividade com Automacao',
    discovery:
      'Sem automacao, cada analista gerencia 12 clientes. Com automacao sobe para 28 — 2.3x mais produtivo. Isso libera capacidade sem contratar, aumentando margem',
    stats: [
      { label: 'Sem automacao', value: '12 clientes' },
      { label: 'Com automacao', value: '28 clientes' },
      { label: 'Ganho', value: '2.3x' },
    ],
    chart: () => <ChartAgProdutividade />,
  },
];

const ACADEMIA_PAGES: OdontoPage[] = [
  {
    page: 1,
    title: 'Anatomia da Mensalidade',
    discovery:
      'De cada R$150 de mensalidade, R$115 sao consumidos — aluguel (R$35), folha (R$28) e equipamentos (R$15) lideram. Sobram R$35, margem de 23%',
    stats: [
      { label: 'Mensalidade', value: 'R$150' },
      { label: 'Custos', value: 'R$115' },
      { label: 'Margem', value: '23%' },
    ],
    chart: () => <ChartAcadAnatomia />,
  },
  {
    page: 2,
    title: 'Funil de Matricula',
    discovery:
      'De cada 100 visitantes, 55 fazem aula experimental mas apenas 22 matriculam. Apos 3 meses, so 14 continuam — 86% perdem-se antes de criar o habito',
    stats: [
      { label: 'Visita>Aula exp.', value: '55%' },
      { label: 'Matricula', value: '22%' },
      { label: 'Ativo 3m', value: '14%' },
    ],
    chart: () => <ChartAcadFunil />,
  },
  {
    page: 3,
    title: 'Churn de Alunos',
    discovery:
      '82% dos alunos cancelam em 12 meses. Aos 3 meses ja perdeu 38% — os primeiros 90 dias sao decisivos. Acompanhamento proximo nesse periodo reduz churn em 25%',
    stats: [
      { label: 'Retencao 3m', value: '62%' },
      { label: 'Retencao 12m', value: '18%' },
      { label: 'Churn total', value: '82%' },
    ],
    chart: () => <ChartAcadChurn />,
  },
  {
    page: 4,
    title: 'Mapa de Ocupacao',
    discovery:
      'Segunda 18h chega a 95% de ocupacao enquanto domingo manha fica em 3%. Desbalanceamento de 30x entre pico e vale — horarios off-peak sao receita desperdicada',
    stats: [
      { label: 'Pico', value: 'Seg 18h 95%' },
      { label: 'Vazio', value: 'Dom 6h 3%' },
      { label: 'Desbalanco', value: '30x' },
    ],
    chart: () => <ChartAcadHorario />,
  },
  {
    page: 5,
    title: 'Upgrade de Plano',
    discovery:
      'Plano basico de R$99 sobe para R$249 com personal — aumento de 151%. Receita por aluno sobe 2.5x sem ocupar espaco adicional, apenas tempo do instrutor',
    stats: [
      { label: 'Basico', value: 'R$99' },
      { label: '+Personal', value: 'R$249' },
      { label: 'Aumento', value: '+151%' },
    ],
    chart: () => <ChartAcadUpgrade />,
  },
  {
    page: 6,
    title: 'Retencao com App',
    discovery:
      'Alunos com app de acompanhamento retem 55% em 12 meses contra 28% sem app — quase o dobro. O app cria engajamento e habito, os 2 fatores mais criticos',
    stats: [
      { label: 'Sem app 12m', value: '28%' },
      { label: 'Com app 12m', value: '55%' },
      { label: 'Diferenca', value: '2x' },
    ],
    chart: () => <ChartAcadRetencao />,
  },
  {
    page: 7,
    title: 'Mix de Receita',
    discovery:
      '65% da receita vem de mensalidades recorrentes. Personal (18%) e o complemento com maior margem. Loja e suplementos somam 13% mas com margem acima de 40%',
    stats: [
      { label: 'Mensalidade', value: '65%' },
      { label: 'Personal', value: '18%' },
      { label: 'Loja+Suplem.', value: '13%' },
    ],
    chart: () => <ChartAcadMix />,
  },
  {
    page: 8,
    title: 'Curva de Ocupacao Diaria',
    discovery:
      'Pico as 18h (92%) com vale as 14h (15%) — 77% da capacidade ociosa no meio da tarde. Promocoes para horario off-peak podem aumentar receita em 20%',
    stats: [
      { label: 'Pico 18h', value: '92%' },
      { label: 'Vale 14h', value: '15%' },
      { label: 'Ocioso', value: '77%' },
    ],
    chart: () => <ChartAcadOcupacao />,
  },
  {
    page: 9,
    title: 'Custo por Aluno',
    discovery:
      'Custo total de R$98/aluno com margem de R$52 (35%). Espaco (R$35) e instrutor (R$28) representam 64% dos custos — escala e o caminho para diluir fixos',
    stats: [
      { label: 'Custo/aluno', value: 'R$98' },
      { label: 'Margem/aluno', value: 'R$52' },
      { label: 'Margem %', value: '35%' },
    ],
    chart: () => <ChartAcadCusto />,
  },
  {
    page: 10,
    title: 'Sazonalidade de Matriculas',
    discovery:
      'Janeiro concentra 3x mais matriculas que abril — efeito "ano novo, vida nova". Novembro tem 2o pico (verao). Planejamento de caixa deve cobrir o vale marco-maio',
    stats: [
      { label: 'Pico', value: 'Janeiro' },
      { label: '2o pico', value: 'Novembro' },
      { label: 'Vale', value: 'Abr (25%)' },
    ],
    chart: () => <ChartAcadSazonalidade />,
  },
  {
    page: 11,
    title: 'Modalidades Populares',
    discovery:
      'Musculacao domina com 62% dos alunos, funcional fica em 18%. As 4 ultimas modalidades somam apenas 20% — o foco deve ser musculacao + funcional que somam 80%',
    stats: [
      { label: 'Musculacao', value: '62%' },
      { label: 'Funcional', value: '18%' },
      { label: 'Top 2', value: '80%' },
    ],
    chart: () => <ChartAcadServicos />,
  },
  {
    page: 12,
    title: 'CAC vs LTV',
    discovery:
      'CAC de R$180 com LTV de R$1.680 — ROAS de 9.3x. Media de 14 meses de permanencia. Cada R$1 investido em marketing retorna R$9,30 ao longo do ciclo do aluno',
    stats: [
      { label: 'CAC', value: 'R$180' },
      { label: 'LTV', value: 'R$1.680' },
      { label: 'ROAS', value: '9.3x' },
    ],
    chart: () => <ChartAcadCacLtv />,
  },
  {
    page: 13,
    title: 'Inadimplencia por Atraso',
    discovery:
      '45% da inadimplencia e de apenas 1 mes — recuperavel com lembrete automatico. Apos 4 meses, 15% vira perda certa. Cobranca ativa nos primeiros 30 dias recupera 60%',
    stats: [
      { label: '1 mes', value: '45%' },
      { label: '2 meses', value: '25%' },
      { label: '4+ meses', value: '15%' },
    ],
    chart: () => <ChartAcadInadimplencia />,
  },
  {
    page: 14,
    title: 'Captacao Digital vs Tradicional',
    discovery:
      'Captacao digital com IA gera 42 matriculas/mes contra 15 do tradicional — aumento de 180%. IA qualifica leads automaticamente, triplicando a eficiencia comercial',
    stats: [
      { label: 'Tradicional', value: '15 matr/mes' },
      { label: 'Digital+IA', value: '42 matr/mes' },
      { label: 'Aumento', value: '+180%' },
    ],
    chart: () => <ChartAcadDigital />,
  },
];

const IMOBILIARIA_PAGES: OdontoPage[] = [
  {
    page: 1,
    title: 'Anatomia da Comissao',
    discovery:
      'Venda de R$600k a 3% gera R$18k de comissao, mas R$15k sao consumidos por impostos, corretor, marketing e escritorio. Sobram R$3k — margem de 17%',
    stats: [
      { label: 'Comissao', value: 'R$18k' },
      { label: 'Custos', value: 'R$15k' },
      { label: 'Margem', value: '17%' },
    ],
    chart: () => <ChartImobAnatomia />,
  },
  {
    page: 2,
    title: 'Funil Imobiliario',
    discovery:
      'De cada 100 leads, apenas 2.5 chegam a escritura. O maior gargalo e lead>visita (78% de perda) — qualificar leads antes da visita economiza tempo e dinheiro',
    stats: [
      { label: 'Lead>Visita', value: '22%' },
      { label: 'Visita>Proposta', value: '8%' },
      { label: 'Escritura', value: '2.5%' },
    ],
    chart: () => <ChartImobFunil />,
  },
  {
    page: 3,
    title: 'Ciclo de Venda',
    discovery:
      'Terreno leva 120 dias para vender contra 45 de apartamento — 2.7x mais tempo. Dinheiro preso por meses impacta o fluxo de caixa do corretor e da imobiliaria',
    stats: [
      { label: 'Apartamento', value: '45 dias' },
      { label: 'Casa', value: '72 dias' },
      { label: 'Terreno', value: '120 dias' },
    ],
    chart: () => <ChartImobCiclo />,
  },
  {
    page: 4,
    title: 'Ticket por Regiao',
    discovery:
      'Zona Sul tem ticket medio de R$450k contra R$180k do interior — 2.5x maior. Focar em regioes premium eleva a comissao media sem aumentar o esforco proporcional',
    stats: [
      { label: 'Zona Sul', value: 'R$450k' },
      { label: 'Zona Oeste', value: 'R$380k' },
      { label: 'Interior', value: 'R$180k' },
    ],
    chart: () => <ChartImobTicket />,
  },
  {
    page: 5,
    title: 'Ranking de Corretores',
    discovery:
      'Top 2 corretores fazem 30 vendas (65% do total) enquanto os 3 restantes somam 16. Efeito Pareto classico — treinar a base e contratar perfil do top performer',
    stats: [
      { label: 'Corretor A', value: '18 vendas' },
      { label: 'Corretor B', value: '12 vendas' },
      { label: 'Top 2', value: '65% total' },
    ],
    chart: () => <ChartImobCorretor />,
  },
  {
    page: 6,
    title: 'Sazonalidade Imobiliaria',
    discovery:
      'Picos em marco e set-out com queda forte em jun-jul. Variacao de 2.5x entre pico e vale — investir em marketing antes dos picos maximiza retorno',
    stats: [
      { label: 'Picos', value: 'Mar/Set-Out' },
      { label: 'Baixa', value: 'Jun-Jul' },
      { label: 'Variacao', value: '2.5x' },
    ],
    chart: () => <ChartImobSazonalidade />,
  },
  {
    page: 7,
    title: 'Captacao por Canal',
    discovery:
      'Portais (35%) e indicacao (28%) geram 63% dos leads. Placa (15%) e surpreendentemente forte para o custo. Instagram (12%) cresce mas com menor conversao',
    stats: [
      { label: 'Portais', value: '35%' },
      { label: 'Indicacao', value: '28%' },
      { label: 'Placa', value: '15%' },
    ],
    chart: () => <ChartImobCanal />,
  },
  {
    page: 8,
    title: 'Lead Esfriando',
    discovery:
      'Lead perde 60% do interesse em 15 dias e 96% em 90 dias. Resposta em ate 24h e critica — apos 7 dias, 35% ja desistiu. Speed-to-lead e o diferencial competitivo',
    stats: [
      { label: 'Dia 7', value: '65%' },
      { label: 'Dia 15', value: '40%' },
      { label: 'Dia 90', value: '4%' },
    ],
    chart: () => <ChartImobTempo />,
  },
  {
    page: 9,
    title: 'Composicao do Portfolio',
    discovery:
      'Residencial venda domina com 40%, seguido por aluguel residencial (25%). Comercial soma 35% do portfolio — diversificacao entre venda e aluguel estabiliza receita',
    stats: [
      { label: 'Resid. Venda', value: '40%' },
      { label: 'Resid. Aluguel', value: '25%' },
      { label: 'Comercial', value: '35%' },
    ],
    chart: () => <ChartImobMix />,
  },
  {
    page: 10,
    title: 'Mapa de Vacancia',
    discovery:
      'Zona Sul tem menor vacancia (3-5%) enquanto salas comerciais no Oeste chegam a 30%. Salas comerciais sao o segmento mais arriscado — 6x mais vacancia que residencial',
    stats: [
      { label: 'Casa Sul', value: '3%' },
      { label: 'Sala Oeste', value: '30%' },
      { label: 'Maior risco', value: 'Sala comerc.' },
    ],
    chart: () => <ChartImobVacancia />,
  },
  {
    page: 11,
    title: 'Volume vs Comissao',
    discovery:
      'Alto volume de vendas permite negociar comissao menor (3%) mas com receita total maior. Baixo volume exige comissao de 6% para viabilizar. Escala e poder de barganha',
    stats: [
      { label: 'Baixo vol.', value: '6% comissao' },
      { label: 'Alto vol.', value: '3% comissao' },
      { label: 'Tendencia', value: 'Inversamente prop.' },
    ],
    chart: () => <ChartImobComissao />,
  },
  {
    page: 12,
    title: 'Retencao de Proprietarios',
    discovery:
      '72% renovam no 1o ano mas cai para 35% em 5 anos — perda de metade da carteira. Programa de relacionamento ativo e relatorios de mercado aumentam retencao em 30%',
    stats: [
      { label: '1 ano', value: '72%' },
      { label: '3 anos', value: '48%' },
      { label: '5 anos', value: '35%' },
    ],
    chart: () => <ChartImobRetencao />,
  },
  {
    page: 13,
    title: 'ROI por Canal',
    discovery:
      'Portal X tem ROI de 27x (R$2k investido gera R$54k em vendas). Google tem ROI de 14x com custo maior (R$3k). Portais especializados sao o melhor investimento',
    stats: [
      { label: 'Portal X', value: 'ROI 27x' },
      { label: 'Portal Y', value: 'ROI 24x' },
      { label: 'Google', value: 'ROI 14x' },
    ],
    chart: () => <ChartImobRoi />,
  },
  {
    page: 14,
    title: 'Locacao vs Venda',
    discovery:
      'Locacao tem margem de 12% com receita recorrente contra 3% da venda (pontual). Margem 4x maior e previsibilidade — carteira de locacao e o alicerce do negocio',
    stats: [
      { label: 'Locacao', value: '12% recorrente' },
      { label: 'Venda', value: '3% pontual' },
      { label: 'Diferenca', value: '4x margem' },
    ],
    chart: () => <ChartImobLocVenda />,
  },
];

const CONTABILIDADE_PAGES: OdontoPage[] = [
  {
    page: 1,
    title: 'Anatomia do Honorario',
    discovery:
      'De cada R$1.200 de honorario, R$880 sao consumidos — pessoal (R$350), sistemas (R$180) e impostos (R$120) lideram. Margem de 27% (R$320/cliente)',
    stats: [
      { label: 'Honorario', value: 'R$1.200' },
      { label: 'Custos', value: 'R$880' },
      { label: 'Margem', value: '27%' },
    ],
    chart: () => <ChartContAnatomia />,
  },
  {
    page: 2,
    title: 'Funil de Captacao',
    discovery:
      'De cada 100 indicacoes, 48 aceitam reuniao e 15 viram cliente. Indicacao e o canal principal mas com conversao de apenas 15% — qualificar antes da reuniao e essencial',
    stats: [
      { label: 'Indicacao>Reuniao', value: '48%' },
      { label: 'Reuniao>Proposta', value: '25%' },
      { label: 'Cliente', value: '15%' },
    ],
    chart: () => <ChartContFunil />,
  },
  {
    page: 3,
    title: 'Motivos de Churn',
    discovery:
      '63% do churn e evitavel — preco (35%) e atendimento (28%) sao os motivos que o escritorio pode controlar. Regime tributario (18%) e inevitavel',
    stats: [
      { label: 'Preco', value: '35%' },
      { label: 'Atendimento', value: '28%' },
      { label: 'Evitavel', value: '63%' },
    ],
    chart: () => <ChartContChurn />,
  },
  {
    page: 4,
    title: 'Ticket por Regime',
    discovery:
      'Lucro Real paga R$3.800/mes contra R$180 do MEI — 21x mais. Presumido (R$1.500) e o sweet spot: volume razoavel com ticket alto. Migrar carteira MEI para Simples ja dobra ticket',
    stats: [
      { label: 'Lucro Real', value: 'R$3.800' },
      { label: 'Presumido', value: 'R$1.500' },
      { label: 'MEI', value: 'R$180' },
    ],
    chart: () => <ChartContTicket />,
  },
  {
    page: 5,
    title: 'Picos de Trabalho',
    discovery:
      'Jan-Mar concentra IRPF e DIRF simultaneamente — sobrecarga critica. Setembro tem pico isolado (DIRF). O heatmap mostra que 4 meses consomem 60% da capacidade anual',
    stats: [
      { label: 'Zona critica', value: 'Jan-Mar' },
      { label: 'Pico DIRF', value: 'Setembro' },
      { label: 'Concentracao', value: '60% em 4m' },
    ],
    chart: () => <ChartContTempo />,
  },
  {
    page: 6,
    title: 'Sazonalidade de Demanda',
    discovery:
      'Janeiro-marco tem demanda 3x acima do normal (IRPF). Outubro-novembro sao os meses mais fracos (30%). Equipe precisa ser dimensionada para o pico, gerando ociosidade nos vales',
    stats: [
      { label: 'Pico', value: 'Jan-Mar (3x)' },
      { label: 'Vale', value: 'Nov (30%)' },
      { label: 'Variacao', value: '3.3x' },
    ],
    chart: () => <ChartContSazonalidade />,
  },
  {
    page: 7,
    title: 'Mix de Servicos',
    discovery:
      'Fiscal (35%) e contabil (25%) somam 60% da receita mas com margem media. Consultoria (12%) tem a maior margem por hora — aumentar a fatia de consultoria e o caminho',
    stats: [
      { label: 'Fiscal', value: '35%' },
      { label: 'Contabil', value: '25%' },
      { label: 'Consultoria', value: '12%' },
    ],
    chart: () => <ChartContMix />,
  },
  {
    page: 8,
    title: 'Distribuicao de Horas',
    discovery:
      '55% do tempo vai para obrigacoes acessorias — e e automatizavel. Consultoria (20%) e atendimento (15%) sao o tempo que gera valor percebido. Automacao pode liberar 22h/semana',
    stats: [
      { label: 'Automatizavel', value: '55%' },
      { label: 'Consultoria', value: '20%' },
      { label: 'Atendimento', value: '15%' },
    ],
    chart: () => <ChartContHoras />,
  },
  {
    page: 9,
    title: 'Concentracao de Receita',
    discovery:
      '20% dos clientes geram 65% da receita. A cauda de 50% dos clientes gera apenas 12% — alto esforco para pouca receita. Reajustar ou migrar a cauda e prioritario',
    stats: [
      { label: 'Top 10%', value: '42% receita' },
      { label: 'Top 20%', value: '65% receita' },
      { label: 'Cauda 50%', value: '12% receita' },
    ],
    chart: () => <ChartContPareto />,
  },
  {
    page: 10,
    title: 'Retencao por Tempo',
    discovery:
      '85% renovam no 1o ano e 42% ficam 10+ anos — um dos melhores churns do mercado. O desafio e manter acima da meta de 80% apos o 2o ano quando cai para 72%',
    stats: [
      { label: '1 ano', value: '85%' },
      { label: '5 anos', value: '55%' },
      { label: '10+ anos', value: '42%' },
    ],
    chart: () => <ChartContRetencao />,
  },
  {
    page: 11,
    title: 'Custo por Cliente',
    discovery:
      'Custo de R$520/cliente com margem de R$680 (57%). Pessoal (R$350) e 67% do custo — automacao pode reduzir para R$200 e elevar margem para 72%',
    stats: [
      { label: 'Custo/cliente', value: 'R$520' },
      { label: 'Margem/cliente', value: 'R$680' },
      { label: 'Margem %', value: '57%' },
    ],
    chart: () => <ChartContCusto />,
  },
  {
    page: 12,
    title: 'Transformacao Digital',
    discovery:
      'Escritorio manual atende 45 clientes por contador. Com automacao, sobe para 120 — aumento de 167%. Capacidade 2.7x maior sem contratar, crescimento com margem',
    stats: [
      { label: 'Manual', value: '45 clientes' },
      { label: 'Automatizado', value: '120 clientes' },
      { label: 'Aumento', value: '+167%' },
    ],
    chart: () => <ChartContDigital />,
  },
  {
    page: 13,
    title: 'LTV por Regime',
    discovery:
      'Presumido tem LTV de R$90k contra R$3.2k do MEI — 28x maior. Simples (R$28.8k) e o volume. Migrar 10% da base MEI para Simples aumenta receita em 15%',
    stats: [
      { label: 'MEI LTV', value: 'R$3.2k' },
      { label: 'Simples LTV', value: 'R$28.8k' },
      { label: 'Presumido LTV', value: 'R$90k' },
    ],
    chart: () => <ChartContLtv />,
  },
  {
    page: 14,
    title: 'Margem: Tradicional vs Digital',
    discovery:
      'Escritorio digital-first tem margem de 42% contra 18% do tradicional — 2.3x maior. Automacao reduz custo fixo por cliente e permite escalar sem proporcionar custos',
    stats: [
      { label: 'Tradicional', value: '18%' },
      { label: 'Digital-first', value: '42%' },
      { label: 'Diferenca', value: '2.3x' },
    ],
    chart: () => <ChartContMargem />,
  },
];

const FlipPopup = ({
  segment,
  cardRect,
  onClose,
  t,
}: {
  segment: SegmentData;
  cardRect: DOMRect;
  onClose: () => void;
  t: (key: string) => string;
}) => {
  const closingRef = useRef(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const flipperRef = useRef<HTMLDivElement>(null);
  const backdropRef = useRef<HTMLDivElement>(null);
  const [currentPage, setCurrentPage] = useState(0);
  const SEGMENT_PAGES: Record<string, OdontoPage[]> = {
    clinicas: ODONTO_PAGES,
    ecommerce: ECOMMERCE_PAGES,
    restaurantes: RESTAURANTE_PAGES,
    advocacia: ADVOCACIA_PAGES,
    agencias: AGENCIA_PAGES,
    academias: ACADEMIA_PAGES,
    imobiliarias: IMOBILIARIA_PAGES,
    contabilidade: CONTABILIDADE_PAGES,
  };
  const pages = SEGMENT_PAGES[segment.id] || [];

  // Posicao final (centro da tela) - popup maior
  const vpW = window.innerWidth;
  const vpH = window.innerHeight;
  const popupH = Math.min(vpH - 40, 780);
  const popupW = (popupH * 3) / 4;
  const endX = vpW / 2 - popupW / 2;
  const endY = vpH / 2 - popupH / 2;

  // FLIP: calcula translate e scale para posicionar no card original
  const scaleX = cardRect.width / popupW;
  const scaleY = cardRect.height / popupH;
  const dx = cardRect.left + cardRect.width / 2 - (endX + popupW / 2);
  const dy = cardRect.top + cardRect.height / 2 - (endY + popupH / 2);

  // Animacao de entrada - posicao e flip separados
  useEffect(() => {
    const pos = containerRef.current;
    const flip = flipperRef.current;
    const bg = backdropRef.current;
    if (!pos || !flip || !bg) return;
    document.body.style.overflow = 'hidden';

    // Posicao/tamanho (translate + scale)
    pos.animate(
      [
        { transform: `translate(${dx}px, ${dy}px) scale(${scaleX}, ${scaleY})` },
        { transform: `translate(0px, 0px) scale(1, 1)` },
      ],
      { duration: 900, easing: 'cubic-bezier(0.25, 0.1, 0.25, 1)', fill: 'forwards' },
    );

    // Flip (rotateY separado)
    flip.animate([{ transform: 'rotateY(0deg)' }, { transform: 'rotateY(180deg)' }], {
      duration: 900,
      easing: 'cubic-bezier(0.25, 0.1, 0.25, 1)',
      fill: 'forwards',
    });

    bg.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 500, easing: 'ease', fill: 'forwards' });

    return () => {
      document.body.style.overflow = '';
    };
  }, []);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleClose();
    };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, []);

  const handleClose = useCallback(() => {
    if (closingRef.current) return;
    closingRef.current = true;
    const pos = containerRef.current;
    const flip = flipperRef.current;
    const bg = backdropRef.current;
    if (!pos || !flip || !bg) {
      onClose();
      return;
    }

    pos.animate(
      [
        { transform: `translate(0px, 0px) scale(1, 1)`, opacity: 1 },
        { transform: `translate(${dx}px, ${dy}px) scale(${scaleX}, ${scaleY})`, opacity: 0 },
      ],
      { duration: 500, easing: 'cubic-bezier(0.4, 0, 1, 1)', fill: 'forwards' },
    );

    flip.animate([{ transform: 'rotateY(180deg)' }, { transform: 'rotateY(360deg)' }], {
      duration: 500,
      easing: 'cubic-bezier(0.4, 0, 1, 1)',
      fill: 'forwards',
    });

    bg.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 400, easing: 'ease', fill: 'forwards' });

    setTimeout(onClose, 520);
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-[9999]" onClick={handleClose}>
      {/* Backdrop */}
      <div ref={backdropRef} className="absolute inset-0 bg-black/70 backdrop-blur-sm" style={{ opacity: 0 }} />

      {/* Container com perspective */}
      <div className="absolute inset-0" style={{ perspective: '800px', perspectiveOrigin: '50% 50%' }}>
        {/* Container posicao - animado com translate+scale */}
        <div
          ref={containerRef}
          className="absolute"
          onClick={(e) => e.stopPropagation()}
          style={{
            left: endX,
            top: endY,
            width: popupW,
            height: popupH,
            transform: `translate(${dx}px, ${dy}px) scale(${scaleX}, ${scaleY})`,
          }}
        >
          {/* Flipper - animado com rotateY */}
          <div ref={flipperRef} className="w-full h-full" style={{ transformStyle: 'preserve-3d' }}>
            {/* FRENTE - clone visual do card branco (identico ao grid) */}
            <div
              className="absolute inset-0 rounded-2xl overflow-hidden border border-gray-200 bg-white"
              style={{ backfaceVisibility: 'hidden' }}
            >
              <img
                src={segment.image}
                alt={segment.name}
                className="absolute inset-0 w-full h-full object-cover"
                draggable={false}
                onError={(e) => {
                  const el = e.currentTarget;
                  el.style.display = 'none';
                  el.parentElement!.style.background = `linear-gradient(135deg, #ffffff 0%, ${segment.color}10 60%, #f8f8ff 100%)`;
                }}
              />
              <div className="absolute bottom-0 left-0 right-0 p-5">
                <h3 className="font-aldrich text-[#0a0a0a] text-[20px] leading-[1.2]">{segment.name}</h3>
              </div>
            </div>

            {/* VERSO - conteudo detalhado, fundo escuro */}
            <div
              className="absolute inset-0 rounded-2xl overflow-hidden border border-white/10 bg-[#1a1a1a]"
              style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
            >
              <div className="h-full overflow-y-auto">
                {/* Header */}
                <div className="relative p-6 pb-4">
                  <button
                    onClick={handleClose}
                    className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/10 border border-white/10 flex items-center justify-center text-white/50 hover:text-white hover:bg-white/15 transition-all"
                  >
                    <X className="w-4 h-4" />
                  </button>
                  <span className="text-[10px] font-medium uppercase tracking-wider" style={{ color: segment.color }}>
                    {t('popup_results_label')}
                  </span>
                  <h3 className="font-aldrich text-white text-[22px] leading-[1.2] mt-1">{segment.name}</h3>
                  <p className="text-[13px] text-white/50 mt-0.5">{segment.subtitle}</p>
                </div>

                {pages.length > 0 ? (
                  /* === PAGINAS POKEMON para segmentos com descobertas === */
                  <div className="px-5 pb-5">
                    {/* Navegacao no topo: setas + dots + contador */}
                    <div className="flex items-center justify-between mb-4">
                      <button
                        onClick={() => setCurrentPage((p) => Math.max(0, p - 1))}
                        disabled={currentPage === 0}
                        className="w-7 h-7 rounded-full border border-white/20 flex items-center justify-center text-white/50 hover:text-white hover:border-white/40 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
                      >
                        <ChevronLeft className="w-3.5 h-3.5" />
                      </button>
                      <div className="flex items-center gap-2">
                        {pages.map((_, pi) => (
                          <button
                            key={pi}
                            onClick={() => setCurrentPage(pi)}
                            className={`w-1.5 h-1.5 rounded-full transition-all ${
                              pi === currentPage ? 'bg-[#8B5CF6] scale-150' : 'bg-white/20 hover:bg-white/30'
                            }`}
                          />
                        ))}
                      </div>
                      <button
                        onClick={() => setCurrentPage((p) => Math.min(pages.length - 1, p + 1))}
                        disabled={currentPage === pages.length - 1}
                        className="w-7 h-7 rounded-full border border-white/20 flex items-center justify-center text-white/50 hover:text-white hover:border-white/40 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
                      >
                        <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    {/* Grafico SVG */}
                    <div className="rounded-xl bg-[#0a0a0a] p-4 mb-4">{pages[currentPage].chart()}</div>

                    {/* Titulo da carta */}
                    <h4 className="font-aldrich text-white text-[20px] leading-tight mb-3">
                      {pages[currentPage].title}
                    </h4>

                    {/* Descoberta - destaque principal */}
                    <div className="rounded-lg bg-[#8B5CF6]/10 border border-[#8B5CF6]/20 px-4 py-3 mb-4">
                      <p className="text-white/90 text-[14px] leading-relaxed font-sans">
                        "{pages[currentPage].discovery}"
                      </p>
                    </div>

                    {/* Divider */}
                    <div className="border-t border-white/10 mb-3" />

                    {/* Stats */}
                    <div className="space-y-1.5">
                      {pages[currentPage].stats.map((s) => (
                        <div key={s.label} className="flex items-center justify-between text-[12px]">
                          <span className="text-white/50">{s.label}</span>
                          <span className="text-white/70 font-medium">{s.value}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : (
                  /* === Layout padrao (outros segmentos) === */
                  <>
                    {/* Insights */}
                    <div className="px-6 py-3">
                      <div className="grid gap-2.5">
                        {segment.insights.map((ins, i) => (
                          <div
                            key={i}
                            className="flex items-start gap-4 p-3 rounded-xl bg-white/5 border border-white/10"
                          >
                            <div
                              className="shrink-0 font-aldrich text-[20px] leading-none min-w-[68px] text-right"
                              style={{ color: segment.color }}
                            >
                              {ins.metric}
                            </div>
                            <div className="flex-1">
                              <p className="text-[12px] text-white/90 font-medium mb-0.5">{ins.label}</p>
                              <p className="text-[10px] text-white/50 leading-[1.4]">{ins.detail}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Grafico */}
                    <div className="px-6 pb-6 pt-2">
                      <div className="p-4 rounded-xl bg-[#0a0a0a]">
                        <MiniChart
                          data={segment.chart}
                          color={segment.color}
                          legendBefore={t('chart_legend_before')}
                          legendAfter={t('chart_legend_after')}
                        />
                      </div>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ============================================================
   Card na grid (frente)
   ============================================================ */

const SegmentCard = ({ seg, onOpen }: { seg: SegmentData; onOpen: (rect: DOMRect) => void }) => {
  const ref = useRef<HTMLDivElement>(null);

  return (
    <div
      ref={ref}
      onClick={() => {
        if (ref.current) onOpen(ref.current.getBoundingClientRect());
      }}
      className="relative group cursor-pointer transition-transform duration-500 hover:-translate-y-1 rounded-2xl overflow-hidden border border-gray-200 bg-white text-left"
      style={{ aspectRatio: '3/4' }}
    >
      <img
        src={seg.image}
        alt={seg.name}
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        loading="lazy"
        draggable={false}
        onError={(e) => {
          const el = e.currentTarget;
          el.style.display = 'none';
          el.parentElement!.style.background = `linear-gradient(135deg, #ffffff 0%, ${seg.color}10 60%, #f8f8ff 100%)`;
        }}
      />
      <div className="absolute bottom-0 left-0 right-0 p-5">
        <h3 className="font-aldrich text-[#0a0a0a] text-[20px] leading-[1.2]">{seg.name}</h3>
      </div>
    </div>
  );
};

/* ============================================================
   Componente principal
   ============================================================ */

/* CSS da borda holografica - injetado uma vez */
const HOLO_CSS = `
@property --holo-angle {
  syntax: '<angle>';
  initial-value: 0deg;
  inherits: false;
}
@keyframes holoSpin {
  to { --holo-angle: 360deg; }
}
`;

const OrientoTestimonials = () => {
  const { t } = useT('testimonials');
  const segments = useMemo(() => buildSegments(t), [t]);
  const [popup, setPopup] = useState<{ seg: SegmentData; rect: DOMRect } | null>(null);

  /* Injeta CSS do holo uma unica vez */
  useEffect(() => {
    const id = 'holo-spin-css';
    if (document.getElementById(id)) return;
    const style = document.createElement('style');
    style.id = id;
    style.textContent = HOLO_CSS;
    document.head.appendChild(style);
    return () => {
      style.remove();
    };
  }, []);

  const handleOpen = useCallback((seg: SegmentData, rect: DOMRect) => {
    setPopup({ seg, rect });
  }, []);

  const handleClose = useCallback(() => setPopup(null), []);

  return (
    <section id="cases" className="bg-[#f8f9fa] py-20 md:py-28">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-[62px]">
        <AnimatedSection>
          <h2
            className="font-aldrich leading-[1.2] tracking-[-0.64px] mb-3"
            style={{ fontSize: 'clamp(26px, 4vw, 32px)', fontWeight: 300 }}
          >
            <span className="text-[#061b31]">{t('header_primary')}</span>
            <span className="text-[#061b31]/40">Veja o que a IA </span>
            <span className="text-[#7c3aed]">descobre.</span>
          </h2>
          <p className="text-[14px] text-[#8898a9] max-w-md mb-10">{t('subtitle')}</p>
        </AnimatedSection>

        <AnimatedSection delay={0.15}>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {segments.map((seg) => (
              <SegmentCard key={seg.id} seg={seg} onOpen={(rect) => handleOpen(seg, rect)} />
            ))}
          </div>
        </AnimatedSection>
      </div>

      {/* Popup com flip */}
      {popup && <FlipPopup segment={popup.seg} cardRect={popup.rect} onClose={handleClose} t={t} />}
    </section>
  );
};

export default OrientoTestimonials;
