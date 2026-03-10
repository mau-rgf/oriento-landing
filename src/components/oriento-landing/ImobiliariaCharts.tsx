/* ============================================================
   Charts SVG para Imobiliarias (Real Estate)
   14 graficos — viewBox "0 0 280 140"
   Paleta: roxo monocromatico (#8B5CF6) + branco/opacidade
   ============================================================ */

/* Paleta monocromatica roxa */
const P = {
  o5: 'rgba(139,92,246,0.05)',
  o10: 'rgba(139,92,246,0.10)',
  o15: 'rgba(139,92,246,0.15)',
  o20: 'rgba(139,92,246,0.20)',
  o30: 'rgba(139,92,246,0.30)',
  o40: 'rgba(139,92,246,0.40)',
  o50: 'rgba(139,92,246,0.50)',
  o60: 'rgba(139,92,246,0.60)',
  o70: 'rgba(139,92,246,0.70)',
  o80: 'rgba(139,92,246,0.80)',
  o90: 'rgba(139,92,246,0.90)',
  solid: '#8B5CF6',
  light: '#A78BFA',
  lighter: '#C4B5FD',
  dark: '#7C3AED',
};

/* 1. Waterfall — Anatomia da Comissao */
export const ChartImobAnatomia = () => {
  const items = [
    { label: 'Comissao', val: 18, cum: 0, op: 0.9 },
    { label: 'Impostos', val: -5.4, cum: 18, op: 0.7 },
    { label: 'Corretor', val: -3.6, cum: 12.6, op: 0.6 },
    { label: 'Mktg', val: -2.7, cum: 9, op: 0.5 },
    { label: 'Escrit.', val: -1.8, cum: 6.3, op: 0.4 },
    { label: 'Sistemas', val: -1.5, cum: 4.5, op: 0.35 },
    { label: 'Sobra', val: 3, cum: 0, op: 0.95 },
  ];
  const ox = 8,
    oy = 13,
    w = 264,
    h = 92;
  const bw = w / items.length - 4;
  const scale = h / 18;

  return (
    <svg viewBox="0 0 280 140" className="w-full h-auto">
      <line x1={ox} y1={oy + h} x2={ox + w} y2={oy + h} stroke="rgba(255,255,255,0.08)" strokeWidth="0.5" />
      {items.map((it, i) => {
        const x = ox + i * (bw + 4) + 2;
        const isFirst = i === 0;
        const isLast = i === items.length - 1;
        const barH = Math.abs(it.val) * scale;
        let barY: number;
        if (isFirst) barY = oy + h - barH;
        else if (isLast) barY = oy + h - barH;
        else barY = oy + h - it.cum * scale;
        return (
          <g key={i}>
            <rect x={x} y={barY} width={bw} height={barH} rx="2" fill={P.solid} opacity={it.op} />
            {!isFirst && !isLast && i < items.length - 1 && (
              <line
                x1={x + bw}
                y1={barY + barH}
                x2={x + bw + 4}
                y2={barY + barH}
                stroke="rgba(255,255,255,0.1)"
                strokeWidth="0.5"
                strokeDasharray="2,1"
              />
            )}
            <text
              x={x + bw / 2}
              y={barY - 3}
              textAnchor="middle"
              fill="rgba(255,255,255,0.85)"
              fontSize="6.5"
              fontWeight="600"
              fontFamily="sans-serif"
            >
              {isFirst || isLast ? `R$${Math.abs(it.val)}k` : `-R$${Math.abs(it.val)}k`}
            </text>
            <text
              x={x + bw / 2}
              y={oy + h + 10}
              textAnchor="middle"
              fill="rgba(255,255,255,0.4)"
              fontSize="5.5"
              fontFamily="sans-serif"
            >
              {it.label}
            </text>
          </g>
        );
      })}
      <text
        x={140}
        y={oy + h + 22}
        textAnchor="middle"
        fill={P.light}
        fontSize="6.5"
        fontWeight="700"
        fontFamily="sans-serif"
      >
        Venda R$600k x 3% = R$18k -- sobram R$3k (17%)
      </text>
    </svg>
  );
};

