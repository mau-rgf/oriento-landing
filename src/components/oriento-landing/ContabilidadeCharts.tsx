/* ============================================================
   Charts SVG para Contabilidade (escritorios contabeis)
   14 graficos — viewBox "0 0 280 140"
   Paleta: roxo (#8B5CF6) monocromatico + branco/opacidade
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

/* ------------------------------------------------------------ */
/* 1. Waterfall — Anatomia do Honorario Contabil                */
/* ------------------------------------------------------------ */
export const ChartContAnatomia = () => {
  const items = [
    { label: 'Honor.', val: 1200, cum: 0, op: 0.9, display: 'R$1.200' },
    { label: 'Pessoal', val: -350, cum: 1200, op: 0.7, display: '-R$350' },
    { label: 'Sistemas', val: -180, cum: 850, op: 0.6, display: '-R$180' },
    { label: 'Impostos', val: -120, cum: 670, op: 0.5, display: '-R$120' },
    { label: 'Aluguel', val: -100, cum: 550, op: 0.45, display: '-R$100' },
    { label: 'Certif.', val: -80, cum: 450, op: 0.38, display: '-R$80' },
    { label: 'Market.', val: -50, cum: 370, op: 0.3, display: '-R$50' },
    { label: 'Sobra', val: 320, cum: 0, op: 0.95, display: 'R$320' },
  ];
  const ox = 6,
    oy = 10,
    w = 268,
    h = 95;
  const bw = w / items.length - 4;
  const scale = h / 1200;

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
              fontSize="5.5"
              fontWeight="600"
              fontFamily="sans-serif"
            >
              {it.display}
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
        Margem 27% — R$320/cliente
      </text>
    </svg>
  );
};

/* ------------------------------------------------------------ */
/* 2. Funil 4 etapas — Captacao de Clientes Contabeis           */
/* ------------------------------------------------------------ */
export const ChartContFunil = () => {
  const stages = [
    { label: 'Indicacao/Lead', pct: '100%' },
    { label: 'Reuniao', pct: '48%' },
    { label: 'Proposta', pct: '25%' },
    { label: 'Cliente', pct: '15%' },
  ];
  const widths = [240, 175, 120, 68];
  const oy = 12,
    gap = 27,
    barH = 20;

  return (
    <svg viewBox="0 0 280 140" className="w-full h-auto">
      {stages.map((s, i) => {
        const x = (280 - widths[i]) / 2;
        const y = oy + i * gap;
        const op = 0.9 - i * 0.18;
        return (
          <g key={i}>
            <rect x={x} y={y} width={widths[i]} height={barH} rx="4" fill={P.solid} opacity={op} />
            <text
              x={140}
              y={y + barH / 2 + 1}
              textAnchor="middle"
              dominantBaseline="middle"
              fill="rgba(255,255,255,0.9)"
              fontSize="7"
              fontWeight="600"
              fontFamily="sans-serif"
            >
              {s.label}
            </text>
            <text
              x={x + widths[i] + 6}
              y={y + barH / 2 + 1}
              dominantBaseline="middle"
              fill="rgba(255,255,255,0.5)"
              fontSize="7"
              fontWeight="700"
              fontFamily="sans-serif"
            >
              {s.pct}
            </text>
          </g>
        );
      })}
      <text x={140} y={132} textAnchor="middle" fill={P.light} fontSize="7" fontWeight="700" fontFamily="sans-serif">
        15 clientes a cada 100 indicacoes
      </text>
    </svg>
  );
};

