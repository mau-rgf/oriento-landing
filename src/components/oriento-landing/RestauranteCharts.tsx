/* ============================================================
   Charts SVG para Restaurantes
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

/* 1. Waterfall — Anatomia de um prato de R$45 */
export const ChartRestAnatomia = () => {
  const items = [
    { label: 'Prato', val: 45, cum: 0, op: 0.9 },
    { label: 'Ingred.', val: -13, cum: 45, op: 0.7 },
    { label: 'M.Obra', val: -9, cum: 32, op: 0.6 },
    { label: 'Aluguel', val: -6, cum: 23, op: 0.5 },
    { label: 'Imposto', val: -5, cum: 17, op: 0.45 },
    { label: 'iFood', val: -4, cum: 12, op: 0.38 },
    { label: 'Desperd.', val: -3, cum: 8, op: 0.3 },
    { label: 'Sobra', val: 5, cum: 0, op: 0.95 },
  ];
  const ox = 8,
    oy = 12,
    w = 264,
    h = 92;
  const bw = w / items.length - 4;
  const scale = h / 45;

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
              {isFirst || isLast ? `R$${Math.abs(it.val)}` : `-R$${Math.abs(it.val)}`}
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
        fontSize="7"
        fontWeight="700"
        fontFamily="sans-serif"
      >
        89% consumido — sobram R$5 (11%)
      </text>
    </svg>
  );
};

