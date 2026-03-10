import { useCallback, useEffect, useState } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import AnimatedSection from './AnimatedSection';
import { useT } from '@/i18n/context';

/* ============================================================
   Tipos e dados das cartas colecionaveis
   ============================================================ */

interface CardStat {
  label: string;
  value: string;
}

interface IndustryCard {
  page: number;
  title: string;
  discovery: string;
  stats: CardStat[];
  chart: () => JSX.Element;
}

/* ============================================================
   Graficos SVG inline
   ============================================================ */

/** Carta 0 - Margem de Referência: gauge 8.8% vs 30% */
const ChartMargem = () => {
  const atual = 10.3;
  const meta = 30;
  const cx = 140;
  const cy = 95;
  const r = 70;
  const startAngle = Math.PI;
  const endAngle = 0;
  const totalAngle = Math.PI;

  const toPath = (pct: number) => {
    const angle = startAngle - (pct / 100) * totalAngle;
    const x = cx + r * Math.cos(angle);
    const y = cy - r * Math.sin(angle);
    return `${x},${y}`;
  };

  const atualAngle = startAngle - (atual / 50) * totalAngle;
  const metaAngle = startAngle - (meta / 50) * totalAngle;

  const arcPath = (from: number, to: number) => {
    const a1 = startAngle - (from / 50) * totalAngle;
    const a2 = startAngle - (to / 50) * totalAngle;
    const x1 = cx + r * Math.cos(a1);
    const y1 = cy - r * Math.sin(a1);
    const x2 = cx + r * Math.cos(a2);
    const y2 = cy - r * Math.sin(a2);
    const largeArc = Math.abs(a2 - a1) > Math.PI ? 1 : 0;
    return `M${x1},${y1} A${r},${r} 0 ${largeArc} 1 ${x2},${y2}`;
  };

  const metaX = cx + r * Math.cos(metaAngle);
  const metaY = cy - r * Math.sin(metaAngle);

  return (
    <svg viewBox="0 0 280 140" className="w-full h-auto">
      {/* Trilho cinza */}
      <path d={arcPath(0, 50)} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="16" strokeLinecap="round" />
      {/* Preenchido até 8.8% */}
      <path d={arcPath(0, atual)} fill="none" stroke="url(#margemGrad)" strokeWidth="16" strokeLinecap="round" />
      {/* Zona verde meta 30% */}
      <path
        d={arcPath(meta - 1, meta + 1)}
        fill="none"
        stroke="rgba(74,222,128,0.5)"
        strokeWidth="16"
        strokeLinecap="round"
      />
      {/* Marcador meta */}
      <circle cx={metaX} cy={metaY} r="4" fill="#4ADE80" />
      <text x={metaX + 8} y={metaY - 2} fill="#4ADE80" fontSize="8" fontWeight="600" fontFamily="sans-serif">
        30%
      </text>
      <text x={metaX + 8} y={metaY + 8} fill="rgba(255,255,255,0.3)" fontSize="6.5" fontFamily="sans-serif">
        referência
      </text>
      {/* Valor central */}
      <text
        x={cx}
        y={cy - 16}
        textAnchor="middle"
        fill="#F97171"
        fontSize="28"
        fontWeight="700"
        fontFamily="sans-serif"
      >
        10.3%
      </text>
      <text x={cx} y={cy} textAnchor="middle" fill="rgba(255,255,255,0.4)" fontSize="9" fontFamily="sans-serif">
        margem atual
      </text>
      {/* Labels extremos */}
      <text
        x={cx - r - 4}
        y={cy + 14}
        textAnchor="middle"
        fill="rgba(255,255,255,0.2)"
        fontSize="7"
        fontFamily="sans-serif"
      >
        0%
      </text>
      <text
        x={cx + r + 4}
        y={cy + 14}
        textAnchor="middle"
        fill="rgba(255,255,255,0.2)"
        fontSize="7"
        fontFamily="sans-serif"
      >
        50%
      </text>
      {/* Gap arrow */}
      <text x={cx} y={cy + 20} textAnchor="middle" fill="rgba(255,255,255,0.3)" fontSize="8" fontFamily="sans-serif">
        gap de 19.7 pontos
      </text>
      <defs>
        <linearGradient id="margemGrad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#F97171" />
          <stop offset="100%" stopColor="#8B5CF6" />
        </linearGradient>
      </defs>
    </svg>
  );
};

/** Carta 1 - Faturamento Real: receita vs despesa lado a lado (dados reais) */
const ChartFaturamento = () => {
  const data = [
    { month: 'Jul', receita: 556, despesa: 516 },
    { month: 'Ago', receita: 462, despesa: 507 },
    { month: 'Set', receita: 582, despesa: 500 },
    { month: 'Out', receita: 538, despesa: 454 },
    { month: 'Nov', receita: 494, despesa: 467 },
    { month: 'Dez', receita: 590, despesa: 505 },
  ];
  const maxVal = 620;
  const barW = 13;
  const gap = 3;
  const groupW = barW * 2 + gap;
  const groupGap = 14;
  const chartH = 100;
  const baseY = 112;

  return (
    <svg viewBox="0 0 280 140" className="w-full h-auto">
      {data.map((d, i) => {
        const x = 10 + i * (groupW + groupGap);
        const hRec = (d.receita / maxVal) * chartH;
        const hDesp = (d.despesa / maxVal) * chartH;
        return (
          <g key={d.month}>
            <rect x={x} y={baseY - hRec} width={barW} height={hRec} rx={3} fill="url(#purpleGrad1)" />
            <rect
              x={x + barW + gap}
              y={baseY - hDesp}
              width={barW}
              height={hDesp}
              rx={3}
              fill="rgba(255,255,255,0.12)"
            />
            <text
              x={x + groupW / 2}
              y={126}
              textAnchor="middle"
              fill="rgba(255,255,255,0.4)"
              fontSize="8"
              fontFamily="sans-serif"
            >
              {d.month}
            </text>
          </g>
        );
      })}
      {/* Linha base */}
      <line x1="10" y1={baseY} x2="270" y2={baseY} stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
      {/* Legenda */}
      <rect x="10" y="2" width="8" height="8" rx="2" fill="url(#purpleGrad1)" />
      <text x="22" y="9" fill="rgba(255,255,255,0.5)" fontSize="8" fontFamily="sans-serif">
        Receita
      </text>
      <rect x="65" y="2" width="8" height="8" rx="2" fill="rgba(255,255,255,0.12)" />
      <text x="77" y="9" fill="rgba(255,255,255,0.4)" fontSize="8" fontFamily="sans-serif">
        Despesa
      </text>
      <defs>
        <linearGradient id="purpleGrad1" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#8B5CF6" />
          <stop offset="100%" stopColor="#6E71F9" />
        </linearGradient>
      </defs>
    </svg>
  );
};