/* 2. Funil — 5 etapas do imovel */
export const ChartImobFunil = () => {
  const stages = [
    { label: 'Lead', pct: '100%' },
    { label: 'Visita', pct: '22%' },
    { label: 'Proposta', pct: '8%' },
    { label: 'Negociacao', pct: '4%' },
    { label: 'Escritura', pct: '2.5%' },
  ];
  const cx = 140,
    sy = 6,
    stageH = 22,
    gap = 2;
  const widths = [260, 170, 110, 70, 44];
  const opacities = [0.2, 0.35, 0.5, 0.65, 0.9];

  return (
    <svg viewBox="0 0 280 140" className="w-full h-auto">
      <defs>
        {widths.map((_, i) => (
          <linearGradient key={i} id={`imFg${i}`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor={P.solid} stopOpacity={opacities[i] * 0.5} />
            <stop offset="50%" stopColor={P.solid} stopOpacity={opacities[i]} />
            <stop offset="100%" stopColor={P.solid} stopOpacity={opacities[i] * 0.5} />
          </linearGradient>
        ))}
      </defs>
      {stages.map((s, i) => {
        const topW = widths[i];
        const botW = i < widths.length - 1 ? widths[i + 1] : widths[i] * 0.7;
        const y = sy + i * (stageH + gap);
        const tl = cx - topW / 2,
          tr = cx + topW / 2;
        const bl = cx - botW / 2,
          br = cx + botW / 2;
        return (
          <g key={i}>
            <polygon
              points={`${tl},${y} ${tr},${y} ${br},${y + stageH} ${bl},${y + stageH}`}
              fill={`url(#imFg${i})`}
              stroke="rgba(255,255,255,0.06)"
              strokeWidth="0.5"
            />
            <text
              x={cx - 2}
              y={y + stageH / 2 + 1}
              textAnchor="end"
              fill="rgba(255,255,255,0.8)"
              fontSize="7"
              fontWeight="500"
              fontFamily="sans-serif"
              dominantBaseline="middle"
            >
              {s.label}
            </text>
            <text
              x={cx + 4}
              y={y + stageH / 2 + 1}
              textAnchor="start"
              fill="rgba(255,255,255,0.95)"
              fontSize="9"
              fontWeight="700"
              fontFamily="sans-serif"
              dominantBaseline="middle"
            >
              {s.pct}
            </text>
          </g>
        );
      })}
      <text x={140} y={136} textAnchor="middle" fill="rgba(255,255,255,0.35)" fontSize="6" fontFamily="sans-serif">
        Apenas 2.5% dos leads chegam a escritura
      </text>
    </svg>
  );
};

/* 3. Ciclo de Venda — Barras horizontais por tipo */
export const ChartImobCiclo = () => {
  const items = [
    { label: 'Apartamento', dias: 45, op: 0.5 },
    { label: 'Casa', dias: 72, op: 0.6 },
    { label: 'Comercial', dias: 95, op: 0.75 },
    { label: 'Terreno', dias: 120, op: 0.9 },
  ];
  const ox = 72,
    oy = 14,
    w = 192,
    h = 100;
  const barH = h / items.length - 6;
  const maxDias = 120;

  return (
    <svg viewBox="0 0 280 140" className="w-full h-auto">
      {items.map((it, i) => {
        const y = oy + i * (barH + 6);
        const barW = (it.dias / maxDias) * w;
        return (
          <g key={i}>
            <text
              x={ox - 4}
              y={y + barH / 2 + 1}
              textAnchor="end"
              fill="rgba(255,255,255,0.6)"
              fontSize="7"
              fontFamily="sans-serif"
              dominantBaseline="middle"
            >
              {it.label}
            </text>
            <rect x={ox} y={y} width={barW} height={barH} rx="3" fill={P.solid} opacity={it.op} />
            <text
              x={ox + barW + 4}
              y={y + barH / 2 + 1}
              textAnchor="start"
              fill="rgba(255,255,255,0.85)"
              fontSize="7.5"
              fontWeight="600"
              fontFamily="sans-serif"
              dominantBaseline="middle"
            >
              {it.dias}d
            </text>
          </g>
        );
      })}
      <text x={140} y={132} textAnchor="middle" fill={P.light} fontSize="6.5" fontWeight="600" fontFamily="sans-serif">
        Terreno leva 2.7x mais que apartamento
      </text>
    </svg>
  );
};

/* 4. Ticket Medio por Bairro — Barras verticais */
export const ChartImobTicket = () => {
  const items = [
    { label: 'Centro', val: 280, op: 0.5 },
    { label: 'Zona Sul', val: 450, op: 0.9 },
    { label: 'Zona Oeste', val: 380, op: 0.7 },
    { label: 'Interior', val: 180, op: 0.35 },
  ];
  const ox = 20,
    oy = 12,
    w = 240,
    h = 91;
  const bw = w / items.length - 12;
  const maxVal = 450;

  return (
    <svg viewBox="0 0 280 140" className="w-full h-auto">
      <line x1={ox} y1={oy + h} x2={ox + w + 16} y2={oy + h} stroke="rgba(255,255,255,0.08)" strokeWidth="0.5" />
      {items.map((it, i) => {
        const x = ox + i * (bw + 12) + 6;
        const barH = (it.val / maxVal) * h;
        const barY = oy + h - barH;
        return (
          <g key={i}>
            <rect x={x} y={barY} width={bw} height={barH} rx="3" fill={P.solid} opacity={it.op} />
            <text
              x={x + bw / 2}
              y={barY - 4}
              textAnchor="middle"
              fill="rgba(255,255,255,0.85)"
              fontSize="7"
              fontWeight="600"
              fontFamily="sans-serif"
            >
              R${it.val}k
            </text>
            <text
              x={x + bw / 2}
              y={oy + h + 10}
              textAnchor="middle"
              fill="rgba(255,255,255,0.45)"
              fontSize="6"
              fontFamily="sans-serif"
            >
              {it.label}
            </text>
          </g>
        );
      })}
      <text
        x={140}
        y={oy + h + 22}
        textAnchor="middle"
        fill={P.light}
        fontSize="6.5"
        fontWeight="600"
        fontFamily="sans-serif"
      >
        Zona Sul: ticket 2.5x maior que Interior
      </text>
    </svg>
  );
};

/* 5. Ranking Corretores — Pareto */
export const ChartImobCorretor = () => {
  const items = [
    { label: 'Corretor A', vendas: 18, op: 0.9 },
    { label: 'Corretor B', vendas: 12, op: 0.7 },
    { label: 'Corretor C', vendas: 8, op: 0.5 },
    { label: 'Corretor D', vendas: 5, op: 0.35 },
    { label: 'Corretor E', vendas: 3, op: 0.25 },
  ];
  const ox = 72,
    oy = 8,
    w = 178,
    h = 100;
  const barH = h / items.length - 5;
  const maxV = 18;

  return (
    <svg viewBox="0 0 280 140" className="w-full h-auto">
      {/* Linha de referencia para top 20% */}
      <line
        x1={ox}
        y1={oy + 2 * (barH + 5) - 1}
        x2={ox + w + 6}
        y2={oy + 2 * (barH + 5) - 1}
        stroke={P.light}
        strokeWidth="0.5"
        strokeDasharray="3,2"
        opacity={0.4}
      />
      <text
        x={ox + w + 8}
        y={oy + (barH + 5) - 1}
        textAnchor="start"
        fill={P.light}
        fontSize="5.5"
        fontFamily="sans-serif"
        opacity={0.7}
      >
        Top 20%
      </text>
      <text
        x={ox + w + 8}
        y={oy + (barH + 5) + 6}
        textAnchor="start"
        fill={P.light}
        fontSize="5"
        fontFamily="sans-serif"
        opacity={0.5}
      >
        = 65%
      </text>
      {items.map((it, i) => {
        const y = oy + i * (barH + 5);
        const barW = (it.vendas / maxV) * w;
        return (
          <g key={i}>
            <text
              x={ox - 4}
              y={y + barH / 2 + 1}
              textAnchor="end"
              fill="rgba(255,255,255,0.55)"
              fontSize="6.5"
              fontFamily="sans-serif"
              dominantBaseline="middle"
            >
              {it.label}
            </text>
            <rect x={ox} y={y} width={barW} height={barH} rx="2.5" fill={P.solid} opacity={it.op} />
            <text
              x={ox + barW + 4}
              y={y + barH / 2 + 1}
              textAnchor="start"
              fill="rgba(255,255,255,0.8)"
              fontSize="7"
              fontWeight="600"
              fontFamily="sans-serif"
              dominantBaseline="middle"
            >
              {it.vendas}
            </text>
          </g>
        );
      })}
      <text x={140} y={132} textAnchor="middle" fill="rgba(255,255,255,0.35)" fontSize="6" fontFamily="sans-serif">
        Top 2 corretores = 65% das vendas (Pareto)
      </text>
    </svg>
  );
};

/* 6. Sazonalidade — Area line 12 meses */
export const ChartImobSazonalidade = () => {
  const meses = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'];
  const vals = [55, 62, 88, 70, 58, 38, 35, 52, 82, 85, 65, 42];
  const ox = 10,
    oy = 14,
    w = 260,
    h = 86;
  const maxV = 100;
  const pts = vals.map((v, i) => ({
    x: ox + (i / (vals.length - 1)) * w,
    y: oy + h - (v / maxV) * h,
  }));
  const linePath = pts.map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x},${p.y}`).join(' ');
  const areaPath = `${linePath} L${pts[pts.length - 1].x},${oy + h} L${pts[0].x},${oy + h} Z`;

  return (
    <svg viewBox="0 0 280 140" className="w-full h-auto">
      <defs>
        <linearGradient id="imSazGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={P.solid} stopOpacity="0.35" />
          <stop offset="100%" stopColor={P.solid} stopOpacity="0.03" />
        </linearGradient>
      </defs>
      <line x1={ox} y1={oy + h} x2={ox + w} y2={oy + h} stroke="rgba(255,255,255,0.08)" strokeWidth="0.5" />
      <path d={areaPath} fill="url(#imSazGrad)" />
      <path d={linePath} fill="none" stroke={P.solid} strokeWidth="1.5" opacity={0.8} />
      {/* Destaque melhor trimestre (Set-Out) */}
      <rect
        x={pts[8].x - 4}
        y={oy - 2}
        width={pts[9].x - pts[8].x + 8}
        height={h + 4}
        rx="3"
        fill={P.solid}
        opacity={0.08}
      />
      <text
        x={(pts[8].x + pts[9].x) / 2}
        y={oy + 2}
        textAnchor="middle"
        fill={P.lighter}
        fontSize="5"
        fontFamily="sans-serif"
        opacity={0.7}
      >
        Pico
      </text>
      {/* Picos */}
      {[2, 8, 9].map((i) => (
        <circle key={i} cx={pts[i].x} cy={pts[i].y} r="2.5" fill={P.solid} opacity={0.9} />
      ))}
      {/* Labels meses */}
      {meses.map((m, i) => (
        <text
          key={i}
          x={pts[i].x}
          y={oy + h + 10}
          textAnchor="middle"
          fill="rgba(255,255,255,0.3)"
          fontSize="5"
          fontFamily="sans-serif"
        >
          {m}
        </text>
      ))}
      <text
        x={140}
        y={oy + h + 22}
        textAnchor="middle"
        fill={P.light}
        fontSize="6.5"
        fontWeight="600"
        fontFamily="sans-serif"
      >
        Picos em Mar e Set-Out -- baixa Jun-Jul
      </text>
    </svg>
  );
};

/* 7. Canal de Captacao — Barras horizontais */
export const ChartImobCanal = () => {
  const items = [
    { label: 'Portais', pct: 35, op: 0.9 },
    { label: 'Indicacao', pct: 28, op: 0.7 },
    { label: 'Placa', pct: 15, op: 0.5 },
    { label: 'Instagram', pct: 12, op: 0.38 },
    { label: 'Google', pct: 10, op: 0.28 },
  ];
  const ox = 62,
    oy = 8,
    w = 180,
    h = 108;
  const barH = h / items.length - 5;
  const maxP = 35;

  return (
    <svg viewBox="0 0 280 140" className="w-full h-auto">
      {items.map((it, i) => {
        const y = oy + i * (barH + 5);
        const barW = (it.pct / maxP) * w;
        return (
          <g key={i}>
            <text
              x={ox - 4}
              y={y + barH / 2 + 1}
              textAnchor="end"
              fill="rgba(255,255,255,0.55)"
              fontSize="6.5"
              fontFamily="sans-serif"
              dominantBaseline="middle"
            >
              {it.label}
            </text>
            <rect x={ox} y={y} width={barW} height={barH} rx="2.5" fill={P.solid} opacity={it.op} />
            <text
              x={ox + barW + 4}
              y={y + barH / 2 + 1}
              textAnchor="start"
              fill="rgba(255,255,255,0.85)"
              fontSize="7"
              fontWeight="600"
              fontFamily="sans-serif"
              dominantBaseline="middle"
            >
              {it.pct}%
            </text>
          </g>
        );
      })}
      <text x={140} y={134} textAnchor="middle" fill="rgba(255,255,255,0.35)" fontSize="6" fontFamily="sans-serif">
        Portais + Indicacao = 63% dos leads
      </text>
    </svg>
  );
};

/* 8. Tempo de Decaimento — Lead esfria */
export const ChartImobTempo = () => {
  const pontos = [
    { dia: 0, pct: 100 },
    { dia: 7, pct: 65 },
    { dia: 15, pct: 40 },
    { dia: 30, pct: 22 },
    { dia: 60, pct: 10 },
    { dia: 90, pct: 4 },
  ];
  const ox = 28,
    oy = 16,
    w = 220,
    h = 84;
  const maxDia = 90,
    maxPct = 100;
  const pts = pontos.map((p) => ({
    x: ox + (p.dia / maxDia) * w,
    y: oy + h - (p.pct / maxPct) * h,
    ...p,
  }));
  const linePath = pts.map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x},${p.y}`).join(' ');
  const areaPath = `${linePath} L${pts[pts.length - 1].x},${oy + h} L${pts[0].x},${oy + h} Z`;
  // Zona de acao em 40%
  const zonaY = oy + h - (40 / maxPct) * h;

  return (
    <svg viewBox="0 0 280 140" className="w-full h-auto">
      <defs>
        <linearGradient id="imDecayGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={P.solid} stopOpacity="0.3" />
          <stop offset="100%" stopColor={P.solid} stopOpacity="0.02" />
        </linearGradient>
      </defs>
      <line x1={ox} y1={oy + h} x2={ox + w} y2={oy + h} stroke="rgba(255,255,255,0.08)" strokeWidth="0.5" />
      {/* Zona de acao */}
      <line
        x1={ox}
        y1={zonaY}
        x2={ox + w}
        y2={zonaY}
        stroke={P.light}
        strokeWidth="0.6"
        strokeDasharray="3,2"
        opacity={0.4}
      />
      <text
        x={ox + w - 2}
        y={zonaY - 4}
        textAnchor="end"
        fill={P.light}
        fontSize="5"
        fontFamily="sans-serif"
        opacity={0.6}
      >
        Zona acao
      </text>
      <path d={areaPath} fill="url(#imDecayGrad)" />
      <path d={linePath} fill="none" stroke={P.solid} strokeWidth="1.8" opacity={0.85} />
      {pts.map((p, i) => (
        <g key={i}>
          <circle cx={p.x} cy={p.y} r="2.5" fill={P.solid} opacity={0.9} />
          <text
            x={p.x}
            y={p.y - 6}
            textAnchor="middle"
            fill="rgba(255,255,255,0.75)"
            fontSize="6"
            fontWeight="600"
            fontFamily="sans-serif"
          >
            {p.pct}%
          </text>
          <text
            x={p.x}
            y={oy + h + 10}
            textAnchor="middle"
            fill="rgba(255,255,255,0.35)"
            fontSize="5"
            fontFamily="sans-serif"
          >
            {p.dia}d
          </text>
        </g>
      ))}
      <text
        x={140}
        y={oy + h + 22}
        textAnchor="middle"
        fill={P.light}
        fontSize="6.5"
        fontWeight="600"
        fontFamily="sans-serif"
      >
        Lead esfria: -60% em 15 dias
      </text>
    </svg>
  );
};