/* 2. Funil — Impressoes App ate Pedido */
export const ChartRestFunil = () => {
  const stages = [
    { label: 'Impressoes App', pct: '100%' },
    { label: 'Clique Cardapio', pct: '12%' },
    { label: 'Carrinho', pct: '4.5%' },
    { label: 'Pedido', pct: '3.1%' },
  ];
  const cx = 140,
    sy = 6,
    stageH = 26,
    gap = 3;
  const widths = [260, 160, 100, 60];
  const opacities = [0.2, 0.35, 0.55, 0.85];

  return (
    <svg viewBox="0 0 280 140" className="w-full h-auto">
      <defs>
        {widths.map((_, i) => (
          <linearGradient key={i} id={`restFg${i}`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor={P.solid} stopOpacity={opacities[i] * 0.5} />
            <stop offset="50%" stopColor={P.solid} stopOpacity={opacities[i]} />
            <stop offset="100%" stopColor={P.solid} stopOpacity={opacities[i] * 0.5} />
          </linearGradient>
        ))}
      </defs>
      {stages.map((s, i) => {
        const topW = widths[i];
        const botW = i < widths.length - 1 ? widths[i + 1] : widths[i] * 0.65;
        const y = sy + i * (stageH + gap);
        const tl = cx - topW / 2,
          tr = cx + topW / 2;
        const bl = cx - botW / 2,
          br = cx + botW / 2;
        return (
          <g key={i}>
            <polygon
              points={`${tl},${y} ${tr},${y} ${br},${y + stageH} ${bl},${y + stageH}`}
              fill={`url(#restFg${i})`}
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
      <text x={140} y={132} textAnchor="middle" fill="rgba(255,255,255,0.35)" fontSize="6" fontFamily="sans-serif">
        97% saem antes de adicionar ao carrinho
      </text>
    </svg>
  );
};

/* 3. Heatmap — Pedidos por horario e dia da semana */
export const ChartRestHorario = () => {
  const dias = ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sab', 'Dom'];
  const horas = ['11h', '12h', '13h', '19h', '20h'];
  /* Intensidade 0-1 para cada celula [dia][hora] */
  const data = [
    [0.3, 0.5, 0.4, 0.4, 0.5] /* Seg */,
    [0.25, 0.45, 0.35, 0.35, 0.45] /* Ter */,
    [0.3, 0.5, 0.4, 0.45, 0.55] /* Qua */,
    [0.35, 0.55, 0.45, 0.55, 0.65] /* Qui */,
    [0.4, 0.6, 0.5, 0.75, 0.95] /* Sex — pico 20h */,
    [0.5, 0.7, 0.6, 0.7, 0.8] /* Sab */,
    [0.6, 0.95, 0.7, 0.55, 0.5] /* Dom — pico 12h */,
  ];
  const ox = 54,
    oy = 12,
    cellW = 38,
    cellH = 15,
    gap = 2;

  return (
    <svg viewBox="0 0 280 140" className="w-full h-auto">
      {/* Labels das horas (topo) */}
      {horas.map((h, j) => (
        <text
          key={j}
          x={ox + j * (cellW + gap) + cellW / 2}
          y={oy - 3}
          textAnchor="middle"
          fill="rgba(255,255,255,0.5)"
          fontSize="6"
          fontFamily="sans-serif"
        >
          {h}
        </text>
      ))}
      {/* Labels dos dias (esquerda) */}
      {dias.map((d, i) => (
        <text
          key={i}
          x={ox - 4}
          y={oy + i * (cellH + gap) + cellH / 2 + 1}
          textAnchor="end"
          fill="rgba(255,255,255,0.5)"
          fontSize="6"
          fontFamily="sans-serif"
          dominantBaseline="middle"
        >
          {d}
        </text>
      ))}
      {/* Celulas do heatmap */}
      {dias.map((_, i) =>
        horas.map((_, j) => {
          const x = ox + j * (cellW + gap);
          const y = oy + i * (cellH + gap);
          const intensity = data[i][j];
          return (
            <rect
              key={`${i}-${j}`}
              x={x}
              y={y}
              width={cellW}
              height={cellH}
              rx="2"
              fill={P.solid}
              opacity={intensity}
            />
          );
        }),
      )}
      {/* Marcador picos */}
      <text
        x={ox + 1 * (cellW + gap) + cellW / 2}
        y={oy + 6 * (cellH + gap) + cellH / 2 + 1}
        textAnchor="middle"
        dominantBaseline="middle"
        fill="rgba(255,255,255,0.9)"
        fontSize="5.5"
        fontWeight="700"
        fontFamily="sans-serif"
      >
        PICO
      </text>
      <text
        x={ox + 4 * (cellW + gap) + cellW / 2}
        y={oy + 4 * (cellH + gap) + cellH / 2 + 1}
        textAnchor="middle"
        dominantBaseline="middle"
        fill="rgba(255,255,255,0.9)"
        fontSize="5.5"
        fontWeight="700"
        fontFamily="sans-serif"
      >
        PICO
      </text>
    </svg>
  );
};

/* 4. Before/After — Sem Combo vs Com Combo */
export const ChartRestCombo = () => {
  const maxH = 80;
  const semVal = 32,
    comVal = 48;
  const scale = maxH / comVal;
  const semH = semVal * scale;
  const comH = comVal * scale;
  const ox = 55,
    barW = 60,
    gapX = 50;
  const baseY = 108;

  return (
    <svg viewBox="0 0 280 140" className="w-full h-auto">
      {/* Barra "Sem combo" */}
      <rect x={ox} y={baseY - semH} width={barW} height={semH} rx="3" fill={P.solid} opacity={0.35} />
      <text
        x={ox + barW / 2}
        y={baseY - semH - 5}
        textAnchor="middle"
        fill="rgba(255,255,255,0.85)"
        fontSize="10"
        fontWeight="700"
        fontFamily="sans-serif"
      >
        R$32
      </text>
      <text
        x={ox + barW / 2}
        y={baseY + 12}
        textAnchor="middle"
        fill="rgba(255,255,255,0.45)"
        fontSize="7"
        fontFamily="sans-serif"
      >
        Sem combo
      </text>
      {/* Barra "Com combo" */}
      <rect x={ox + barW + gapX} y={baseY - comH} width={barW} height={comH} rx="3" fill={P.solid} opacity={0.8} />
      <text
        x={ox + barW + gapX + barW / 2}
        y={baseY - comH - 5}
        textAnchor="middle"
        fill="rgba(255,255,255,0.95)"
        fontSize="10"
        fontWeight="700"
        fontFamily="sans-serif"
      >
        R$48
      </text>
      <text
        x={ox + barW + gapX + barW / 2}
        y={baseY + 12}
        textAnchor="middle"
        fill="rgba(255,255,255,0.45)"
        fontSize="7"
        fontFamily="sans-serif"
      >
        Com combo
      </text>
      {/* Seta e percentual */}
      <line
        x1={ox + barW + 6}
        y1={baseY - semH / 2}
        x2={ox + barW + gapX - 6}
        y2={baseY - comH / 2}
        stroke={P.light}
        strokeWidth="1"
        strokeDasharray="3,2"
      />
      <text
        x={ox + barW + gapX / 2}
        y={baseY - comH / 2 - 8}
        textAnchor="middle"
        fill={P.lighter}
        fontSize="10"
        fontWeight="800"
        fontFamily="sans-serif"
      >
        +50%
      </text>
      {/* Linha base */}
      <line
        x1={ox - 10}
        y1={baseY}
        x2={ox + 2 * barW + gapX + 10}
        y2={baseY}
        stroke="rgba(255,255,255,0.08)"
        strokeWidth="0.5"
      />
    </svg>
  );
};

/* 5. Curva de decaimento — Aproveitamento de pereciveis */
export const ChartRestDesperdicio = () => {
  const pts = [
    { dia: 0, val: 100 },
    { dia: 1, val: 92 },
    { dia: 2, val: 78 },
    { dia: 3, val: 60 },
    { dia: 5, val: 30 },
    { dia: 7, val: 8 },
  ];
  const ox = 30,
    oy = 18,
    w = 230,
    h = 86;
  const maxDia = 7,
    maxVal = 100;
  const toX = (d: number) => ox + (d / maxDia) * w;
  const toY = (v: number) => oy + h - (v / maxVal) * h;

  const linePath = pts.map((p, i) => `${i === 0 ? 'M' : 'L'}${toX(p.dia)},${toY(p.val)}`).join(' ');
  const areaPath = linePath + ` L${toX(pts[pts.length - 1].dia)},${oy + h} L${toX(0)},${oy + h} Z`;
  const limiteY = toY(70);

  return (
    <svg viewBox="0 0 280 140" className="w-full h-auto">
      {/* Area sob a curva */}
      <path d={areaPath} fill={P.solid} opacity={0.15} />
      {/* Curva principal */}
      <path d={linePath} fill="none" stroke={P.solid} strokeWidth="2" opacity={0.8} />
      {/* Linha tracejada "limite seguro" em 70% */}
      <line
        x1={ox}
        y1={limiteY}
        x2={ox + w}
        y2={limiteY}
        stroke={P.light}
        strokeWidth="0.8"
        strokeDasharray="4,3"
        opacity={0.5}
      />
      <text
        x={ox + w + 2}
        y={limiteY + 1}
        fill="rgba(255,255,255,0.4)"
        fontSize="5"
        fontFamily="sans-serif"
        dominantBaseline="middle"
      >
        70%
      </text>
      {/* Pontos e labels */}
      {pts.map((p, i) => (
        <g key={i}>
          <circle cx={toX(p.dia)} cy={toY(p.val)} r="2.5" fill={P.solid} opacity={0.9} />
          <text
            x={toX(p.dia)}
            y={toY(p.val) - 6}
            textAnchor="middle"
            fill="rgba(255,255,255,0.7)"
            fontSize="6"
            fontWeight="600"
            fontFamily="sans-serif"
          >
            {p.val}%
          </text>
          <text
            x={toX(p.dia)}
            y={oy + h + 10}
            textAnchor="middle"
            fill="rgba(255,255,255,0.4)"
            fontSize="5.5"
            fontFamily="sans-serif"
          >
            D{p.dia}
          </text>
        </g>
      ))}
      {/* Eixos */}
      <line x1={ox} y1={oy} x2={ox} y2={oy + h} stroke="rgba(255,255,255,0.08)" strokeWidth="0.5" />
      <line x1={ox} y1={oy + h} x2={ox + w} y2={oy + h} stroke="rgba(255,255,255,0.08)" strokeWidth="0.5" />
      <text
        x={140}
        y={oy + h + 22}
        textAnchor="middle"
        fill="rgba(255,255,255,0.35)"
        fontSize="6"
        fontFamily="sans-serif"
      >
        Limite seguro: 70% de aproveitamento
      </text>
    </svg>
  );
};

/* 6. Dual Gauge — iFood vs Delivery Proprio */
export const ChartRestCanal = () => {
  const arcAngle = 240;
  const startAngle = (180 + (360 - arcAngle) / 2) * (Math.PI / 180);
  const endAngle = (180 - (360 - arcAngle) / 2 + 360) * (Math.PI / 180);

  const describeArc = (cx: number, cy: number, r: number, start: number, end: number) => {
    const x1 = cx + r * Math.cos(start);
    const y1 = cy + r * Math.sin(start);
    const x2 = cx + r * Math.cos(end);
    const y2 = cy + r * Math.sin(end);
    const large = end - start > Math.PI ? 1 : 0;
    return `M ${x1} ${y1} A ${r} ${r} 0 ${large} 1 ${x2} ${y2}`;
  };

  /* iFood: 8% margem */
  const ifoodPct = 0.08;
  const ifoodEnd = startAngle + (endAngle - startAngle) * ifoodPct;
  /* Delivery: 28% margem */
  const delPct = 0.28;
  const delEnd = startAngle + (endAngle - startAngle) * delPct;

  const lcx = 75,
    rcx = 205,
    cy = 64,
    r = 42;

  return (
    <svg viewBox="0 0 280 140" className="w-full h-auto">
      {/* Gauge esquerdo — iFood */}
      <path
        d={describeArc(lcx, cy, r, startAngle, endAngle)}
        fill="none"
        stroke={P.solid}
        strokeWidth="8"
        opacity={0.15}
        strokeLinecap="round"
      />
      <path
        d={describeArc(lcx, cy, r, startAngle, ifoodEnd)}
        fill="none"
        stroke={P.solid}
        strokeWidth="8"
        opacity={0.5}
        strokeLinecap="round"
      />
      <text
        x={lcx}
        y={cy - 2}
        textAnchor="middle"
        fill="rgba(255,255,255,0.9)"
        fontSize="14"
        fontWeight="800"
        fontFamily="sans-serif"
      >
        8%
      </text>
      <text x={lcx} y={cy + 10} textAnchor="middle" fill="rgba(255,255,255,0.4)" fontSize="6" fontFamily="sans-serif">
        margem
      </text>
      <text
        x={lcx}
        y={cy + r + 14}
        textAnchor="middle"
        fill="rgba(255,255,255,0.5)"
        fontSize="7"
        fontWeight="600"
        fontFamily="sans-serif"
      >
        iFood
      </text>

      {/* Gauge direito — Delivery Proprio */}
      <path
        d={describeArc(rcx, cy, r, startAngle, endAngle)}
        fill="none"
        stroke={P.solid}
        strokeWidth="8"
        opacity={0.15}
        strokeLinecap="round"
      />
      <path
        d={describeArc(rcx, cy, r, startAngle, delEnd)}
        fill="none"
        stroke={P.solid}
        strokeWidth="8"
        opacity={0.85}
        strokeLinecap="round"
      />
      <text
        x={rcx}
        y={cy - 2}
        textAnchor="middle"
        fill="rgba(255,255,255,0.95)"
        fontSize="14"
        fontWeight="800"
        fontFamily="sans-serif"
      >
        28%
      </text>
      <text x={rcx} y={cy + 10} textAnchor="middle" fill="rgba(255,255,255,0.4)" fontSize="6" fontFamily="sans-serif">
        margem
      </text>
      <text
        x={rcx}
        y={cy + r + 14}
        textAnchor="middle"
        fill="rgba(255,255,255,0.5)"
        fontSize="7"
        fontWeight="600"
        fontFamily="sans-serif"
      >
        Delivery Proprio
      </text>

      {/* Centro — comparativo */}
      <text
        x={140}
        y={cy - 2}
        textAnchor="middle"
        fill={P.lighter}
        fontSize="9"
        fontWeight="800"
        fontFamily="sans-serif"
      >
        3.5x
      </text>
      <text
        x={140}
        y={cy + 10}
        textAnchor="middle"
        fill="rgba(255,255,255,0.35)"
        fontSize="5.5"
        fontFamily="sans-serif"
      >
        melhor
      </text>
    </svg>
  );
};

/* 7. Barras verticais — Ocupacao por dia da semana */
export const ChartRestOcupacao = () => {
  const dias = [
    { label: 'Seg', val: 45 },
    { label: 'Ter', val: 52 },
    { label: 'Qua', val: 58 },
    { label: 'Qui', val: 65 },
    { label: 'Sex', val: 88 },
    { label: 'Sab', val: 92 },
    { label: 'Dom', val: 78 },
  ];
  const ox = 20,
    oy = 10,
    w = 240,
    h = 95;
  const barW = w / dias.length - 6;
  const maxVal = 100;
  const baseY = oy + h;

  return (
    <svg viewBox="0 0 280 140" className="w-full h-auto">
      <line x1={ox} y1={baseY} x2={ox + w} y2={baseY} stroke="rgba(255,255,255,0.08)" strokeWidth="0.5" />
      {dias.map((d, i) => {
        const x = ox + i * (barW + 6) + 3;
        const barH = (d.val / maxVal) * h;
        const opacity = 0.2 + (d.val / maxVal) * 0.7;
        return (
          <g key={i}>
            <rect x={x} y={baseY - barH} width={barW} height={barH} rx="2" fill={P.solid} opacity={opacity} />
            <text
              x={x + barW / 2}
              y={baseY - barH - 4}
              textAnchor="middle"
              fill="rgba(255,255,255,0.8)"
              fontSize="6.5"
              fontWeight="600"
              fontFamily="sans-serif"
            >
              {d.val}%
            </text>
            <text
              x={x + barW / 2}
              y={baseY + 11}
              textAnchor="middle"
              fill="rgba(255,255,255,0.4)"
              fontSize="6"
              fontFamily="sans-serif"
            >
              {d.label}
            </text>
          </g>
        );
      })}
      <text
        x={140}
        y={baseY + 24}
        textAnchor="middle"
        fill="rgba(255,255,255,0.35)"
        fontSize="6"
        fontFamily="sans-serif"
      >
        Taxa de ocupacao das mesas
      </text>
    </svg>
  );
};

/* 8. Barras horizontais empilhadas — CMV por categoria */
export const ChartRestCMV = () => {
  const cats = [
    { label: 'Carnes', pct: 42, op: 0.85 },
    { label: 'Hortifruti', pct: 18, op: 0.6 },
    { label: 'Bebidas', pct: 15, op: 0.45 },
    { label: 'Outros', pct: 25, op: 0.3 },
  ];
  const ox = 14,
    oy = 12,
    barH = 22,
    w = 252;
  let cumX = 0;

  return (
    <svg viewBox="0 0 280 140" className="w-full h-auto">
      <text
        x={140}
        y={8}
        textAnchor="middle"
        fill="rgba(255,255,255,0.6)"
        fontSize="7"
        fontWeight="600"
        fontFamily="sans-serif"
      >
        Composicao do CMV
      </text>
      {/* Barra empilhada */}
      {cats.map((c, i) => {
        const segW = (c.pct / 100) * w;
        const x = ox + cumX;
        cumX += segW;
        return (
          <g key={i}>
            <rect x={x} y={oy} width={segW} height={barH} rx={i === 0 ? 3 : 0} fill={P.solid} opacity={c.op} />
            {segW > 30 && (
              <text
                x={x + segW / 2}
                y={oy + barH / 2 + 1}
                textAnchor="middle"
                dominantBaseline="middle"
                fill="rgba(255,255,255,0.9)"
                fontSize="7"
                fontWeight="700"
                fontFamily="sans-serif"
              >
                {c.pct}%
              </text>
            )}
          </g>
        );
      })}
      {/* Legenda abaixo */}
      {cats.map((c, i) => {
        const lx = 14 + i * 65;
        const ly = oy + barH + 12;
        return (
          <g key={i}>
            <rect x={lx} y={ly - 4} width={8} height={8} rx="1.5" fill={P.solid} opacity={c.op} />
            <text
              x={lx + 11}
              y={ly + 2}
              fill="rgba(255,255,255,0.55)"
              fontSize="6"
              fontFamily="sans-serif"
              dominantBaseline="middle"
            >
              {c.label}
            </text>
          </g>
        );
      })}
      {/* Barras individuais detalhadas */}
      {cats.map((c, i) => {
        const by = oy + barH + 28 + i * 18;
        const bw = (c.pct / 42) * 180;
        return (
          <g key={i}>
            <text x={ox} y={by + 5} fill="rgba(255,255,255,0.45)" fontSize="5.5" fontFamily="sans-serif">
              {c.label}
            </text>
            <rect x={ox + 45} y={by - 2} width={bw} height={10} rx="2" fill={P.solid} opacity={c.op} />
            <text
              x={ox + 48 + bw}
              y={by + 5}
              fill="rgba(255,255,255,0.6)"
              fontSize="5.5"
              fontWeight="600"
              fontFamily="sans-serif"
            >
              {c.pct}%
            </text>
          </g>
        );
      })}
    </svg>
  );
};

/* 9. Curva de retencao — Cohort ascendente */
export const ChartRestRetencao = () => {
  const pts = [
    { dia: 0, val: 0 },
    { dia: 7, val: 12 },
    { dia: 15, val: 22 },
    { dia: 30, val: 35 },
    { dia: 60, val: 42 },
    { dia: 90, val: 48 },
  ];
  const ox = 30,
    oy = 14,
    w = 230,
    h = 88;
  const maxDia = 90,
    maxVal = 55;
  const toX = (d: number) => ox + (d / maxDia) * w;
  const toY = (v: number) => oy + h - (v / maxVal) * h;

  const linePath = pts.map((p, i) => `${i === 0 ? 'M' : 'L'}${toX(p.dia)},${toY(p.val)}`).join(' ');
  const areaPath = linePath + ` L${toX(pts[pts.length - 1].dia)},${oy + h} L${toX(0)},${oy + h} Z`;
  const metaY = toY(50);

  return (
    <svg viewBox="0 0 280 140" className="w-full h-auto">
      {/* Area */}
      <path d={areaPath} fill={P.solid} opacity={0.12} />
      {/* Curva */}
      <path d={linePath} fill="none" stroke={P.solid} strokeWidth="2" opacity={0.8} />
      {/* Meta 50% */}
      <line
        x1={ox}
        y1={metaY}
        x2={ox + w}
        y2={metaY}
        stroke={P.light}
        strokeWidth="0.8"
        strokeDasharray="4,3"
        opacity={0.4}
      />
      <text
        x={ox + w + 2}
        y={metaY + 1}
        fill="rgba(255,255,255,0.35)"
        fontSize="5"
        fontFamily="sans-serif"
        dominantBaseline="middle"
      >
        Meta 50%
      </text>
      {/* Pontos */}
      {pts.map((p, i) => (
        <g key={i}>
          <circle cx={toX(p.dia)} cy={toY(p.val)} r="2.5" fill={P.solid} opacity={0.9} />
          <text
            x={toX(p.dia)}
            y={toY(p.val) - 6}
            textAnchor="middle"
            fill="rgba(255,255,255,0.7)"
            fontSize="6"
            fontWeight="600"
            fontFamily="sans-serif"
          >
            {p.val}%
          </text>
        </g>
      ))}
      {/* Eixos */}
      <line x1={ox} y1={oy} x2={ox} y2={oy + h} stroke="rgba(255,255,255,0.08)" strokeWidth="0.5" />
      <line x1={ox} y1={oy + h} x2={ox + w} y2={oy + h} stroke="rgba(255,255,255,0.08)" strokeWidth="0.5" />
      {/* Labels eixo X */}
      {pts
        .filter((p) => p.dia > 0)
        .map((p, i) => (
          <text
            key={i}
            x={toX(p.dia)}
            y={oy + h + 10}
            textAnchor="middle"
            fill="rgba(255,255,255,0.35)"
            fontSize="5"
            fontFamily="sans-serif"
          >
            {p.dia}d
          </text>
        ))}
      <text
        x={140}
        y={oy + h + 22}
        textAnchor="middle"
        fill="rgba(255,255,255,0.35)"
        fontSize="6"
        fontFamily="sans-serif"
      >
        Retencao de clientes (retorno em 90 dias)
      </text>
    </svg>
  );
};

/* 10. Linha dupla — Nota vs Pedidos/dia (correlacao) */
export const ChartRestAvaliacao = () => {
  const meses = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun'];
  const notas = [3.5, 3.8, 4.0, 4.2, 4.5, 4.7];
  const pedidos = [40, 48, 55, 62, 72, 85];

  const ox = 30,
    oy = 16,
    w = 220,
    h = 82;
  const toX = (i: number) => ox + (i / (meses.length - 1)) * w;
  /* Nota: escala 3.0-5.0 */
  const toYNota = (v: number) => oy + h - ((v - 3.0) / 2.0) * h;
  /* Pedidos: escala 30-90 */
  const toYPed = (v: number) => oy + h - ((v - 30) / 60) * h;

  const notaPath = notas.map((n, i) => `${i === 0 ? 'M' : 'L'}${toX(i)},${toYNota(n)}`).join(' ');
  const pedPath = pedidos.map((p, i) => `${i === 0 ? 'M' : 'L'}${toX(i)},${toYPed(p)}`).join(' ');

  return (
    <svg viewBox="0 0 280 140" className="w-full h-auto">
      {/* Grid horizontal sutil */}
      {[0, 0.25, 0.5, 0.75, 1].map((f, i) => (
        <line
          key={i}
          x1={ox}
          y1={oy + h * (1 - f)}
          x2={ox + w}
          y2={oy + h * (1 - f)}
          stroke="rgba(255,255,255,0.05)"
          strokeWidth="0.5"
        />
      ))}
      {/* Linha Nota — solida */}
      <path d={notaPath} fill="none" stroke={P.solid} strokeWidth="2" opacity={0.85} />
      {/* Linha Pedidos — tracejada */}
      <path d={pedPath} fill="none" stroke={P.solid} strokeWidth="1.5" opacity={0.45} strokeDasharray="4,3" />
      {/* Pontos Nota */}
      {notas.map((n, i) => (
        <g key={i}>
          <circle cx={toX(i)} cy={toYNota(n)} r="2" fill={P.solid} opacity={0.9} />
          {(i === 0 || i === notas.length - 1) && (
            <text
              x={toX(i)}
              y={toYNota(n) - 6}
              textAnchor="middle"
              fill="rgba(255,255,255,0.8)"
              fontSize="6"
              fontWeight="600"
              fontFamily="sans-serif"
            >
              {n.toFixed(1)}
            </text>
          )}
        </g>
      ))}
      {/* Pontos Pedidos */}
      {pedidos.map((p, i) => (
        <g key={i}>
          <circle cx={toX(i)} cy={toYPed(p)} r="2" fill={P.solid} opacity={0.5} />
          {(i === 0 || i === pedidos.length - 1) && (
            <text
              x={toX(i)}
              y={toYPed(p) + 10}
              textAnchor="middle"
              fill="rgba(255,255,255,0.5)"
              fontSize="6"
              fontWeight="600"
              fontFamily="sans-serif"
            >
              {p}/dia
            </text>
          )}
        </g>
      ))}
      {/* Labels eixo X */}
      {meses.map((m, i) => (
        <text
          key={i}
          x={toX(i)}
          y={oy + h + 10}
          textAnchor="middle"
          fill="rgba(255,255,255,0.35)"
          fontSize="5.5"
          fontFamily="sans-serif"
        >
          {m}
        </text>
      ))}
      {/* Legenda */}
      <line x1={160} y1={oy + h + 20} x2={172} y2={oy + h + 20} stroke={P.solid} strokeWidth="1.5" opacity={0.85} />
      <text x={175} y={oy + h + 22} fill="rgba(255,255,255,0.5)" fontSize="5" fontFamily="sans-serif">
        Nota
      </text>
      <line
        x1={198}
        y1={oy + h + 20}
        x2={210}
        y2={oy + h + 20}
        stroke={P.solid}
        strokeWidth="1.5"
        opacity={0.45}
        strokeDasharray="3,2"
      />
      <text x={213} y={oy + h + 22} fill="rgba(255,255,255,0.5)" fontSize="5" fontFamily="sans-serif">
        Pedidos
      </text>
      {/* Eixos */}
      <line x1={ox} y1={oy} x2={ox} y2={oy + h} stroke="rgba(255,255,255,0.08)" strokeWidth="0.5" />
      <line x1={ox} y1={oy + h} x2={ox + w} y2={oy + h} stroke="rgba(255,255,255,0.08)" strokeWidth="0.5" />
    </svg>
  );
};

/* 11. Barras horizontais Pareto — Top 5 pratos */
export const ChartRestMix = () => {
  const pratos = [
    { label: 'Hamburguer', pct: 28, op: 0.85 },
    { label: 'Pizza', pct: 22, op: 0.7 },
    { label: 'Acai', pct: 15, op: 0.55 },
    { label: 'Marmita', pct: 12, op: 0.4 },
    { label: 'Sobremesa', pct: 8, op: 0.3 },
  ];
  const ox = 62,
    oy = 8,
    barH = 17,
    gap = 6,
    maxW = 180;

  return (
    <svg viewBox="0 0 280 140" className="w-full h-auto">
      {pratos.map((p, i) => {
        const y = oy + i * (barH + gap);
        const bw = (p.pct / 28) * maxW;
        return (
          <g key={i}>
            <text
              x={ox - 4}
              y={y + barH / 2 + 1}
              textAnchor="end"
              dominantBaseline="middle"
              fill="rgba(255,255,255,0.5)"
              fontSize="6.5"
              fontFamily="sans-serif"
            >
              {p.label}
            </text>
            <rect x={ox} y={y} width={bw} height={barH} rx="2" fill={P.solid} opacity={p.op} />
            <text
              x={ox + bw + 5}
              y={y + barH / 2 + 1}
              dominantBaseline="middle"
              fill="rgba(255,255,255,0.7)"
              fontSize="7"
              fontWeight="700"
              fontFamily="sans-serif"
            >
              {p.pct}%
            </text>
          </g>
        );
      })}
      {/* Linha subtotal */}
      <text
        x={140}
        y={oy + 5 * (barH + gap) + 8}
        textAnchor="middle"
        fill="rgba(255,255,255,0.35)"
        fontSize="6"
        fontFamily="sans-serif"
      >
        Top 5 = 85% do faturamento
      </text>
    </svg>
  );
};

/* 12. Area/Linha — Sazonalidade 12 meses */
export const ChartRestSazonalidade = () => {
  const meses = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'];
  const valores = [140, 95, 110, 115, 120, 105, 108, 115, 125, 135, 155, 180];

  const ox = 14,
    oy = 16,
    w = 252,
    h = 84;
  const minV = 80,
    maxV = 190;
  const toX = (i: number) => ox + (i / (meses.length - 1)) * w;
  const toY = (v: number) => oy + h - ((v - minV) / (maxV - minV)) * h;

  const linePath = valores.map((v, i) => `${i === 0 ? 'M' : 'L'}${toX(i)},${toY(v)}`).join(' ');
  const areaPath = linePath + ` L${toX(11)},${oy + h} L${toX(0)},${oy + h} Z`;

  const peakIdx = 11; /* Dez = 180k */
  const valleyIdx = 1; /* Fev = 95k */

  return (
    <svg viewBox="0 0 280 140" className="w-full h-auto">
      {/* Area */}
      <path d={areaPath} fill={P.solid} opacity={0.12} />
      {/* Linha */}
      <path d={linePath} fill="none" stroke={P.solid} strokeWidth="1.5" opacity={0.7} />
      {/* Pontos todos */}
      {valores.map((v, i) => (
        <circle key={i} cx={toX(i)} cy={toY(v)} r="1.5" fill={P.solid} opacity={0.6} />
      ))}
      {/* Marcador pico */}
      <circle cx={toX(peakIdx)} cy={toY(valores[peakIdx])} r="3.5" fill={P.solid} opacity={0.9} />
      <text
        x={toX(peakIdx)}
        y={toY(valores[peakIdx]) - 7}
        textAnchor="middle"
        fill="rgba(255,255,255,0.9)"
        fontSize="6.5"
        fontWeight="700"
        fontFamily="sans-serif"
      >
        R$180k
      </text>
      {/* Marcador vale */}
      <circle cx={toX(valleyIdx)} cy={toY(valores[valleyIdx])} r="3.5" fill={P.solid} opacity={0.5} />
      <text
        x={toX(valleyIdx) + 14}
        y={toY(valores[valleyIdx]) + 2}
        textAnchor="start"
        fill="rgba(255,255,255,0.6)"
        fontSize="6"
        fontWeight="600"
        fontFamily="sans-serif"
      >
        R$95k
      </text>
      {/* Labels meses (alternados para nao sobrepor) */}
      {meses.map(
        (m, i) =>
          i % 2 === 0 && (
            <text
              key={i}
              x={toX(i)}
              y={oy + h + 10}
              textAnchor="middle"
              fill="rgba(255,255,255,0.3)"
              fontSize="5"
              fontFamily="sans-serif"
            >
              {m}
            </text>
          ),
      )}
      {/* Eixo base */}
      <line x1={ox} y1={oy + h} x2={ox + w} y2={oy + h} stroke="rgba(255,255,255,0.08)" strokeWidth="0.5" />
      <text
        x={140}
        y={oy + h + 22}
        textAnchor="middle"
        fill="rgba(255,255,255,0.35)"
        fontSize="6"
        fontFamily="sans-serif"
      >
        Sazonalidade: pico Dez, queda Fev
      </text>
    </svg>
  );
};

/* 13. Duas curvas de distribuicao — Custos fixos vs variaveis */
export const ChartRestFixoVar = () => {
  const ox = 14,
    oy = 16,
    w = 252,
    h = 82;

  /* Gerar pontos de curva normal */
  const gaussian = (x: number, mean: number, sigma: number, amp: number) =>
    amp * Math.exp(-0.5 * ((x - mean) / sigma) ** 2);

  const steps = 50;
  const xMin = 0,
    xMax = 55; /* Valores em R$k */
  const toX = (v: number) => ox + ((v - xMin) / (xMax - xMin)) * w;
  const toY = (v: number) => oy + h - v * h;

  /* Custos fixos: pico estreito em R$28k */
  const fixoPoints: string[] = [];
  const fixoArea: string[] = [];
  for (let i = 0; i <= steps; i++) {
    const xv = xMin + (i / steps) * (xMax - xMin);
    const yv = gaussian(xv, 28, 4, 0.85);
    const sx = toX(xv),
      sy = toY(yv);
    fixoPoints.push(`${i === 0 ? 'M' : 'L'}${sx},${sy}`);
    fixoArea.push(`${i === 0 ? 'M' : 'L'}${sx},${sy}`);
  }
  fixoArea.push(`L${toX(xMax)},${oy + h} L${toX(xMin)},${oy + h} Z`);

  /* Custos variaveis: pico largo em R$15k com cauda longa */
  const varPoints: string[] = [];
  const varArea: string[] = [];
  for (let i = 0; i <= steps; i++) {
    const xv = xMin + (i / steps) * (xMax - xMin);
    const yv = gaussian(xv, 15, 8, 0.55);
    const sx = toX(xv),
      sy = toY(yv);
    varPoints.push(`${i === 0 ? 'M' : 'L'}${sx},${sy}`);
    varArea.push(`${i === 0 ? 'M' : 'L'}${sx},${sy}`);
  }
  varArea.push(`L${toX(xMax)},${oy + h} L${toX(xMin)},${oy + h} Z`);

  return (
    <svg viewBox="0 0 280 140" className="w-full h-auto">
      {/* Area custos variaveis (mais transparente) */}
      <path d={varArea.join(' ')} fill={P.solid} opacity={0.1} />
      <path
        d={varPoints.join(' ')}
        fill="none"
        stroke={P.solid}
        strokeWidth="1.5"
        opacity={0.45}
        strokeDasharray="4,3"
      />

      {/* Area custos fixos (mais opaco) */}
      <path d={fixoArea.join(' ')} fill={P.solid} opacity={0.18} />
      <path d={fixoPoints.join(' ')} fill="none" stroke={P.solid} strokeWidth="2" opacity={0.8} />

      {/* Labels nos picos */}
      <text
        x={toX(28)}
        y={toY(0.85) - 6}
        textAnchor="middle"
        fill="rgba(255,255,255,0.8)"
        fontSize="6.5"
        fontWeight="700"
        fontFamily="sans-serif"
      >
        Fixos R$28k
      </text>
      <text
        x={toX(15)}
        y={toY(0.55) - 6}
        textAnchor="middle"
        fill="rgba(255,255,255,0.5)"
        fontSize="6.5"
        fontWeight="600"
        fontFamily="sans-serif"
      >
        Variaveis R$15k
      </text>

      {/* Eixo base */}
      <line x1={ox} y1={oy + h} x2={ox + w} y2={oy + h} stroke="rgba(255,255,255,0.08)" strokeWidth="0.5" />

      {/* Labels eixo X */}
      {[0, 10, 20, 30, 40, 50].map((v, i) => (
        <text
          key={i}
          x={toX(v)}
          y={oy + h + 10}
          textAnchor="middle"
          fill="rgba(255,255,255,0.25)"
          fontSize="5"
          fontFamily="sans-serif"
        >
          {v}k
        </text>
      ))}

      {/* Legenda */}
      <line x1={70} y1={oy + h + 20} x2={82} y2={oy + h + 20} stroke={P.solid} strokeWidth="1.5" opacity={0.8} />
      <text x={85} y={oy + h + 22} fill="rgba(255,255,255,0.45)" fontSize="5.5" fontFamily="sans-serif">
        Fixos (risco alto)
      </text>
      <line
        x1={155}
        y1={oy + h + 20}
        x2={167}
        y2={oy + h + 20}
        stroke={P.solid}
        strokeWidth="1.5"
        opacity={0.45}
        strokeDasharray="3,2"
      />
      <text x={170} y={oy + h + 22} fill="rgba(255,255,255,0.45)" fontSize="5.5" fontFamily="sans-serif">
        Variaveis (flexivel)
      </text>
    </svg>
  );
};

/* 14. Barras agrupadas — Margem e Volume por canal */
export const ChartRestMargemCanal = () => {
  const canais = [
    { label: 'Salao', margem: 22, volume: 45 },
    { label: 'Del. Proprio', margem: 28, volume: 20 },
    { label: 'iFood', margem: 8, volume: 35 },
  ];
  const ox = 24,
    oy = 14,
    w = 232,
    h = 80;
  const groupW = w / canais.length;
  const barW = 24;
  const maxVal = 50;
  const baseY = oy + h;

  return (
    <svg viewBox="0 0 280 140" className="w-full h-auto">
      {/* Grid horizontal */}
      {[0, 25, 50].map((v, i) => (
        <g key={i}>
          <line
            x1={ox}
            y1={baseY - (v / maxVal) * h}
            x2={ox + w}
            y2={baseY - (v / maxVal) * h}
            stroke="rgba(255,255,255,0.05)"
            strokeWidth="0.5"
          />
        </g>
      ))}
      {canais.map((c, i) => {
        const gx = ox + i * groupW + groupW / 2;
        const mH = (c.margem / maxVal) * h;
        const vH = (c.volume / maxVal) * h;
        const isHighlight = i === 1; /* Delivery proprio */
        return (
          <g key={i}>
            {/* Barra margem */}
            <rect
              x={gx - barW - 2}
              y={baseY - mH}
              width={barW}
              height={mH}
              rx="2"
              fill={P.solid}
              opacity={isHighlight ? 0.85 : 0.5}
            />
            <text
              x={gx - barW / 2 - 2}
              y={baseY - mH - 4}
              textAnchor="middle"
              fill={isHighlight ? 'rgba(255,255,255,0.9)' : 'rgba(255,255,255,0.65)'}
              fontSize="6"
              fontWeight="700"
              fontFamily="sans-serif"
            >
              {c.margem}%
            </text>
            {/* Barra volume */}
            <rect
              x={gx + 2}
              y={baseY - vH}
              width={barW}
              height={vH}
              rx="2"
              fill={P.solid}
              opacity={isHighlight ? 0.4 : 0.25}
            />
            <text
              x={gx + barW / 2 + 2}
              y={baseY - vH - 4}
              textAnchor="middle"
              fill="rgba(255,255,255,0.5)"
              fontSize="6"
              fontWeight="600"
              fontFamily="sans-serif"
            >
              {c.volume}%
            </text>
            {/* Label canal */}
            <text
              x={gx}
              y={baseY + 11}
              textAnchor="middle"
              fill={isHighlight ? 'rgba(255,255,255,0.8)' : 'rgba(255,255,255,0.4)'}
              fontSize="6"
              fontWeight={isHighlight ? '700' : '400'}
              fontFamily="sans-serif"
            >
              {c.label}
            </text>
          </g>
        );
      })}
      {/* Legenda */}
      <rect x={80} y={baseY + 20} width={8} height={6} rx="1" fill={P.solid} opacity={0.7} />
      <text x={91} y={baseY + 25} fill="rgba(255,255,255,0.45)" fontSize="5.5" fontFamily="sans-serif">
        Margem
      </text>
      <rect x={125} y={baseY + 20} width={8} height={6} rx="1" fill={P.solid} opacity={0.3} />
      <text x={136} y={baseY + 25} fill="rgba(255,255,255,0.45)" fontSize="5.5" fontFamily="sans-serif">
        Volume
      </text>
      <text x={190} y={baseY + 25} fill={P.lighter} fontSize="5.5" fontWeight="700" fontFamily="sans-serif">
        Del. Proprio = melhor margem
      </text>
    </svg>
  );
};