/* ------------------------------------------------------------ */
/* 3. Barras verticais — Motivos de Churn                       */
/* ------------------------------------------------------------ */
export const ChartContChurn = () => {
  const items = [
    { label: 'Preco', pct: 35, op: 0.9 },
    { label: 'Atendim.', pct: 28, op: 0.75 },
    { label: 'Regime', pct: 18, op: 0.55 },
    { label: 'Fechou', pct: 12, op: 0.4 },
    { label: 'Outros', pct: 7, op: 0.25 },
  ];
  const ox = 20,
    oy = 10,
    w = 240,
    h = 90;
  const bw = w / items.length - 10;
  const scale = h / 40;

  return (
    <svg viewBox="0 0 280 140" className="w-full h-auto">
      <line x1={ox} y1={oy + h} x2={ox + w + 20} y2={oy + h} stroke="rgba(255,255,255,0.08)" strokeWidth="0.5" />
      {items.map((it, i) => {
        const x = ox + i * (bw + 10) + 5;
        const barH = it.pct * scale;
        const barY = oy + h - barH;
        return (
          <g key={i}>
            <rect x={x} y={barY} width={bw} height={barH} rx="3" fill={P.solid} opacity={it.op} />
            <text
              x={x + bw / 2}
              y={barY - 4}
              textAnchor="middle"
              fill="rgba(255,255,255,0.8)"
              fontSize="7"
              fontWeight="700"
              fontFamily="sans-serif"
            >
              {it.pct}%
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
        y={oy + h + 24}
        textAnchor="middle"
        fill={P.light}
        fontSize="7"
        fontWeight="700"
        fontFamily="sans-serif"
      >
        63% churn evitavel (preco + atendimento)
      </text>
    </svg>
  );
};

/* ------------------------------------------------------------ */
/* 4. Barras horizontais — Ticket por Regime Tributario          */
/* ------------------------------------------------------------ */
export const ChartContTicket = () => {
  const items = [
    { label: 'Lucro Real', val: 3800, op: 0.9 },
    { label: 'L. Presumido', val: 1500, op: 0.7 },
    { label: 'Simples', val: 600, op: 0.5 },
    { label: 'MEI', val: 180, op: 0.3 },
  ];
  const ox = 68,
    oy = 10,
    maxW = 160,
    h = 110;
  const barH = 18,
    gap = (h - items.length * barH) / (items.length + 1);
  const scale = maxW / 3800;

  return (
    <svg viewBox="0 0 280 140" className="w-full h-auto">
      {items.map((it, i) => {
        const y = oy + gap + i * (barH + gap);
        const barW = it.val * scale;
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
              {it.label}
            </text>
            <rect x={ox} y={y} width={barW} height={barH} rx="3" fill={P.solid} opacity={it.op} />
            <text
              x={ox + barW + 4}
              y={y + barH / 2 + 1}
              dominantBaseline="middle"
              fill="rgba(255,255,255,0.8)"
              fontSize="7"
              fontWeight="700"
              fontFamily="sans-serif"
            >
              R${it.val.toLocaleString('pt-BR')}
            </text>
          </g>
        );
      })}
      <text x={140} y={132} textAnchor="middle" fill={P.light} fontSize="7" fontWeight="700" fontFamily="sans-serif">
        Lucro Real = 21x ticket do MEI
      </text>
    </svg>
  );
};

/* ------------------------------------------------------------ */
/* 5. Heatmap 12x4 — Picos de Trabalho por Obrigacao            */
/* ------------------------------------------------------------ */
export const ChartContTempo = () => {
  const meses = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'];
  const obrig = ['IRPF', 'DIRF', 'SPED', 'Balanco'];
  /* Intensidade 0-1 por celula [obrigacao][mes] */
  const data: number[][] = [
    [1.0, 0.9, 0.85, 0.3, 0.1, 0.05, 0.05, 0.05, 0.05, 0.05, 0.05, 0.05], // IRPF
    [0.3, 0.6, 0.2, 0.1, 0.1, 0.1, 0.1, 0.1, 0.9, 0.2, 0.1, 0.1], // DIRF
    [0.4, 0.4, 0.3, 0.3, 0.3, 0.3, 0.5, 0.3, 0.3, 0.3, 0.3, 0.3], // SPED
    [0.2, 0.2, 0.3, 0.2, 0.2, 0.8, 0.2, 0.2, 0.2, 0.2, 0.2, 0.7], // Balanco
  ];
  const ox = 36,
    oy = 14,
    cellW = 18.5,
    cellH = 18,
    gapX = 1.5,
    gapY = 1.5;

  return (
    <svg viewBox="0 0 280 140" className="w-full h-auto">
      {/* Labels de meses */}
      {meses.map((m, j) => (
        <text
          key={`m-${j}`}
          x={ox + j * (cellW + gapX) + cellW / 2}
          y={oy - 3}
          textAnchor="middle"
          fill="rgba(255,255,255,0.35)"
          fontSize="5"
          fontFamily="sans-serif"
        >
          {m}
        </text>
      ))}
      {/* Labels de obrigacoes */}
      {obrig.map((o, i) => (
        <text
          key={`o-${i}`}
          x={ox - 3}
          y={oy + i * (cellH + gapY) + cellH / 2 + 1}
          textAnchor="end"
          dominantBaseline="middle"
          fill="rgba(255,255,255,0.4)"
          fontSize="5.5"
          fontFamily="sans-serif"
        >
          {o}
        </text>
      ))}
      {/* Celulas */}
      {data.map((row, i) =>
        row.map((v, j) => (
          <rect
            key={`${i}-${j}`}
            x={ox + j * (cellW + gapX)}
            y={oy + i * (cellH + gapY)}
            width={cellW}
            height={cellH}
            rx="2"
            fill={P.solid}
            opacity={Math.max(0.05, v * 0.9)}
          />
        )),
      )}
      <text x={140} y={108} textAnchor="middle" fill={P.light} fontSize="7" fontWeight="700" fontFamily="sans-serif">
        Jan-Mar e Set = picos criticos
      </text>
      {/* Legenda de intensidade */}
      <text x={80} y={120} fill="rgba(255,255,255,0.3)" fontSize="5" fontFamily="sans-serif">
        Baixa
      </text>
      {[0.1, 0.3, 0.5, 0.7, 0.9].map((v, i) => (
        <rect key={`leg-${i}`} x={100 + i * 14} y={115} width={12} height={8} rx="1" fill={P.solid} opacity={v} />
      ))}
      <text x={172} y={120} fill="rgba(255,255,255,0.3)" fontSize="5" fontFamily="sans-serif">
        Alta
      </text>
    </svg>
  );
};

/* ------------------------------------------------------------ */
/* 6. Area line 12 meses — Sazonalidade de Demanda              */
/* ------------------------------------------------------------ */
export const ChartContSazonalidade = () => {
  const meses = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'];
  const vals = [95, 100, 88, 52, 40, 48, 65, 45, 55, 32, 30, 38];
  const ox = 14,
    oy = 14,
    w = 252,
    h = 85;
  const maxV = 100;
  const stepX = w / (vals.length - 1);
  const pts = vals.map((v, i) => ({
    x: ox + i * stepX,
    y: oy + h - (v / maxV) * h,
  }));
  const linePath = pts.map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x},${p.y}`).join(' ');
  const areaPath = `${linePath} L${pts[pts.length - 1].x},${oy + h} L${pts[0].x},${oy + h} Z`;

  return (
    <svg viewBox="0 0 280 140" className="w-full h-auto">
      <defs>
        <linearGradient id="contSazGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={P.solid} stopOpacity="0.4" />
          <stop offset="100%" stopColor={P.solid} stopOpacity="0.02" />
        </linearGradient>
      </defs>
      <line x1={ox} y1={oy + h} x2={ox + w} y2={oy + h} stroke="rgba(255,255,255,0.08)" strokeWidth="0.5" />
      <path d={areaPath} fill="url(#contSazGrad)" />
      <path d={linePath} fill="none" stroke={P.solid} strokeWidth="1.5" opacity="0.8" />
      {/* Pontos nos picos */}
      {pts.map((p, i) =>
        vals[i] >= 85 ? (
          <g key={i}>
            <circle cx={p.x} cy={p.y} r="2.5" fill={P.light} opacity="0.9" />
            <text
              x={p.x}
              y={p.y - 6}
              textAnchor="middle"
              fill="rgba(255,255,255,0.7)"
              fontSize="5.5"
              fontWeight="600"
              fontFamily="sans-serif"
            >
              {vals[i]}%
            </text>
          </g>
        ) : null,
      )}
      {/* Zona critica highlight */}
      <rect x={ox} y={oy} width={stepX * 2 + 4} height={h} rx="2" fill={P.solid} opacity="0.06" />
      <text
        x={ox + stepX}
        y={oy + h - 5}
        textAnchor="middle"
        fill="rgba(255,255,255,0.25)"
        fontSize="5"
        fontFamily="sans-serif"
      >
        zona critica
      </text>
      {/* Labels meses */}
      {meses.map((m, i) => (
        <text
          key={i}
          x={ox + i * stepX}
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
        fontSize="7"
        fontWeight="700"
        fontFamily="sans-serif"
      >
        Pico Jan-Mar (IRPF) — 3x demanda normal
      </text>
    </svg>
  );
};

/* ------------------------------------------------------------ */
/* 7. Stacked horizontal bar — Mix de Servicos                  */
/* ------------------------------------------------------------ */
export const ChartContMix = () => {
  const items = [
    { label: 'Fiscal', pct: 35, op: 0.9 },
    { label: 'Contabil', pct: 25, op: 0.7 },
    { label: 'Trabalhista', pct: 20, op: 0.55 },
    { label: 'Consultoria', pct: 12, op: 0.4 },
    { label: 'BPO', pct: 8, op: 0.28 },
  ];
  const ox = 10,
    barY = 30,
    barH = 30,
    maxW = 260;
  let cumX = ox;

  return (
    <svg viewBox="0 0 280 140" className="w-full h-auto">
      <text
        x={140}
        y={16}
        textAnchor="middle"
        fill="rgba(255,255,255,0.5)"
        fontSize="7"
        fontWeight="600"
        fontFamily="sans-serif"
      >
        Mix de Servicos
      </text>
      {/* Barra empilhada */}
      {items.map((it, i) => {
        const w = (it.pct / 100) * maxW;
        const x = cumX;
        cumX += w;
        return (
          <g key={i}>
            <rect
              x={x}
              y={barY}
              width={w - 1}
              height={barH}
              rx={i === 0 ? 4 : i === items.length - 1 ? 4 : 0}
              fill={P.solid}
              opacity={it.op}
            />
            {w > 25 && (
              <text
                x={x + w / 2}
                y={barY + barH / 2 + 1}
                textAnchor="middle"
                dominantBaseline="middle"
                fill="rgba(255,255,255,0.9)"
                fontSize="6.5"
                fontWeight="600"
                fontFamily="sans-serif"
              >
                {it.pct}%
              </text>
            )}
          </g>
        );
      })}
      {/* Legenda */}
      {items.map((it, i) => {
        const lx = 10 + i * 55;
        const ly = 80;
        return (
          <g key={`leg-${i}`}>
            <rect x={lx} y={ly} width={8} height={8} rx="1.5" fill={P.solid} opacity={it.op} />
            <text x={lx + 11} y={ly + 6} fill="rgba(255,255,255,0.5)" fontSize="5.5" fontFamily="sans-serif">
              {it.label}
            </text>
          </g>
        );
      })}
      <text x={140} y={108} textAnchor="middle" fill={P.light} fontSize="7" fontWeight="700" fontFamily="sans-serif">
        Fiscal domina — consultoria e margem maior
      </text>
    </svg>
  );
};

/* ------------------------------------------------------------ */
/* 8. Donut — Distribuicao de Horas (Automacao)                 */
/* ------------------------------------------------------------ */
export const ChartContHoras = () => {
  const items = [
    { label: 'Obrig. Acessorias', pct: 55, op: 0.9, auto: true },
    { label: 'Consultoria', pct: 20, op: 0.6, auto: false },
    { label: 'Atendimento', pct: 15, op: 0.4, auto: false },
    { label: 'Administrativo', pct: 10, op: 0.25, auto: false },
  ];
  const cx = 100,
    cy = 62,
    r = 42,
    inner = 24;
  let cumAngle = -90;

  const arcs = items.map((it) => {
    const startAngle = cumAngle;
    const sweep = (it.pct / 100) * 360;
    cumAngle += sweep;
    const endAngle = cumAngle;
    const startRad = (startAngle * Math.PI) / 180;
    const endRad = (endAngle * Math.PI) / 180;
    const largeArc = sweep > 180 ? 1 : 0;
    const x1o = cx + r * Math.cos(startRad);
    const y1o = cy + r * Math.sin(startRad);
    const x2o = cx + r * Math.cos(endRad);
    const y2o = cy + r * Math.sin(endRad);
    const x1i = cx + inner * Math.cos(endRad);
    const y1i = cy + inner * Math.sin(endRad);
    const x2i = cx + inner * Math.cos(startRad);
    const y2i = cy + inner * Math.sin(startRad);
    const d = [
      `M${x1o},${y1o}`,
      `A${r},${r} 0 ${largeArc} 1 ${x2o},${y2o}`,
      `L${x1i},${y1i}`,
      `A${inner},${inner} 0 ${largeArc} 0 ${x2i},${y2i}`,
      'Z',
    ].join(' ');
    return { ...it, d };
  });

  return (
    <svg viewBox="0 0 280 140" className="w-full h-auto">
      {arcs.map((a, i) => (
        <path key={i} d={a.d} fill={P.solid} opacity={a.op} />
      ))}
      {/* Centro */}
      <text
        x={cx}
        y={cy - 3}
        textAnchor="middle"
        fill="rgba(255,255,255,0.8)"
        fontSize="9"
        fontWeight="700"
        fontFamily="sans-serif"
      >
        55%
      </text>
      <text x={cx} y={cy + 7} textAnchor="middle" fill="rgba(255,255,255,0.4)" fontSize="5" fontFamily="sans-serif">
        automatizavel
      </text>
      {/* Legenda lateral */}
      {items.map((it, i) => {
        const ly = 22 + i * 22;
        return (
          <g key={`l-${i}`}>
            <rect x={168} y={ly} width={8} height={8} rx="1.5" fill={P.solid} opacity={it.op} />
            <text x={180} y={ly + 6.5} fill="rgba(255,255,255,0.55)" fontSize="6" fontFamily="sans-serif">
              {it.label} {it.pct}%
            </text>
            {it.auto && (
              <text x={180} y={ly + 15} fill={P.light} fontSize="5" fontFamily="sans-serif" opacity="0.7">
                automatizavel
              </text>
            )}
          </g>
        );
      })}
      <text x={140} y={132} textAnchor="middle" fill={P.light} fontSize="6.5" fontWeight="700" fontFamily="sans-serif">
        Mais da metade do tempo pode ser automatizado
      </text>
    </svg>
  );
};

/* ------------------------------------------------------------ */
/* 9. Barras horizontais — Pareto de Concentracao                */
/* ------------------------------------------------------------ */
export const ChartContPareto = () => {
  const items = [
    { label: 'Top 10%', pct: 42, op: 0.9 },
    { label: 'Top 20%', pct: 65, op: 0.7 },
    { label: 'Top 50%', pct: 88, op: 0.5 },
    { label: 'Cauda 50%', pct: 12, op: 0.25 },
  ];
  const ox = 55,
    oy = 10,
    maxW = 200,
    h = 95;
  const barH = 16,
    gap = (h - items.length * barH) / (items.length + 1);

  return (
    <svg viewBox="0 0 280 140" className="w-full h-auto">
      {items.map((it, i) => {
        const y = oy + gap + i * (barH + gap);
        const barW = (it.pct / 100) * maxW;
        return (
          <g key={i}>
            <text
              x={ox - 4}
              y={y + barH / 2 + 1}
              textAnchor="end"
              dominantBaseline="middle"
              fill="rgba(255,255,255,0.45)"
              fontSize="6"
              fontFamily="sans-serif"
            >
              {it.label}
            </text>
            <rect x={ox} y={y} width={barW} height={barH} rx="3" fill={P.solid} opacity={it.op} />
            <text
              x={ox + barW + 4}
              y={y + barH / 2 + 1}
              dominantBaseline="middle"
              fill="rgba(255,255,255,0.8)"
              fontSize="7"
              fontWeight="700"
              fontFamily="sans-serif"
            >
              {it.pct}% receita
            </text>
          </g>
        );
      })}
      <text x={140} y={128} textAnchor="middle" fill={P.light} fontSize="7" fontWeight="700" fontFamily="sans-serif">
        20% dos clientes = 65% da receita
      </text>
    </svg>
  );
};

/* ------------------------------------------------------------ */
/* 10. Cohort ascendente — Retencao por Tempo                    */
/* ------------------------------------------------------------ */
export const ChartContRetencao = () => {
  const items = [
    { label: '1 ano', pct: 85 },
    { label: '2 anos', pct: 72 },
    { label: '3 anos', pct: 65 },
    { label: '5 anos', pct: 55 },
    { label: '10 anos', pct: 42 },
  ];
  const ox = 48,
    oy = 10,
    w = 210,
    h = 82;
  const barH = 12,
    gap = (h - items.length * barH) / (items.length + 1);
  const scale = w / 100;
  const metaX = ox + 80 * scale;

  return (
    <svg viewBox="0 0 280 140" className="w-full h-auto">
      {/* Linha meta 80% */}
      <line
        x1={metaX}
        y1={oy}
        x2={metaX}
        y2={oy + h}
        stroke={P.light}
        strokeWidth="0.5"
        strokeDasharray="3,2"
        opacity="0.4"
      />
      <text x={metaX} y={oy - 2} textAnchor="middle" fill="rgba(255,255,255,0.35)" fontSize="5" fontFamily="sans-serif">
        Meta 80%
      </text>
      {items.map((it, i) => {
        const y = oy + gap + i * (barH + gap);
        const barW = it.pct * scale;
        const op = 0.9 - i * 0.14;
        const aboveMeta = it.pct >= 80;
        return (
          <g key={i}>
            <text
              x={ox - 4}
              y={y + barH / 2 + 1}
              textAnchor="end"
              dominantBaseline="middle"
              fill="rgba(255,255,255,0.45)"
              fontSize="6"
              fontFamily="sans-serif"
            >
              {it.label}
            </text>
            <rect x={ox} y={y} width={barW} height={barH} rx="2.5" fill={P.solid} opacity={op} />
            <text
              x={ox + barW + 4}
              y={y + barH / 2 + 1}
              dominantBaseline="middle"
              fill={aboveMeta ? 'rgba(255,255,255,0.85)' : 'rgba(255,255,255,0.55)'}
              fontSize="6.5"
              fontWeight="700"
              fontFamily="sans-serif"
            >
              {it.pct}%
            </text>
          </g>
        );
      })}
      <text x={140} y={108} textAnchor="middle" fill={P.light} fontSize="7" fontWeight="700" fontFamily="sans-serif">
        Retencao alta — 42% ficam 10+ anos
      </text>
      <text x={140} y={120} textAnchor="middle" fill="rgba(255,255,255,0.35)" fontSize="5.5" fontFamily="sans-serif">
        Contabilidade tem um dos melhores churns do mercado
      </text>
    </svg>
  );
};

/* ------------------------------------------------------------ */
/* 11. Cascata — Custo por Cliente                               */
/* ------------------------------------------------------------ */
export const ChartContCusto = () => {
  const items = [
    { label: 'Sistema', val: 80, op: 0.35 },
    { label: 'Pessoal', val: 350, op: 0.7 },
    { label: 'Certif.', val: 30, op: 0.25 },
    { label: 'Espaco', val: 60, op: 0.4 },
  ];
  const total = items.reduce((s, it) => s + it.val, 0); // 520
  const margem = 1200 - total; // 680
  const ox = 10,
    oy = 14,
    w = 260,
    h = 80;
  const allItems = [...items, { label: 'Total', val: total, op: 0.85 }, { label: 'Margem', val: margem, op: 0.95 }];
  const bw = w / allItems.length - 6;
  const scale = h / 700;

  return (
    <svg viewBox="0 0 280 140" className="w-full h-auto">
      <line x1={ox} y1={oy + h} x2={ox + w} y2={oy + h} stroke="rgba(255,255,255,0.08)" strokeWidth="0.5" />
      {allItems.map((it, i) => {
        const x = ox + i * (bw + 6) + 3;
        const barH = it.val * scale;
        const barY = oy + h - barH;
        const isTotal = i === 4;
        const isMargem = i === 5;
        return (
          <g key={i}>
            <rect x={x} y={barY} width={bw} height={barH} rx="2.5" fill={P.solid} opacity={it.op} />
            {isTotal && (
              <line
                x1={x}
                y1={barY}
                x2={x + bw}
                y2={barY}
                stroke={P.light}
                strokeWidth="1"
                strokeDasharray="2,1"
                opacity="0.5"
              />
            )}
            <text
              x={x + bw / 2}
              y={barY - 3}
              textAnchor="middle"
              fill="rgba(255,255,255,0.8)"
              fontSize="6"
              fontWeight="600"
              fontFamily="sans-serif"
            >
              R${it.val}
            </text>
            <text
              x={x + bw / 2}
              y={oy + h + 10}
              textAnchor="middle"
              fill={isMargem ? 'rgba(255,255,255,0.7)' : 'rgba(255,255,255,0.4)'}
              fontSize="5.5"
              fontWeight={isMargem ? '700' : '400'}
              fontFamily="sans-serif"
            >
              {it.label}
            </text>
          </g>
        );
      })}
      <text
        x={140}
        y={oy + h + 24}
        textAnchor="middle"
        fill={P.light}
        fontSize="7"
        fontWeight="700"
        fontFamily="sans-serif"
      >
        Custo R$520/cliente — Margem R$680 (57%)
      </text>
    </svg>
  );
};

/* ------------------------------------------------------------ */
/* 12. Before/After — Transformacao Digital                       */
/* ------------------------------------------------------------ */
export const ChartContDigital = () => {
  const ox = 20,
    maxH = 80,
    barW = 55,
    oy = 20;
  const scaleH = maxH / 120;
  const manual = 45,
    auto = 120;
  const manualH = manual * scaleH;
  const autoH = auto * scaleH;

  return (
    <svg viewBox="0 0 280 140" className="w-full h-auto">
      {/* Titulo */}
      <text
        x={140}
        y={12}
        textAnchor="middle"
        fill="rgba(255,255,255,0.5)"
        fontSize="7"
        fontWeight="600"
        fontFamily="sans-serif"
      >
        Clientes por Contador
      </text>
      {/* Barra Manual */}
      <rect x={ox + 30} y={oy + maxH - manualH} width={barW} height={manualH} rx="4" fill={P.solid} opacity="0.35" />
      <text
        x={ox + 30 + barW / 2}
        y={oy + maxH - manualH - 6}
        textAnchor="middle"
        fill="rgba(255,255,255,0.7)"
        fontSize="10"
        fontWeight="700"
        fontFamily="sans-serif"
      >
        45
      </text>
      <text
        x={ox + 30 + barW / 2}
        y={oy + maxH + 12}
        textAnchor="middle"
        fill="rgba(255,255,255,0.4)"
        fontSize="6"
        fontFamily="sans-serif"
      >
        Manual
      </text>
      {/* Seta */}
      <line
        x1={ox + 30 + barW + 10}
        y1={oy + maxH / 2 + 5}
        x2={ox + 30 + barW + 40}
        y2={oy + maxH / 2 + 5}
        stroke={P.light}
        strokeWidth="1"
        opacity="0.5"
        markerEnd="url(#contArrow)"
      />
      <defs>
        <marker id="contArrow" markerWidth="6" markerHeight="4" refX="5" refY="2" orient="auto">
          <path d="M0,0 L6,2 L0,4" fill={P.light} opacity="0.5" />
        </marker>
      </defs>
      {/* Barra Automatizado */}
      <rect
        x={ox + 30 + barW + 50}
        y={oy + maxH - autoH}
        width={barW}
        height={autoH}
        rx="4"
        fill={P.solid}
        opacity="0.85"
      />
      <text
        x={ox + 30 + barW + 50 + barW / 2}
        y={oy + maxH - autoH - 6}
        textAnchor="middle"
        fill="rgba(255,255,255,0.9)"
        fontSize="10"
        fontWeight="700"
        fontFamily="sans-serif"
      >
        120
      </text>
      <text
        x={ox + 30 + barW + 50 + barW / 2}
        y={oy + maxH + 12}
        textAnchor="middle"
        fill="rgba(255,255,255,0.5)"
        fontSize="6"
        fontFamily="sans-serif"
      >
        Automatizado
      </text>
      {/* Badge +167% */}
      <rect x={198} y={32} width={55} height={20} rx="10" fill={P.solid} opacity="0.25" />
      <text x={225.5} y={44} textAnchor="middle" fill={P.lighter} fontSize="9" fontWeight="700" fontFamily="sans-serif">
        +167%
      </text>
      {/* Rodape */}
      <text x={140} y={130} textAnchor="middle" fill={P.light} fontSize="7" fontWeight="700" fontFamily="sans-serif">
        Automacao libera capacidade 2.7x
      </text>
    </svg>
  );
};

/* ------------------------------------------------------------ */
/* 13. 3 pares de barras — LTV por Regime                        */
/* ------------------------------------------------------------ */
export const ChartContLtv = () => {
  const regimes = [
    { label: 'MEI', ticket: 180, ltv: 3200, opT: 0.3, opL: 0.35 },
    { label: 'Simples', ticket: 600, ltv: 28800, opT: 0.5, opL: 0.6 },
    { label: 'Presumido', ticket: 1500, ltv: 90000, opT: 0.8, opL: 0.9 },
  ];
  const ox = 10,
    oy = 16,
    groupW = 74,
    gap = 14;
  const barW = 26,
    barGap = 6;
  const maxLtv = 90000;
  const maxH = 75;
  const scaleH = maxH / maxLtv;

  return (
    <svg viewBox="0 0 280 140" className="w-full h-auto">
      <text
        x={140}
        y={10}
        textAnchor="middle"
        fill="rgba(255,255,255,0.45)"
        fontSize="6.5"
        fontWeight="600"
        fontFamily="sans-serif"
      >
        Ticket Mensal vs LTV
      </text>
      <line x1={ox} y1={oy + maxH} x2={ox + 260} y2={oy + maxH} stroke="rgba(255,255,255,0.08)" strokeWidth="0.5" />
      {regimes.map((r, i) => {
        const gx = ox + 8 + i * (groupW + gap);
        const ticketH = Math.max(3, (r.ticket / maxLtv) * maxH);
        const ltvH = (r.ltv / maxLtv) * maxH;
        const isHighlight = i === 2;
        return (
          <g key={i}>
            {/* Highlight Presumido */}
            {isHighlight && (
              <rect x={gx - 5} y={oy - 2} width={groupW + 10} height={maxH + 22} rx="4" fill={P.solid} opacity="0.06" />
            )}
            {/* Barra Ticket */}
            <rect x={gx} y={oy + maxH - ticketH} width={barW} height={ticketH} rx="2" fill={P.solid} opacity={r.opT} />
            <text
              x={gx + barW / 2}
              y={oy + maxH - ticketH - 3}
              textAnchor="middle"
              fill="rgba(255,255,255,0.6)"
              fontSize="5"
              fontWeight="600"
              fontFamily="sans-serif"
            >
              R${r.ticket >= 1000 ? `${(r.ticket / 1000).toFixed(1)}k` : r.ticket}
            </text>
            {/* Barra LTV */}
            <rect
              x={gx + barW + barGap}
              y={oy + maxH - ltvH}
              width={barW}
              height={ltvH}
              rx="2"
              fill={P.solid}
              opacity={r.opL}
            />
            <text
              x={gx + barW + barGap + barW / 2}
              y={Math.max(oy + 5, oy + maxH - ltvH - 3)}
              textAnchor="middle"
              fill="rgba(255,255,255,0.8)"
              fontSize="5.5"
              fontWeight="700"
              fontFamily="sans-serif"
            >
              R${r.ltv >= 1000 ? `${(r.ltv / 1000).toFixed(0)}k` : r.ltv}
            </text>
            {/* Label regime */}
            <text
              x={gx + (barW * 2 + barGap) / 2}
              y={oy + maxH + 12}
              textAnchor="middle"
              fill={isHighlight ? 'rgba(255,255,255,0.75)' : 'rgba(255,255,255,0.4)'}
              fontSize="6.5"
              fontWeight={isHighlight ? '700' : '400'}
              fontFamily="sans-serif"
            >
              {r.label}
            </text>
          </g>
        );
      })}
      {/* Legenda */}
      <rect x={60} y={118} width={8} height={6} rx="1" fill={P.solid} opacity="0.4" />
      <text x={72} y={123} fill="rgba(255,255,255,0.35)" fontSize="5.5" fontFamily="sans-serif">
        Ticket/mes
      </text>
      <rect x={130} y={118} width={8} height={6} rx="1" fill={P.solid} opacity="0.8" />
      <text x={142} y={123} fill="rgba(255,255,255,0.35)" fontSize="5.5" fontFamily="sans-serif">
        LTV total
      </text>
      <text x={140} y={136} textAnchor="middle" fill={P.light} fontSize="6.5" fontWeight="700" fontFamily="sans-serif">
        Presumido: LTV 28x maior que MEI
      </text>
    </svg>
  );
};

/* ------------------------------------------------------------ */
/* 14. Dual gauge — Margem Tradicional vs Digital-first          */
/* ------------------------------------------------------------ */
export const ChartContMargem = () => {
  const tradicional = 18;
  const digital = 42;
  const cx1 = 80,
    cx2 = 200,
    cy = 78,
    r = 44;
  /* Gauge arc (180 graus, de pi a 0) */
  const gaugeArc = (cx: number, pct: number, op: number) => {
    const startAngle = Math.PI; // 180 graus (esquerda)
    const endAngle = Math.PI - (pct / 100) * Math.PI; // de esquerda para direita
    const x1 = cx + r * Math.cos(startAngle);
    const y1 = cy + r * Math.sin(startAngle);
    const x2 = cx + r * Math.cos(endAngle);
    const y2 = cy + r * Math.sin(endAngle);
    const largeArc = pct > 50 ? 1 : 0;
    return (
      <path
        d={`M${x1},${y1} A${r},${r} 0 ${largeArc} 1 ${x2},${y2}`}
        fill="none"
        stroke={P.solid}
        strokeWidth="8"
        strokeLinecap="round"
        opacity={op}
      />
    );
  };

  return (
    <svg viewBox="0 0 280 140" className="w-full h-auto">
      {/* Trilha de fundo */}
      <path
        d={`M${cx1 - r},${cy} A${r},${r} 0 0 1 ${cx1 + r},${cy}`}
        fill="none"
        stroke="rgba(255,255,255,0.06)"
        strokeWidth="8"
      />
      <path
        d={`M${cx2 - r},${cy} A${r},${r} 0 0 1 ${cx2 + r},${cy}`}
        fill="none"
        stroke="rgba(255,255,255,0.06)"
        strokeWidth="8"
      />
      {/* Arcos preenchidos */}
      {gaugeArc(cx1, tradicional, 0.4)}
      {gaugeArc(cx2, digital, 0.85)}
      {/* Labels */}
      <text
        x={cx1}
        y={cy - 8}
        textAnchor="middle"
        fill="rgba(255,255,255,0.65)"
        fontSize="12"
        fontWeight="700"
        fontFamily="sans-serif"
      >
        {tradicional}%
      </text>
      <text x={cx1} y={cy + 5} textAnchor="middle" fill="rgba(255,255,255,0.35)" fontSize="5.5" fontFamily="sans-serif">
        Tradicional
      </text>
      <text
        x={cx2}
        y={cy - 8}
        textAnchor="middle"
        fill="rgba(255,255,255,0.9)"
        fontSize="12"
        fontWeight="700"
        fontFamily="sans-serif"
      >
        {digital}%
      </text>
      <text x={cx2} y={cy + 5} textAnchor="middle" fill="rgba(255,255,255,0.45)" fontSize="5.5" fontFamily="sans-serif">
        Digital-first
      </text>
      {/* Centro — multiplicador */}
      <rect x={124} y={48} width={32} height={20} rx="10" fill={P.solid} opacity="0.2" />
      <text x={140} y={61} textAnchor="middle" fill={P.lighter} fontSize="9" fontWeight="700" fontFamily="sans-serif">
        2.3x
      </text>
      {/* Labels de titulo */}
      <text x={cx1} y={18} textAnchor="middle" fill="rgba(255,255,255,0.3)" fontSize="6" fontFamily="sans-serif">
        Margem Liquida
      </text>
      <text x={cx2} y={18} textAnchor="middle" fill="rgba(255,255,255,0.3)" fontSize="6" fontFamily="sans-serif">
        Margem Liquida
      </text>
      {/* Rodape */}
      <text x={140} y={106} textAnchor="middle" fill={P.light} fontSize="7" fontWeight="700" fontFamily="sans-serif">
        Digital-first: margem 2.3x maior
      </text>
      <text x={140} y={118} textAnchor="middle" fill="rgba(255,255,255,0.3)" fontSize="5.5" fontFamily="sans-serif">
        Automacao reduz custo fixo por cliente
      </text>
    </svg>
  );
};