/* 9. Mix de Imoveis — Barra horizontal empilhada */
export const ChartImobMix = () => {
  const items = [
    { label: 'Resid. Venda', pct: 40, op: 0.9 },
    { label: 'Resid. Aluguel', pct: 25, op: 0.6 },
    { label: 'Comerc. Venda', pct: 20, op: 0.4 },
    { label: 'Comerc. Aluguel', pct: 15, op: 0.25 },
  ];
  const ox = 14,
    oy = 28,
    w = 252,
    barH = 28;

  let cumX = ox;
  const segments = items.map((it) => {
    const segW = (it.pct / 100) * w;
    const seg = { ...it, x: cumX, w: segW };
    cumX += segW;
    return seg;
  });

  return (
    <svg viewBox="0 0 280 140" className="w-full h-auto">
      <text x={140} y={16} textAnchor="middle" fill="rgba(255,255,255,0.5)" fontSize="7" fontFamily="sans-serif">
        Composicao do portfolio
      </text>
      {segments.map((s, i) => (
        <g key={i}>
          <rect
            x={s.x}
            y={oy}
            width={s.w}
            height={barH}
            rx={i === 0 ? 4 : i === segments.length - 1 ? 4 : 0}
            fill={P.solid}
            opacity={s.op}
          />
          {s.w > 30 && (
            <text
              x={s.x + s.w / 2}
              y={oy + barH / 2 + 1}
              textAnchor="middle"
              fill="rgba(255,255,255,0.9)"
              fontSize="7"
              fontWeight="600"
              fontFamily="sans-serif"
              dominantBaseline="middle"
            >
              {s.pct}%
            </text>
          )}
        </g>
      ))}
      {/* Legendas abaixo */}
      {items.map((it, i) => {
        const lx = ox + (i % 2) * 130;
        const ly = 72 + Math.floor(i / 2) * 22;
        return (
          <g key={i}>
            <rect x={lx} y={ly} width={10} height={10} rx="2" fill={P.solid} opacity={it.op} />
            <text
              x={lx + 14}
              y={ly + 5.5}
              textAnchor="start"
              fill="rgba(255,255,255,0.6)"
              fontSize="6.5"
              fontFamily="sans-serif"
              dominantBaseline="middle"
            >
              {it.label} ({it.pct}%)
            </text>
          </g>
        );
      })}
      <text x={140} y={132} textAnchor="middle" fill="rgba(255,255,255,0.35)" fontSize="6" fontFamily="sans-serif">
        Residencial venda domina com 40%
      </text>
    </svg>
  );
};