/** Carta 2 - Funil de Pacientes: funil continuo com gradiente e profundidade */
const ChartFunil = ({ t }: { t: (key: string) => string }) => {
  const stages = [
    { label: t('chart_funnel_leads'), pct: 100 },
    { label: t('chart_funnel_attended'), pct: 16 },
    { label: t('chart_funnel_closed'), pct: 5 },
  ];
  const cx = 140;
  const tops = [260, 152, 70];
  const bots = [152, 70, 36];
  const stageH = 36;
  const sy = 6;
  const colors = ['rgba(99,102,241,0.3)', 'rgba(139,92,246,0.5)', 'rgba(139,92,246,0.8)'];

  return (
    <svg viewBox="0 0 280 140" className="w-full h-auto">
      <defs>
        {stages.map((_, i) => (
          <linearGradient key={`fg${i}`} id={`fg${i}`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor={colors[i]} stopOpacity="0.4" />
            <stop offset="50%" stopColor={colors[i]} />
            <stop offset="100%" stopColor={colors[i]} stopOpacity="0.4" />
          </linearGradient>
        ))}
      </defs>
      {stages.map((s, i) => {
        const y = sy + i * stageH;
        const tw = tops[i],
          bw = bots[i];
        return (
          <g key={i}>
            <polygon
              points={`${cx - tw / 2},${y} ${cx + tw / 2},${y} ${cx + bw / 2},${y + stageH} ${cx - bw / 2},${y + stageH}`}
              fill={`url(#fg${i})`}
              stroke="rgba(139,92,246,0.15)"
              strokeWidth="0.5"
            />
            {/* Separador sutil */}
            {i < 2 && (
              <line
                x1={cx - bw / 2}
                y1={y + stageH}
                x2={cx + bw / 2}
                y2={y + stageH}
                stroke="rgba(255,255,255,0.08)"
                strokeWidth="1"
              />
            )}
            {/* Label */}
            <text
              x={cx}
              y={y + stageH / 2 - 3}
              textAnchor="middle"
              fill="rgba(255,255,255,0.55)"
              fontSize="8.5"
              fontFamily="sans-serif"
            >
              {s.label}
            </text>
            {/* Percentual grande */}
            <text
              x={cx}
              y={y + stageH / 2 + 11}
              textAnchor="middle"
              fill="white"
              fontSize="15"
              fontWeight="700"
              fontFamily="sans-serif"
            >
              {s.pct}%
            </text>
          </g>
        );
      })}
      {/* Drop-off nas bordas */}
      {[0, 1].map((i) => {
        const y = sy + (i + 1) * stageH;
        const w = bots[i];
        return (
          <text
            key={`d${i}`}
            x={cx + w / 2 + 10}
            y={y + 4}
            fill="rgba(249,113,113,0.45)"
            fontSize="7.5"
            fontFamily="sans-serif"
          >
            -{i === 0 ? '84' : '69'}%
          </text>
        );
      })}
      {/* Linha de base sutil */}
      <line
        x1={cx - 18}
        y1={sy + 3 * stageH + 4}
        x2={cx + 18}
        y2={sy + 3 * stageH + 4}
        stroke="rgba(139,92,246,0.2)"
        strokeWidth="1"
      />
    </svg>
  );
};

/** Carta 3 - Raio-X dos Custos: donut com categorias reais */
const ChartCustos = ({ t }: { t: (key: string) => string }) => {
  const data = [
    { label: 'Estrutura', pct: 16.4, color: '#8B5CF6' },
    { label: 'Insumos', pct: 15.8, color: '#7C3AED' },
    { label: 'Dentistas', pct: 13.0, color: '#6E71F9' },
    { label: 'Lab', pct: 10.8, color: 'rgba(139,92,246,0.5)' },
    { label: 'Marketing', pct: 9.3, color: 'rgba(139,92,246,0.35)' },
    { label: 'Outros', pct: 34.7, color: 'rgba(255,255,255,0.08)' },
  ];
  const cx = 140;
  const cy = 68;
  const r = 50;
  const strokeW = 20;
  const circumference = 2 * Math.PI * r;
  let offset = 0;

  return (
    <svg viewBox="0 0 280 140" className="w-full h-auto">
      {data.map((d) => {
        const dashLen = (d.pct / 100) * circumference;
        const dashGap = circumference - dashLen;
        const currentOffset = offset;
        offset += dashLen;
        return (
          <circle
            key={d.label}
            cx={cx}
            cy={cy}
            r={r}
            fill="none"
            stroke={d.color}
            strokeWidth={strokeW}
            strokeDasharray={`${dashLen} ${dashGap}`}
            strokeDashoffset={-currentOffset}
            strokeLinecap="butt"
            transform={`rotate(-90 ${cx} ${cy})`}
          />
        );
      })}
      <text x={cx} y={cy - 6} textAnchor="middle" fill="rgba(255,255,255,0.4)" fontSize="8" fontFamily="sans-serif">
        {t('chart_costs_label')}
      </text>
      <text
        x={cx}
        y={cy + 10}
        textAnchor="middle"
        fill="#8B5CF6"
        fontSize="16"
        fontWeight="700"
        fontFamily="sans-serif"
      >
        90%
      </text>
      {/* Legenda 2 linhas */}
      {data.slice(0, 3).map((d, i) => (
        <g key={`leg-${d.label}`}>
          <rect x={18 + i * 88} y={132} width={7} height={7} rx={2} fill={d.color} />
          <text x={28 + i * 88} y={139} fill="rgba(255,255,255,0.5)" fontSize="7.5" fontFamily="sans-serif">
            {d.label} {d.pct}%
          </text>
        </g>
      ))}
    </svg>
  );
};

/** Carta 4 - Quem Vende Mais: barras horizontais com dados reais (nomes anonimizados) */
const ChartAvaliadores = () => {
  const data = [
    { name: 'Vendedor A', pct: 57, vol: 'R$ 1.0M', color: '#8B5CF6' },
    { name: 'Vendedor B', pct: 41, vol: 'R$ 2.7M', color: '#7C3AED' },
    { name: 'Vendedor C', pct: 38, vol: 'R$ 2.6M', color: 'rgba(139,92,246,0.4)' },
  ];
  const maxW = 145;
  const barH = 24;
  const gap = 14;

  return (
    <svg viewBox="0 0 280 140" className="w-full h-auto">
      {data.map((d, i) => {
        const y = 16 + i * (barH + gap);
        const w = (d.pct / 60) * maxW;
        return (
          <g key={d.name}>
            <text x={4} y={y - 4} fill="rgba(255,255,255,0.4)" fontSize="8" fontFamily="sans-serif">
              {d.name}
            </text>
            <rect x={4} y={y} width={w} height={barH} rx={5} fill={d.color} />
            <text
              x={w + 12}
              y={y + barH / 2 + 1}
              dominantBaseline="middle"
              fill="rgba(255,255,255,0.8)"
              fontSize="11"
              fontWeight="700"
              fontFamily="sans-serif"
            >
              {d.pct}%
            </text>
            <text
              x={w + 48}
              y={y + barH / 2 + 1}
              dominantBaseline="middle"
              fill="rgba(255,255,255,0.3)"
              fontSize="8.5"
              fontFamily="sans-serif"
            >
              {d.vol}
            </text>
          </g>
        );
      })}
      {/* Linha meta */}
      <line
        x1={4 + (40 / 60) * maxW}
        y1="10"
        x2={4 + (40 / 60) * maxW}
        y2="130"
        stroke="rgba(255,255,255,0.1)"
        strokeWidth="1"
        strokeDasharray="3 3"
      />
      <text
        x={4 + (40 / 60) * maxW}
        y="8"
        textAnchor="middle"
        fill="rgba(255,255,255,0.25)"
        fontSize="7"
        fontFamily="sans-serif"
      >
        meta 40%
      </text>
    </svg>
  );
};

/** Carta 5 - Inadimplencia Oculta: barras por faixa de atraso (dados reais) */
const ChartInadimplencia = () => {
  const data = [
    { label: '1-30d', value: 177, parcelas: 243 },
    { label: '31-60d', value: 93, parcelas: 172 },
    { label: '61-90d', value: 75, parcelas: 116 },
    { label: '90+d', value: 474, parcelas: 420 },
  ];
  const maxVal = 500;
  const colors = ['rgba(139,92,246,0.35)', 'rgba(139,92,246,0.5)', 'rgba(139,92,246,0.7)', '#8B5CF6'];

  return (
    <svg viewBox="0 0 280 140" className="w-full h-auto">
      {data.map((d, i) => {
        const barW = 44;
        const x = 24 + i * 62;
        const baseY = 112;
        const h = Math.max(12, (d.value / maxVal) * 90);
        return (
          <g key={d.label}>
            <rect x={x} y={baseY - h} width={barW} height={h} rx={5} fill={colors[i]} />
            <text
              x={x + barW / 2}
              y={baseY - h - 8}
              textAnchor="middle"
              fill="rgba(255,255,255,0.8)"
              fontSize="9.5"
              fontWeight="700"
              fontFamily="sans-serif"
            >
              R$ {d.value}k
            </text>
            <text
              x={x + barW / 2}
              y={baseY - h - 20}
              textAnchor="middle"
              fill="rgba(255,255,255,0.3)"
              fontSize="7"
              fontFamily="sans-serif"
            >
              {d.parcelas} parc.
            </text>
            <text
              x={x + barW / 2}
              y={128}
              textAnchor="middle"
              fill="rgba(255,255,255,0.45)"
              fontSize="8.5"
              fontFamily="sans-serif"
            >
              {d.label}
            </text>
          </g>
        );
      })}
      {/* Linha base */}
      <line x1="20" y1="112" x2="270" y2="112" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
    </svg>
  );
};

/** Carta 6 - ROI por Canal: barras horizontais de conversao por origem */
const ChartCanais = () => {
  const data = [
    { label: 'Indicação', leads: 411, conv: 27.3, color: '#8B5CF6' },
    { label: 'Direto', leads: 235, conv: 28.5, color: '#7C3AED' },
    { label: 'Recepção', leads: 80, conv: 25.0, color: 'rgba(139,92,246,0.6)' },
    { label: 'Voucher', leads: 266, conv: 11.7, color: 'rgba(139,92,246,0.4)' },
    { label: 'Facebook', leads: 6490, conv: 3.5, color: 'rgba(255,255,255,0.15)' },
    { label: 'Google', leads: 526, conv: 2.5, color: 'rgba(255,255,255,0.08)' },
  ];
  const maxConv = 32;
  const barH = 14;
  const gap = 5;
  const maxW = 140;

  return (
    <svg viewBox="0 0 280 140" className="w-full h-auto">
      {data.map((d, i) => {
        const y = 6 + i * (barH + gap);
        const w = Math.max(6, (d.conv / maxConv) * maxW);
        return (
          <g key={d.label}>
            <text
              x={4}
              y={y + barH / 2 + 1}
              dominantBaseline="middle"
              fill="rgba(255,255,255,0.45)"
              fontSize="8"
              fontFamily="sans-serif"
            >
              {d.label}
            </text>
            <rect x={70} y={y} width={w} height={barH} rx={3} fill={d.color} />
            <text
              x={70 + w + 5}
              y={y + barH / 2 + 1}
              dominantBaseline="middle"
              fill="rgba(255,255,255,0.8)"
              fontSize="9"
              fontWeight="600"
              fontFamily="sans-serif"
            >
              {d.conv}%
            </text>
            <text
              x={275}
              y={y + barH / 2 + 1}
              dominantBaseline="middle"
              textAnchor="end"
              fill="rgba(255,255,255,0.25)"
              fontSize="7"
              fontFamily="sans-serif"
            >
              {d.leads.toLocaleString()} leads
            </text>
          </g>
        );
      })}
    </svg>
  );
};

/** Carta 7 - Sazonalidade: barras mensais de faturamento */
const ChartSazonalidade = () => {
  const data = [
    { mes: 'Jan', fat: 586 },
    { mes: 'Fev', fat: 598 },
    { mes: 'Mar', fat: 581 },
    { mes: 'Abr', fat: 565 },
    { mes: 'Mai', fat: 543 },
    { mes: 'Jun', fat: 549 },
    { mes: 'Jul', fat: 556 },
    { mes: 'Ago', fat: 462 },
    { mes: 'Set', fat: 582 },
    { mes: 'Out', fat: 538 },
    { mes: 'Nov', fat: 494 },
    { mes: 'Dez', fat: 590 },
  ];
  const maxVal = 1000;
  const barW = 16;
  const gap = 5.5;
  const chartH = 95;
  const baseY = 110;

  return (
    <svg viewBox="0 0 280 140" className="w-full h-auto">
      {data.map((d, i) => {
        const x = 8 + i * (barW + gap);
        const h = (d.fat / maxVal) * chartH;
        const isBest = d.fat >= 590;
        const isWorst = d.fat <= 470;
        return (
          <g key={d.mes}>
            <rect
              x={x}
              y={baseY - h}
              width={barW}
              height={h}
              rx={3}
              fill={isBest ? '#8B5CF6' : isWorst ? 'rgba(249,113,113,0.5)' : 'rgba(139,92,246,0.3)'}
            />
            {(isBest || isWorst) && (
              <text
                x={x + barW / 2}
                y={baseY - h - 5}
                textAnchor="middle"
                fill="rgba(255,255,255,0.7)"
                fontSize="7.5"
                fontWeight="600"
                fontFamily="sans-serif"
              >
                {d.fat}k
              </text>
            )}
            <text
              x={x + barW / 2}
              y={124}
              textAnchor="middle"
              fill="rgba(255,255,255,0.35)"
              fontSize="7"
              fontFamily="sans-serif"
            >
              {d.mes}
            </text>
          </g>
        );
      })}
      <line x1="5" y1={baseY} x2="275" y2={baseY} stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
    </svg>
  );
};

/** Carta 8 - Concentracao 80/20: area chart mostrando curva de Pareto */
const ChartPareto = () => {
  const points = [
    { pct: 0, receita: 0 },
    { pct: 10, receita: 31.8 },
    { pct: 20, receita: 50.4 },
    { pct: 30, receita: 63 },
    { pct: 40, receita: 73 },
    { pct: 50, receita: 81 },
    { pct: 60, receita: 87 },
    { pct: 70, receita: 92 },
    { pct: 80, receita: 95.5 },
    { pct: 90, receita: 98 },
    { pct: 100, receita: 100 },
  ];
  const w = 250;
  const h = 110;
  const ox = 25;
  const oy = 8;
  const toX = (pct: number) => ox + (pct / 100) * w;
  const toY = (r: number) => oy + h - (r / 100) * h;

  const linePath = points.map((p, i) => `${i === 0 ? 'M' : 'L'}${toX(p.pct)},${toY(p.receita)}`).join(' ');
  const areaPath = `${linePath} L${toX(100)},${toY(0)} L${toX(0)},${toY(0)} Z`;

  return (
    <svg viewBox="0 0 280 140" className="w-full h-auto">
      {/* Area */}
      <path d={areaPath} fill="url(#paretoGrad)" opacity="0.3" />
      {/* Linha */}
      <path d={linePath} fill="none" stroke="#8B5CF6" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      {/* Linha diagonal 'ideal' */}
      <line
        x1={toX(0)}
        y1={toY(0)}
        x2={toX(100)}
        y2={toY(100)}
        stroke="rgba(255,255,255,0.08)"
        strokeWidth="1"
        strokeDasharray="4 4"
      />
      {/* Destaque 20% = 50% */}
      <line
        x1={toX(20)}
        y1={toY(0)}
        x2={toX(20)}
        y2={toY(50.4)}
        stroke="rgba(139,92,246,0.4)"
        strokeWidth="1"
        strokeDasharray="3 3"
      />
      <line
        x1={toX(0)}
        y1={toY(50.4)}
        x2={toX(20)}
        y2={toY(50.4)}
        stroke="rgba(139,92,246,0.4)"
        strokeWidth="1"
        strokeDasharray="3 3"
      />
      <circle cx={toX(20)} cy={toY(50.4)} r="4" fill="#8B5CF6" />
      <text
        x={toX(20) + 6}
        y={toY(50.4) - 6}
        fill="rgba(255,255,255,0.8)"
        fontSize="9"
        fontWeight="600"
        fontFamily="sans-serif"
      >
        20% = 50%
      </text>
      {/* Eixos labels */}
      <text x={ox} y={toY(0) + 14} fill="rgba(255,255,255,0.3)" fontSize="7" fontFamily="sans-serif">
        0%
      </text>
      <text
        x={toX(100)}
        y={toY(0) + 14}
        textAnchor="end"
        fill="rgba(255,255,255,0.3)"
        fontSize="7"
        fontFamily="sans-serif"
      >
        100% pacientes
      </text>
      <text
        x={ox - 4}
        y={toY(100) + 3}
        textAnchor="end"
        fill="rgba(255,255,255,0.3)"
        fontSize="7"
        fontFamily="sans-serif"
      >
        100%
      </text>
      <defs>
        <linearGradient id="paretoGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#8B5CF6" />
          <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0" />
        </linearGradient>
      </defs>
    </svg>
  );
};

/** Carta 9 - Formas de Pagamento: donut com risco de inadimplencia */
const ChartPagamentos = () => {
  const data = [
    { label: 'Boleto', pct: 60, inadimpl: 6.0, color: '#8B5CF6' },
    { label: 'PIX', pct: 20.6, inadimpl: 0, color: '#6E71F9' },
    { label: 'Crédito', pct: 14.7, inadimpl: 0.4, color: 'rgba(139,92,246,0.4)' },
    { label: 'Outros', pct: 4.7, inadimpl: 0.8, color: 'rgba(255,255,255,0.1)' },
  ];
  const cx = 95;
  const cy = 68;
  const r = 46;
  const strokeW = 20;
  const circumference = 2 * Math.PI * r;
  let offset = 0;

  return (
    <svg viewBox="0 0 280 140" className="w-full h-auto">
      {data.map((d) => {
        const dashLen = (d.pct / 100) * circumference;
        const dashGap = circumference - dashLen;
        const currentOffset = offset;
        offset += dashLen;
        return (
          <circle
            key={d.label}
            cx={cx}
            cy={cy}
            r={r}
            fill="none"
            stroke={d.color}
            strokeWidth={strokeW}
            strokeDasharray={`${dashLen} ${dashGap}`}
            strokeDashoffset={-currentOffset}
            strokeLinecap="butt"
            transform={`rotate(-90 ${cx} ${cy})`}
          />
        );
      })}
      <text x={cx} y={cy - 4} textAnchor="middle" fill="rgba(255,255,255,0.4)" fontSize="7" fontFamily="sans-serif">
        Boleto
      </text>
      <text x={cx} y={cy + 9} textAnchor="middle" fill="#F97171" fontSize="14" fontWeight="700" fontFamily="sans-serif">
        60%
      </text>
      {/* Legenda lado direito */}
      {data.map((d, i) => {
        const ly = 22 + i * 28;
        return (
          <g key={`leg-${d.label}`}>
            <rect x="165" y={ly} width="8" height="8" rx="2" fill={d.color} />
            <text x="178" y={ly + 7} fill="rgba(255,255,255,0.6)" fontSize="9" fontFamily="sans-serif">
              {d.label}
            </text>
            <text
              x="178"
              y={ly + 18}
              fill={d.inadimpl > 2 ? '#F97171' : 'rgba(255,255,255,0.3)'}
              fontSize="8"
              fontFamily="sans-serif"
            >
              {d.inadimpl > 0 ? `${d.inadimpl}% inadimpl.` : 'sem atraso'}
            </text>
          </g>
        );
      })}
    </svg>
  );
};

/** Carta 10 - Servicos Top: barras horizontais dos procedimentos mais rentaveis */
const ChartServicos = () => {
  const data = [
    { label: 'Protocolo', receita: 1.8, qtd: 197 },
    { label: 'Implante Prot.', receita: 1.5, qtd: 167 },
    { label: 'Coroa s/ Impl.', receita: 1.2, qtd: 376 },
    { label: 'Impl. Unitário', receita: 1.0, qtd: 489 },
    { label: 'Coroa Porcel.', receita: 0.5, qtd: 225 },
  ];
  const maxVal = 2.0;
  const maxW = 140;
  const barH = 16;
  const gap = 8;
  const colors = ['#8B5CF6', '#7C3AED', '#6E71F9', 'rgba(139,92,246,0.5)', 'rgba(139,92,246,0.3)'];

  return (
    <svg viewBox="0 0 280 140" className="w-full h-auto">
      {data.map((d, i) => {
        const y = 8 + i * (barH + gap);
        const w = (d.receita / maxVal) * maxW;
        return (
          <g key={d.label}>
            <text
              x={4}
              y={y + barH / 2 + 1}
              dominantBaseline="middle"
              fill="rgba(255,255,255,0.45)"
              fontSize="8"
              fontFamily="sans-serif"
            >
              {d.label}
            </text>
            <rect x={82} y={y} width={w} height={barH} rx={3} fill={colors[i]} />
            <text
              x={82 + w + 5}
              y={y + barH / 2 - 2}
              dominantBaseline="middle"
              fill="rgba(255,255,255,0.8)"
              fontSize="8.5"
              fontWeight="600"
              fontFamily="sans-serif"
            >
              R$ {d.receita}M
            </text>
            <text
              x={82 + w + 5}
              y={y + barH / 2 + 9}
              dominantBaseline="middle"
              fill="rgba(255,255,255,0.25)"
              fontSize="7"
              fontFamily="sans-serif"
            >
              {d.qtd} proc.
            </text>
          </g>
        );
      })}
    </svg>
  );
};

/** Carta 12 - Sazonalidade por Canal: heatmap canal × mês */
const ChartSeasonChannel = () => {
  const meses = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'];
  const channels = [
    { name: 'Facebook', data: [3.4, 5.1, 4.0, 3.6, 2.4, 3.5, 2.4, 3.0, 4.4, 3.7, 4.2, 5.0] },
    { name: 'Google', data: [5.4, 2.3, 3.9, 6.7, 10.4, 2.0, 5.6, 2.5, 2.4, 4.1, 4.4, 3.4] },
    { name: 'Indicação', data: [50, 20, 0, 35, 33, 44, 29, 47, 29, 43, 47, 32] },
    { name: 'Recepção', data: [33, 33, 33, 29, 31, 25, 18, 24, 33, 15, 0, 30] },
  ];

  const ox = 54,
    oy = 14;
  const cellW = 17,
    cellH = 22,
    gap = 1;

  const toColor = (val: number, maxVal: number) => {
    const norm = Math.min(val / maxVal, 1);
    if (norm === 0) return 'rgba(255,255,255,0.03)';
    if (norm < 0.15) return 'rgba(139,92,246,0.12)';
    if (norm < 0.3) return 'rgba(139,92,246,0.25)';
    if (norm < 0.5) return 'rgba(139,92,246,0.45)';
    if (norm < 0.7) return 'rgba(139,92,246,0.65)';
    if (norm < 0.85) return '#8B5CF6';
    return '#7C3AED';
  };

  return (
    <svg viewBox="0 0 280 140" className="w-full h-auto">
      {/* Labels mês */}
      {meses.map((m, i) => (
        <text
          key={m}
          x={ox + i * (cellW + gap) + cellW / 2}
          y={oy - 3}
          textAnchor="middle"
          fill="rgba(255,255,255,0.3)"
          fontSize="6.5"
          fontFamily="sans-serif"
        >
          {m}
        </text>
      ))}
      {/* Linhas por canal */}
      {channels.map((ch, ci) => {
        const maxVal = ch.name === 'Facebook' || ch.name === 'Google' ? 12 : 50;
        const y = oy + ci * (cellH + gap);
        return (
          <g key={ch.name}>
            <text
              x={ox - 4}
              y={y + cellH / 2 + 1}
              textAnchor="end"
              dominantBaseline="middle"
              fill="rgba(255,255,255,0.45)"
              fontSize="7.5"
              fontFamily="sans-serif"
            >
              {ch.name}
            </text>
            {ch.data.map((val, mi) => {
              const x = ox + mi * (cellW + gap);
              return (
                <g key={mi}>
                  <rect x={x} y={y} width={cellW} height={cellH} rx={3} fill={toColor(val, maxVal)} />
                  {val > 0 && (
                    <text
                      x={x + cellW / 2}
                      y={y + cellH / 2 + 1}
                      textAnchor="middle"
                      dominantBaseline="middle"
                      fill={val / maxVal > 0.5 ? 'rgba(255,255,255,0.9)' : 'rgba(255,255,255,0.35)'}
                      fontSize="6"
                      fontWeight={val / maxVal > 0.7 ? '700' : '400'}
                      fontFamily="sans-serif"
                    >
                      {val < 10 ? val.toFixed(1) : Math.round(val)}
                    </text>
                  )}
                </g>
              );
            })}
          </g>
        );
      })}
      {/* Legenda de intensidade */}
      <text x={ox} y={oy + 4 * (cellH + gap) + 12} fill="rgba(255,255,255,0.25)" fontSize="6.5" fontFamily="sans-serif">
        % conversão por canal/mês
      </text>
      {[0.1, 0.3, 0.5, 0.7, 0.9].map((n, i) => (
        <rect
          key={i}
          x={ox + 120 + i * 14}
          y={oy + 4 * (cellH + gap) + 5}
          width={12}
          height={8}
          rx={2}
          fill={toColor(n * 50, 50)}
        />
      ))}
      <text
        x={ox + 120}
        y={oy + 4 * (cellH + gap) + 22}
        fill="rgba(255,255,255,0.2)"
        fontSize="5.5"
        fontFamily="sans-serif"
      >
        baixo
      </text>
      <text
        x={ox + 120 + 60}
        y={oy + 4 * (cellH + gap) + 22}
        fill="rgba(255,255,255,0.2)"
        fontSize="5.5"
        fontFamily="sans-serif"
      >
        alto
      </text>
    </svg>
  );
};

/** Carta 11 - Dispersão: valor do contrato vs parcelas com risco de inadimplência */
const ChartScatter = () => {
  const points = [
    { v: 1.4, p: 2, n: 115, r: 4 },
    { v: 1.5, p: 5, n: 83, r: 18 },
    { v: 1.6, p: 8, n: 34, r: 18 },
    { v: 3.2, p: 2, n: 167, r: 11 },
    { v: 3.2, p: 5, n: 140, r: 19 },
    { v: 3.5, p: 8, n: 159, r: 18 },
    { v: 3.7, p: 13, n: 122, r: 24 },
    { v: 7.1, p: 2, n: 71, r: 7 },
    { v: 7, p: 8, n: 66, r: 23 },
    { v: 7, p: 13, n: 127, r: 24 },
    { v: 7.8, p: 19, n: 96, r: 29 },
    { v: 8.7, p: 30, n: 22, r: 36 },
    { v: 12.3, p: 2, n: 48, r: 10 },
    { v: 12.5, p: 20, n: 77, r: 16 },
    { v: 12.5, p: 28, n: 67, r: 33 },
    { v: 16.9, p: 2, n: 58, r: 10 },
    { v: 16.9, p: 13, n: 88, r: 34 },
    { v: 16.9, p: 20, n: 168, r: 22 },
    { v: 17.2, p: 30, n: 204, r: 27 },
    { v: 24, p: 20, n: 27, r: 4 },
    { v: 24, p: 30, n: 45, r: 33 },
    { v: 33, p: 20, n: 20, r: 25 },
    { v: 33, p: 30, n: 30, r: 33 },
    { v: 49, p: 38, n: 2, r: 50 },
  ];

  const ox = 32,
    oy = 8,
    w = 230,
    h = 100;
  const maxV = 55,
    maxP = 42;
  const toX = (v: number) => ox + (v / maxV) * w;
  const toY = (p: number) => oy + h - (p / maxP) * h;
  const toR = (n: number) => Math.max(2.5, Math.min(8, Math.sqrt(n) * 0.65));
  const toColor = (risk: number) => {
    if (risk < 15) return '#8B5CF6';
    if (risk < 25) return 'rgba(139,92,246,0.6)';
    if (risk < 35) return '#F97171';
    return '#EF4444';
  };

  return (
    <svg viewBox="0 0 280 140" className="w-full h-auto">
      {[0, 10, 20, 30, 40].map((p) => (
        <g key={`g-${p}`}>
          <line x1={ox} y1={toY(p)} x2={ox + w} y2={toY(p)} stroke="rgba(255,255,255,0.04)" strokeWidth="0.5" />
          <text
            x={ox - 4}
            y={toY(p) + 3}
            textAnchor="end"
            fill="rgba(255,255,255,0.2)"
            fontSize="6.5"
            fontFamily="sans-serif"
          >
            {p}
          </text>
        </g>
      ))}
      {[0, 10, 20, 30, 40, 50].map((v) => (
        <line
          key={`v-${v}`}
          x1={toX(v)}
          y1={oy}
          x2={toX(v)}
          y2={oy + h}
          stroke="rgba(255,255,255,0.04)"
          strokeWidth="0.5"
        />
      ))}
      <rect x={ox} y={toY(maxP)} width={w} height={toY(24) - toY(maxP)} fill="rgba(249,113,113,0.04)" rx="2" />
      <text
        x={ox + w - 2}
        y={toY(36)}
        textAnchor="end"
        fill="rgba(249,113,113,0.3)"
        fontSize="6"
        fontFamily="sans-serif"
      >
        zona risco
      </text>
      {points.map((pt, i) => (
        <circle key={i} cx={toX(pt.v)} cy={toY(pt.p)} r={toR(pt.n)} fill={toColor(pt.r)} opacity={0.75} />
      ))}
      <line
        x1={toX(1)}
        y1={toY(3)}
        x2={toX(50)}
        y2={toY(35)}
        stroke="rgba(139,92,246,0.25)"
        strokeWidth="1"
        strokeDasharray="4 3"
      />
      <text
        x={ox + w / 2}
        y={oy + h + 18}
        textAnchor="middle"
        fill="rgba(255,255,255,0.3)"
        fontSize="7"
        fontFamily="sans-serif"
      >
        Valor do contrato (R$ mil)
      </text>
      <text
        x={6}
        y={oy + h / 2}
        textAnchor="middle"
        fill="rgba(255,255,255,0.3)"
        fontSize="7"
        fontFamily="sans-serif"
        transform={`rotate(-90, 6, ${oy + h / 2})`}
      >
        Parcelas
      </text>
      <circle cx={ox + 2} cy={132} r="3" fill="#8B5CF6" />
      <text x={ox + 8} y={134} fill="rgba(255,255,255,0.3)" fontSize="6" fontFamily="sans-serif">
        &lt;15%
      </text>
      <circle cx={ox + 38} cy={132} r="3" fill="rgba(139,92,246,0.6)" />
      <text x={ox + 44} y={134} fill="rgba(255,255,255,0.3)" fontSize="6" fontFamily="sans-serif">
        15-25%
      </text>
      <circle cx={ox + 80} cy={132} r="3" fill="#F97171" />
      <text x={ox + 86} y={134} fill="rgba(255,255,255,0.3)" fontSize="6" fontFamily="sans-serif">
        25-35%
      </text>
      <circle cx={ox + 122} cy={132} r="3" fill="#EF4444" />
      <text x={ox + 128} y={134} fill="rgba(255,255,255,0.3)" fontSize="6" fontFamily="sans-serif">
        &gt;35% inadimpl.
      </text>
    </svg>
  );
};

/** Carta 13 - Ticket Medio: evolucao mensal do ticket medio de vendas */
const ChartTicket = () => {
  const data = [
    { mes: 'Jan', val: 8.4 },
    { mes: 'Fev', val: 7.4 },
    { mes: 'Mar', val: 9.9 },
    { mes: 'Abr', val: 7.8 },
    { mes: 'Mai', val: 6.3 },
    { mes: 'Jun', val: 6.4 },
    { mes: 'Jul', val: 6.5 },
    { mes: 'Ago', val: 6.2 },
    { mes: 'Set', val: 5.9 },
    { mes: 'Out', val: 7.1 },
    { mes: 'Nov', val: 8.0 },
    { mes: 'Dez', val: 8.3 },
  ];
  const ox = 28,
    oy = 8;
  const w = 240,
    h = 92;
  const baseY = oy + h;
  const minV = 5,
    maxV = 10.5;
  const toX = (i: number) => ox + (i / 11) * w;
  const toY = (v: number) => baseY - ((v - minV) / (maxV - minV)) * h;

  const linePath = data.map((d, i) => `${i === 0 ? 'M' : 'L'}${toX(i)},${toY(d.val)}`).join(' ');
  const areaPath = `${linePath} L${toX(11)},${baseY} L${toX(0)},${baseY} Z`;

  return (
    <svg viewBox="0 0 280 140" className="w-full h-auto">
      <defs>
        <linearGradient id="ticketGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0" />
        </linearGradient>
      </defs>
      {/* Grid */}
      {[5, 7.5, 10].map((v) => (
        <g key={v}>
          <line x1={ox} y1={toY(v)} x2={ox + w} y2={toY(v)} stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
          <text
            x={ox - 3}
            y={toY(v) + 3}
            textAnchor="end"
            fill="rgba(255,255,255,0.25)"
            fontSize="7"
            fontFamily="sans-serif"
          >
            {v}k
          </text>
        </g>
      ))}
      {/* Area + Linha */}
      <path d={areaPath} fill="url(#ticketGrad)" />
      <path d={linePath} fill="none" stroke="#8B5CF6" strokeWidth="2" strokeLinejoin="round" />
      {/* Pontos */}
      {data.map((d, i) => (
        <circle
          key={i}
          cx={toX(i)}
          cy={toY(d.val)}
          r={i === 2 || i === 8 ? 3.5 : 1.5}
          fill={i === 2 ? '#8B5CF6' : i === 8 ? '#F97171' : 'rgba(139,92,246,0.5)'}
        />
      ))}
      {/* Pico Mar */}
      <text
        x={toX(2)}
        y={toY(9.9) - 7}
        textAnchor="middle"
        fill="#8B5CF6"
        fontSize="8"
        fontWeight="700"
        fontFamily="sans-serif"
      >
        R$ 9.9k
      </text>
      {/* Vale Set */}
      <text
        x={toX(8)}
        y={toY(5.9) + 13}
        textAnchor="middle"
        fill="#F97171"
        fontSize="8"
        fontWeight="700"
        fontFamily="sans-serif"
      >
        R$ 5.9k
      </text>
      {/* Seta de queda */}
      <line
        x1={toX(2) + 10}
        y1={toY(9.9)}
        x2={toX(8) - 10}
        y2={toY(5.9)}
        stroke="rgba(249,113,113,0.2)"
        strokeWidth="1"
        strokeDasharray="3 2"
      />
      <text
        x={(toX(2) + toX(8)) / 2}
        y={(toY(9.9) + toY(5.9)) / 2 - 5}
        textAnchor="middle"
        fill="rgba(249,113,113,0.5)"
        fontSize="7.5"
        fontWeight="600"
        fontFamily="sans-serif"
      >
        -41%
      </text>
      {/* Meses */}
      {data.map((d, i) => (
        <text
          key={`m${i}`}
          x={toX(i)}
          y={baseY + 12}
          textAnchor="middle"
          fill="rgba(255,255,255,0.3)"
          fontSize="7"
          fontFamily="sans-serif"
        >
          {d.mes}
        </text>
      ))}
    </svg>
  );
};

/* ============================================================
   Dados das 5 cartas
   ============================================================ */

/** Constroi cards traduzidos (chamado dentro do componente com acesso a t) */
function buildCards(t: (key: string) => string): IndustryCard[] {
  return [
    {
      page: 1,
      title: t('card0_title'),
      discovery: t('card0_discovery'),
      stats: [
        { label: t('card0_stat0_label'), value: t('card0_stat0_value') },
        { label: t('card0_stat1_label'), value: t('card0_stat1_value') },
      ],
      chart: ChartFaturamento,
    },
    {
      page: 2,
      title: t('card1_title'),
      discovery: t('card1_discovery'),
      stats: [
        { label: t('card1_stat0_label'), value: t('card1_stat0_value') },
        { label: t('card1_stat1_label'), value: t('card1_stat1_value') },
      ],
      chart: () => <ChartFunil t={t} />,
    },
    {
      page: 3,
      title: t('card2_title'),
      discovery: t('card2_discovery'),
      stats: [
        { label: t('card2_stat0_label'), value: t('card2_stat0_value') },
        { label: t('card2_stat1_label'), value: t('card2_stat1_value') },
      ],
      chart: () => <ChartCustos t={t} />,
    },
    {
      page: 4,
      title: t('card3_title'),
      discovery: t('card3_discovery'),
      stats: [
        { label: t('card3_stat0_label'), value: t('card3_stat0_value') },
        { label: t('card3_stat1_label'), value: t('card3_stat1_value') },
      ],
      chart: ChartAvaliadores,
    },
    {
      page: 5,
      title: t('card4_title'),
      discovery: t('card4_discovery'),
      stats: [
        { label: t('card4_stat0_label'), value: t('card4_stat0_value') },
        { label: t('card4_stat1_label'), value: t('card4_stat1_value') },
      ],
      chart: ChartInadimplencia,
    },
  ];
}

/* ============================================================
   CSS da borda holografica (injetado uma vez)
   ============================================================ */

const holoStyles = `
@property --holo-angle {
  syntax: '<angle>';
  initial-value: 0deg;
  inherits: false;
}
@keyframes holoSpin {
  to { --holo-angle: 360deg; }
}
`;

/* ============================================================
   Componente de carta individual
   ============================================================ */

const IndustryCardComponent = ({ card, industryLabel }: { card: IndustryCard; industryLabel: string }) => {
  const Chart = card.chart;

  return (
    <div
      className="holo-card-wrapper rounded-[16px]"
      style={{
        background: `conic-gradient(from var(--holo-angle), #6E71F9, #8B5CF6, #7C3AED, #6E71F9)`,
        padding: '2px',
        animation: 'holoSpin 4s linear infinite',
      }}
    >
      <div className="bg-[#1a1a1a] rounded-[14px] p-5 md:p-6 flex flex-col h-full">
        {/* Header: ramo + pagina */}
        <div className="flex items-center justify-between mb-4">
          <span className="text-[11px] tracking-wider uppercase text-white/70 flex items-center gap-1.5">
            <span className="text-[#8B5CF6]">&#9733;</span>
            {industryLabel}
          </span>
          <span className="text-[11px] text-white/50 tabular-nums">{card.page}/5</span>
        </div>

        {/* Grafico SVG */}
        <div className="mb-4 px-1">
          <Chart />
        </div>

        {/* Titulo */}
        <h3 className="font-aldrich text-white leading-tight mb-2" style={{ fontSize: '20px', fontWeight: 400 }}>
          {card.title}
        </h3>

        {/* Descoberta */}
        <p className="text-white/70 text-[13px] leading-relaxed mb-4 font-sans">"{card.discovery}"</p>

        {/* Divider */}
        <div className="border-t border-white/10 my-auto" />

        {/* Stats */}
        <div className="pt-3 space-y-1.5">
          {card.stats.map((s) => (
            <div key={s.label} className="flex items-center justify-between text-[12px] text-white/50 font-sans">
              <span>{s.label}</span>
              <span className="text-white/70 font-medium">{s.value}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

/* ============================================================
   Componente principal - Secao com carrossel
   ============================================================ */

/** Calcula distancia circular entre indices (para loop) */
const loopDist = (a: number, b: number, total: number) => {
  const d = a - b;
  if (Math.abs(d) <= total / 2) return d;
  return d > 0 ? d - total : d + total;
};

const OrientoIndustryCards = () => {
  const { t } = useT('industrycards');
  const cards = buildCards(t);

  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: 'center',
    containScroll: false,
    loop: true,
    dragFree: false,
  });

  const [selectedIndex, setSelectedIndex] = useState(0);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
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
  const scrollTo = useCallback((index: number) => emblaApi?.scrollTo(index), [emblaApi]);

  const total = cards.length;

  return (
    <section className="bg-[#0a0a0a] py-16 md:py-24 overflow-hidden">
      <style>{holoStyles}</style>

      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-[62px]">
        {/* Titulo da secao */}
        <AnimatedSection>
          <div className="text-center mb-12 md:mb-16">
            <h2
              className="font-aldrich leading-[1.2] tracking-[-0.64px]"
              style={{ fontSize: 'clamp(26px, 4vw, 32px)', fontWeight: 300 }}
            >
              <span className="text-white">{t('header_white')}</span>
              <span className="text-white/50">{t('header_gray')}</span>
            </h2>
          </div>
        </AnimatedSection>

        {/* Carrossel */}
        <AnimatedSection delay={0.15}>
          <div className="relative">
            {/* Setas laterais - apenas desktop */}
            <button
              onClick={scrollPrev}
              className="hidden md:flex absolute -left-4 lg:-left-6 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full border border-white/20 items-center justify-center transition-all duration-200 hover:border-white/40 hover:bg-white/5"
              aria-label={t('aria_prev')}
            >
              <ChevronLeft className="w-5 h-5 text-white" />
            </button>
            <button
              onClick={scrollNext}
              className="hidden md:flex absolute -right-4 lg:-right-6 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full border border-white/20 items-center justify-center transition-all duration-200 hover:border-white/40 hover:bg-white/5"
              aria-label={t('aria_next')}
            >
              <ChevronRight className="w-5 h-5 text-white" />
            </button>

            {/* Container do carrossel */}
            <div className="overflow-hidden" ref={emblaRef}>
              <div className="flex">
                {cards.map((card, i) => {
                  const dist = Math.abs(loopDist(i, selectedIndex, total));
                  const isActive = dist === 0;
                  const scale = isActive ? 1 : Math.max(0.8, 1 - dist * 0.1);
                  const cardOpacity = isActive ? 1 : Math.max(0.4, 1 - dist * 0.3);

                  return (
                    <div
                      key={card.page}
                      className="min-w-0 shrink-0 basis-[85%] sm:basis-[60%] md:basis-[42%] lg:basis-[34%] px-3"
                      style={{
                        transform: `scale(${scale})`,
                        opacity: cardOpacity,
                        transition: 'transform 0.4s cubic-bezier(0.25,0.1,0.25,1), opacity 0.4s ease',
                        zIndex: isActive ? 10 : 5 - dist,
                      }}
                    >
                      <IndustryCardComponent card={card} industryLabel={t('industry_label')} />
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Navegacao: setas + dots */}
          <div className="flex items-center justify-center gap-3 mt-8">
            <button
              onClick={scrollPrev}
              className="w-9 h-9 rounded-full border border-white/30 bg-white/10 flex items-center justify-center transition-all hover:bg-white/20"
              aria-label={t('aria_prev')}
            >
              <ChevronLeft className="w-4 h-4 text-white" />
            </button>
            <div className="flex items-center gap-2">
              {cards.map((_, i) => (
                <button
                  key={i}
                  onClick={() => scrollTo(i)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    i === selectedIndex ? 'bg-[#8B5CF6] scale-125' : 'bg-white/20 hover:bg-white/30'
                  }`}
                  aria-label={`${t('aria_go_to')} ${i + 1}`}
                />
              ))}
            </div>
            <button
              onClick={scrollNext}
              className="w-9 h-9 rounded-full border border-white/30 bg-white/10 flex items-center justify-center transition-all hover:bg-white/20"
              aria-label={t('aria_next')}
            >
              <ChevronRight className="w-4 h-4 text-white" />
            </button>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default OrientoIndustryCards;

/* Exports para uso no popup de segmentos */
export {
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
};
export type { IndustryCard, CardStat };