/* 10. Vacancia — Heatmap 4x3 */
export const ChartImobVacancia = () => {
  const tipos = ['Apt', 'Casa', 'Comerc.', 'Sala'];
  const regioes = ['Centro', 'Sul', 'Oeste'];
  const data = [
    [8, 5, 12], // Apt
    [6, 3, 10], // Casa
    [18, 14, 22], // Comercial
    [25, 20, 30], // Sala
  ];
  const ox = 50,
    oy = 22,
    cellW = 62,
    cellH = 22,
    gap = 2;
  const maxV = 30;

  return (
    <svg viewBox="0 0 280 140" className="w-full h-auto">
      <text x={140} y={12} textAnchor="middle" fill="rgba(255,255,255,0.5)" fontSize="7" fontFamily="sans-serif">
        % Vacancia por tipo e regiao
      </text>
      {/* Headers de colunas */}
      {regioes.map((r, j) => (
        <text
          key={j}
          x={ox + j * (cellW + gap) + cellW / 2}
          y={oy - 3}
          textAnchor="middle"
          fill="rgba(255,255,255,0.45)"
          fontSize="6"
          fontFamily="sans-serif"
        >
          {r}
        </text>
      ))}
      {tipos.map((t, i) => (
        <g key={i}>
          {/* Label da linha */}
          <text
            x={ox - 5}
            y={oy + i * (cellH + gap) + cellH / 2}
            textAnchor="end"
            fill="rgba(255,255,255,0.5)"
            fontSize="6"
            fontFamily="sans-serif"
            dominantBaseline="middle"
          >
            {t}
          </text>
          {regioes.map((_, j) => {
            const val = data[i][j];
            const op = 0.15 + (val / maxV) * 0.7;
            return (
              <g key={j}>
                <rect
                  x={ox + j * (cellW + gap)}
                  y={oy + i * (cellH + gap)}
                  width={cellW}
                  height={cellH}
                  rx="3"
                  fill={P.solid}
                  opacity={op}
                />
                <text
                  x={ox + j * (cellW + gap) + cellW / 2}
                  y={oy + i * (cellH + gap) + cellH / 2}
                  textAnchor="middle"
                  fill="rgba(255,255,255,0.85)"
                  fontSize="8"
                  fontWeight="600"
                  fontFamily="sans-serif"
                  dominantBaseline="middle"
                >
                  {val}%
                </text>
              </g>
            );
          })}
        </g>
      ))}
      <text x={140} y={130} textAnchor="middle" fill="rgba(255,255,255,0.35)" fontSize="5.5" fontFamily="sans-serif">
        Menor = melhor -- Zona Sul tem menor vacancia
      </text>
    </svg>
  );
};

/* 11. Comissao vs Volume — Scatter */
export const ChartImobComissao = () => {
  const pontos = [
    { vol: 2, com: 6, label: 'Baixo vol.', op: 0.4 },
    { vol: 5, com: 5, label: '', op: 0.5 },
    { vol: 10, com: 4.2, label: '', op: 0.6 },
    { vol: 18, com: 3.5, label: '', op: 0.75 },
    { vol: 30, com: 3, label: 'Alto vol.', op: 0.9 },
  ];
  const ox = 30,
    oy = 10,
    w = 220,
    h = 90;
  const maxVol = 35,
    maxCom = 7;

  return (
    <svg viewBox="0 0 280 140" className="w-full h-auto">
      {/* Eixos */}
      <line x1={ox} y1={oy} x2={ox} y2={oy + h} stroke="rgba(255,255,255,0.1)" strokeWidth="0.5" />
      <line x1={ox} y1={oy + h} x2={ox + w} y2={oy + h} stroke="rgba(255,255,255,0.1)" strokeWidth="0.5" />
      <text
        x={ox + w / 2}
        y={oy + h + 12}
        textAnchor="middle"
        fill="rgba(255,255,255,0.35)"
        fontSize="5.5"
        fontFamily="sans-serif"
      >
        Volume de vendas
      </text>
      <text
        x={ox - 6}
        y={oy + h / 2}
        textAnchor="middle"
        fill="rgba(255,255,255,0.35)"
        fontSize="5.5"
        fontFamily="sans-serif"
        transform={`rotate(-90,${ox - 6},${oy + h / 2})`}
      >
        Comissao %
      </text>
      {/* Linha de tendencia */}
      {(() => {
        const p0 = { x: ox + (2 / maxVol) * w, y: oy + h - (6 / maxCom) * h };
        const p4 = { x: ox + (30 / maxVol) * w, y: oy + h - (3 / maxCom) * h };
        return (
          <line
            x1={p0.x}
            y1={p0.y}
            x2={p4.x}
            y2={p4.y}
            stroke={P.light}
            strokeWidth="0.7"
            strokeDasharray="3,2"
            opacity={0.3}
          />
        );
      })()}
      {pontos.map((p, i) => {
        const x = ox + (p.vol / maxVol) * w;
        const y = oy + h - (p.com / maxCom) * h;
        return (
          <g key={i}>
            <circle cx={x} cy={y} r="5" fill={P.solid} opacity={p.op} />
            <text
              x={x}
              y={y - 8}
              textAnchor="middle"
              fill="rgba(255,255,255,0.75)"
              fontSize="6"
              fontWeight="600"
              fontFamily="sans-serif"
            >
              {p.com}%
            </text>
            {p.label && (
              <text
                x={x}
                y={y + 11}
                textAnchor="middle"
                fill="rgba(255,255,255,0.35)"
                fontSize="5"
                fontFamily="sans-serif"
              >
                {p.label}
              </text>
            )}
          </g>
        );
      })}
      <text
        x={140}
        y={oy + h + 24}
        textAnchor="middle"
        fill={P.light}
        fontSize="6.5"
        fontWeight="600"
        fontFamily="sans-serif"
      >
        Mais volume = mais poder de negociacao
      </text>
    </svg>
  );
};

/* 12. Retencao — Cohort de proprietarios */
export const ChartImobRetencao = () => {
  const pontos = [
    { ano: 1, pct: 72 },
    { ano: 2, pct: 58 },
    { ano: 3, pct: 48 },
    { ano: 5, pct: 35 },
  ];
  const ox = 30,
    oy = 10,
    w = 220,
    h = 88;
  const maxAno = 5.5,
    maxPct = 100;
  const pts = pontos.map((p) => ({
    x: ox + (p.ano / maxAno) * w,
    y: oy + h - (p.pct / maxPct) * h,
    ...p,
  }));
  const linePath = pts.map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x},${p.y}`).join(' ');
  const areaPath = `${linePath} L${pts[pts.length - 1].x},${oy + h} L${pts[0].x},${oy + h} Z`;

  return (
    <svg viewBox="0 0 280 140" className="w-full h-auto">
      <defs>
        <linearGradient id="imRetGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={P.solid} stopOpacity="0.3" />
          <stop offset="100%" stopColor={P.solid} stopOpacity="0.03" />
        </linearGradient>
      </defs>
      <line x1={ox} y1={oy + h} x2={ox + w} y2={oy + h} stroke="rgba(255,255,255,0.08)" strokeWidth="0.5" />
      <path d={areaPath} fill="url(#imRetGrad)" />
      <path d={linePath} fill="none" stroke={P.solid} strokeWidth="1.8" opacity={0.8} />
      {pts.map((p, i) => (
        <g key={i}>
          <circle cx={p.x} cy={p.y} r="3" fill={P.solid} opacity={0.9} />
          <text
            x={p.x}
            y={p.y - 7}
            textAnchor="middle"
            fill="rgba(255,255,255,0.85)"
            fontSize="7.5"
            fontWeight="600"
            fontFamily="sans-serif"
          >
            {p.pct}%
          </text>
          <text
            x={p.x}
            y={oy + h + 11}
            textAnchor="middle"
            fill="rgba(255,255,255,0.4)"
            fontSize="6"
            fontFamily="sans-serif"
          >
            {p.ano} ano{p.ano > 1 ? 's' : ''}
          </text>
        </g>
      ))}
      <text
        x={140}
        y={oy + h + 24}
        textAnchor="middle"
        fill={P.light}
        fontSize="6.5"
        fontWeight="600"
        fontFamily="sans-serif"
      >
        Renovacao cai pela metade em 5 anos
      </text>
    </svg>
  );
};

/* 13. ROI por Canal — Pares de barras verticais */
export const ChartImobRoi = () => {
  const canais = [
    { label: 'Portal X', custo: 2, vendas: 54, roi: '27x' },
    { label: 'Portal Y', custo: 1.5, vendas: 36, roi: '24x' },
    { label: 'Google', custo: 3, vendas: 42, roi: '14x' },
  ];
  const ox = 20,
    oy = 10,
    w = 240,
    h = 84;
  const groupW = w / canais.length;
  const barW = 22;
  const maxVendas = 54;
  const maxCusto = 54; // mesma escala para comparacao visual

  return (
    <svg viewBox="0 0 280 140" className="w-full h-auto">
      <line x1={ox} y1={oy + h} x2={ox + w} y2={oy + h} stroke="rgba(255,255,255,0.08)" strokeWidth="0.5" />
      {canais.map((c, i) => {
        const gx = ox + i * groupW + groupW / 2;
        const custoH = (c.custo / maxCusto) * h;
        const vendasH = (c.vendas / maxVendas) * h;
        const custoX = gx - barW - 2;
        const vendasX = gx + 2;
        // Destacar melhor ROI (Portal X)
        const isBest = i === 0;
        return (
          <g key={i}>
            {isBest && (
              <rect
                x={gx - groupW / 2 + 4}
                y={oy - 2}
                width={groupW - 8}
                height={h + 4}
                rx="4"
                fill={P.solid}
                opacity={0.06}
              />
            )}
            {/* Barra custo */}
            <rect x={custoX} y={oy + h - custoH} width={barW} height={custoH} rx="2" fill={P.solid} opacity={0.3} />
            <text
              x={custoX + barW / 2}
              y={oy + h - custoH - 3}
              textAnchor="middle"
              fill="rgba(255,255,255,0.6)"
              fontSize="5.5"
              fontWeight="500"
              fontFamily="sans-serif"
            >
              R${c.custo}k
            </text>
            {/* Barra vendas */}
            <rect
              x={vendasX}
              y={oy + h - vendasH}
              width={barW}
              height={vendasH}
              rx="2"
              fill={P.solid}
              opacity={isBest ? 0.9 : 0.65}
            />
            <text
              x={vendasX + barW / 2}
              y={oy + h - vendasH - 3}
              textAnchor="middle"
              fill="rgba(255,255,255,0.85)"
              fontSize="5.5"
              fontWeight="600"
              fontFamily="sans-serif"
            >
              R${c.vendas}k
            </text>
            {/* ROI */}
            <text
              x={gx}
              y={oy + h + 10}
              textAnchor="middle"
              fill={isBest ? P.lighter : 'rgba(255,255,255,0.45)'}
              fontSize="6.5"
              fontWeight={isBest ? '700' : '500'}
              fontFamily="sans-serif"
            >
              {c.label}
            </text>
            <text
              x={gx}
              y={oy + h + 19}
              textAnchor="middle"
              fill={isBest ? P.light : 'rgba(255,255,255,0.35)'}
              fontSize="6"
              fontWeight="600"
              fontFamily="sans-serif"
            >
              ROI {c.roi}
            </text>
          </g>
        );
      })}
      <text x={140} y={134} textAnchor="middle" fill="rgba(255,255,255,0.35)" fontSize="5.5" fontFamily="sans-serif">
        Portal X: melhor ROI (27x retorno)
      </text>
    </svg>
  );
};

/* 14. Locacao vs Venda — Dual gauge */
export const ChartImobLocVenda = () => {
  const cx = 140,
    cy = 70;
  const rOuter = 48,
    rInner = 32;
  // Locacao: margem 12% (esquerda)
  const locAngleStart = Math.PI;
  const locAngleEnd = Math.PI + (12 / 30) * Math.PI; // Proporcional
  // Venda: margem 3% (direita)
  const vendAngleStart = 0;
  const vendAngleEnd = -(3 / 30) * Math.PI; // Proporcional

  const arc = (cx: number, cy: number, r: number, startAngle: number, endAngle: number) => {
    const x1 = cx + r * Math.cos(startAngle);
    const y1 = cy + r * Math.sin(startAngle);
    const x2 = cx + r * Math.cos(endAngle);
    const y2 = cy + r * Math.sin(endAngle);
    const largeArc = Math.abs(endAngle - startAngle) >= Math.PI ? 1 : 0;
    const sweep = endAngle > startAngle ? 1 : 0;
    return `M${x1},${y1} A${r},${r} 0 ${largeArc} ${sweep} ${x2},${y2}`;
  };

  return (
    <svg viewBox="0 0 280 140" className="w-full h-auto">
      {/* Fundo circular esquerdo (Locacao) */}
      <path
        d={arc(cx, cy, rOuter, Math.PI, 0)}
        fill="none"
        stroke={P.solid}
        strokeWidth="14"
        opacity={0.1}
        strokeLinecap="round"
      />
      {/* Arco locacao preenchido */}
      <path
        d={arc(cx, cy, rOuter, Math.PI, Math.PI * 0.2)}
        fill="none"
        stroke={P.solid}
        strokeWidth="14"
        opacity={0.75}
        strokeLinecap="round"
      />
      {/* Fundo circular direito (Venda) - mesmo arco, opacidade menor */}
      <path
        d={arc(cx, cy, rInner, Math.PI, 0)}
        fill="none"
        stroke={P.solid}
        strokeWidth="10"
        opacity={0.08}
        strokeLinecap="round"
      />
      {/* Arco venda preenchido */}
      <path
        d={arc(cx, cy, rInner, Math.PI, Math.PI * 0.8)}
        fill="none"
        stroke={P.solid}
        strokeWidth="10"
        opacity={0.35}
        strokeLinecap="round"
      />

      {/* Labels */}
      <text
        x={cx - rOuter - 8}
        y={cy + 4}
        textAnchor="end"
        fill="rgba(255,255,255,0.6)"
        fontSize="6"
        fontFamily="sans-serif"
      >
        Locacao
      </text>
      <text
        x={cx - rOuter - 8}
        y={cy + 13}
        textAnchor="end"
        fill={P.lighter}
        fontSize="8"
        fontWeight="700"
        fontFamily="sans-serif"
      >
        12%
      </text>
      <text
        x={cx - rOuter - 8}
        y={cy + 21}
        textAnchor="end"
        fill="rgba(255,255,255,0.35)"
        fontSize="5"
        fontFamily="sans-serif"
      >
        recorrente
      </text>

      <text
        x={cx + rOuter + 8}
        y={cy + 4}
        textAnchor="start"
        fill="rgba(255,255,255,0.45)"
        fontSize="6"
        fontFamily="sans-serif"
      >
        Venda
      </text>
      <text
        x={cx + rOuter + 8}
        y={cy + 13}
        textAnchor="start"
        fill="rgba(255,255,255,0.6)"
        fontSize="8"
        fontWeight="700"
        fontFamily="sans-serif"
      >
        3%
      </text>
      <text
        x={cx + rOuter + 8}
        y={cy + 21}
        textAnchor="start"
        fill="rgba(255,255,255,0.35)"
        fontSize="5"
        fontFamily="sans-serif"
      >
        pontual
      </text>

      {/* Centro */}
      <text
        x={cx}
        y={cy - 4}
        textAnchor="middle"
        fill={P.lighter}
        fontSize="12"
        fontWeight="800"
        fontFamily="sans-serif"
      >
        4x
      </text>
      <text x={cx} y={cy + 7} textAnchor="middle" fill="rgba(255,255,255,0.5)" fontSize="6" fontFamily="sans-serif">
        margem
      </text>

      <text x={140} y={132} textAnchor="middle" fill={P.light} fontSize="6.5" fontWeight="600" fontFamily="sans-serif">
        Locacao: 4x a margem e receita recorrente
      </text>
    </svg>
  );
};
