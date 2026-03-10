/* ============================================================
   Charts SVG para E-commerce / Dropshipping
   14 graficos — viewBox "0 0 280 140"
   Paleta: roxo (#8B5CF6 → #2D1B69) + branco/opacidade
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
  darker: '#6D28D9',
  deepest: '#4C1D95',
};

/* 1. Waterfall — Anatomia do Pedido */
export const ChartEcAnatomia = () => {
  const items = [
    { label: 'Receita', val: 100, cum: 0, op: 0.9 },
    { label: 'Produto', val: -35, cum: 100, op: 0.7 },
    { label: 'Ads', val: -28, cum: 65, op: 0.6 },
    { label: 'Frete', val: -12, cum: 37, op: 0.5 },
    { label: 'Plataf.', val: -8, cum: 25, op: 0.4 },
    { label: 'Devol.', val: -7, cum: 17, op: 0.35 },
    { label: 'Imposto', val: -6, cum: 10, op: 0.3 },
    { label: 'Sobra', val: 4, cum: 0, op: 0.95 },
  ];
  const ox = 8,
    oy = 10,
    w = 264,
    h = 100;
  const bw = w / items.length - 4;
  const scale = h / 100;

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
              fontSize="7"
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
        fontSize="7"
        fontWeight="700"
        fontFamily="sans-serif"
      >
        96% consumido — sobram R$4
      </text>
    </svg>
  );
};

/* 2. Funil 5 etapas */
export const ChartEcFunil = () => {
  const stages = [
    { label: 'Impressoes', pct: '100%' },
    { label: 'Cliques', pct: '3.2%' },
    { label: 'Carrinho', pct: '0.8%' },
    { label: 'Checkout', pct: '0.45%' },
    { label: 'Compra', pct: '0.21%' },
  ];
  const cx = 140,
    sy = 4,
    stageH = 24,
    gap = 2;
  const widths = [260, 180, 120, 75, 42];
  const opacities = [0.2, 0.3, 0.45, 0.6, 0.85];

  return (
    <svg viewBox="0 0 280 140" className="w-full h-auto">
      <defs>
        {widths.map((_, i) => (
          <linearGradient key={i} id={`ecFg${i}`} x1="0" y1="0" x2="1" y2="0">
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
              fill={`url(#ecFg${i})`}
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
        97% saem sem adicionar ao carrinho
      </text>
    </svg>
  );
};

/* 3. Before/After — Order Bump */
export const ChartEcBump = () => {
  const maxH = 95;
  const baseVal = 127,
    totalVal = 198,
    bumpVal = 71;
  const scale = maxH / totalVal;
  const baseH = baseVal * scale;
  const totalH = totalVal * scale;
  const ox = 40,
    barW = 56,
    gapX = 68;
  const by = 110;

  return (
    <svg viewBox="0 0 280 140" className="w-full h-auto">
      <defs>
        <linearGradient id="ecBb" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor={P.solid} stopOpacity="0.35" />
          <stop offset="100%" stopColor={P.solid} stopOpacity="0.6" />
        </linearGradient>
        <linearGradient id="ecBe" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor={P.light} stopOpacity="0.5" />
          <stop offset="100%" stopColor={P.lighter} stopOpacity="0.85" />
        </linearGradient>
      </defs>
      {/* Sem Bump */}
      <rect x={ox} y={by - baseH} width={barW} height={baseH} rx="3" fill="url(#ecBb)" />
      <text
        x={ox + barW / 2}
        y={by - baseH - 5}
        textAnchor="middle"
        fill="rgba(255,255,255,0.85)"
        fontSize="11"
        fontWeight="700"
        fontFamily="sans-serif"
      >
        R${baseVal}
      </text>
      <text
        x={ox + barW / 2}
        y={by + 12}
        textAnchor="middle"
        fill="rgba(255,255,255,0.45)"
        fontSize="7"
        fontFamily="sans-serif"
      >
        Sem Bump
      </text>

      {/* Com Bump */}
      <rect x={ox + barW + gapX} y={by - baseH} width={barW} height={baseH} rx="0" fill="url(#ecBb)" />
      <rect x={ox + barW + gapX} y={by - totalH} width={barW} height={totalH - baseH} rx="3 3 0 0" fill="url(#ecBe)" />
      <line
        x1={ox + barW + gapX}
        y1={by - baseH}
        x2={ox + barW + gapX + barW}
        y2={by - baseH}
        stroke="rgba(255,255,255,0.2)"
        strokeWidth="0.5"
        strokeDasharray="3,2"
      />
      <text
        x={ox + barW + gapX + barW / 2}
        y={by - totalH - 5}
        textAnchor="middle"
        fill="rgba(255,255,255,0.9)"
        fontSize="11"
        fontWeight="700"
        fontFamily="sans-serif"
      >
        R${totalVal}
      </text>
      <text
        x={ox + barW + gapX + barW + 6}
        y={by - totalH + (totalH - baseH) / 2 + 3}
        textAnchor="start"
        fill={P.lighter}
        fontSize="7"
        fontWeight="600"
        fontFamily="sans-serif"
      >
        +R${bumpVal}
      </text>
      <text
        x={ox + barW + gapX + barW / 2}
        y={by + 12}
        textAnchor="middle"
        fill="rgba(255,255,255,0.45)"
        fontSize="7"
        fontFamily="sans-serif"
      >
        Com Bump
      </text>

      {/* +56% */}
      <text
        x={140}
        y={by - baseH + 5}
        textAnchor="middle"
        fill={P.lighter}
        fontSize="14"
        fontWeight="800"
        fontFamily="sans-serif"
      >
        +56%
      </text>
      <defs>
        <marker id="ecArr" markerWidth="6" markerHeight="4" refX="5" refY="2" orient="auto">
          <path d="M0,0 L6,2 L0,4" fill={P.light} opacity="0.5" />
        </marker>
      </defs>
      <line
        x1={ox + barW + 4}
        y1={by - baseH + 2}
        x2={ox + barW + gapX - 4}
        y2={by - baseH + 2}
        stroke={P.light}
        strokeWidth="1"
        markerEnd="url(#ecArr)"
        opacity="0.4"
      />
    </svg>
  );
};

/* 4. Cascata de Upsell */
export const ChartEcCascata = () => {
  const layers = [
    { label: 'Base', contrib: 97, pct: '100%', op: 0.5 },
    { label: 'Bump', contrib: 15, pct: '32%', op: 0.6 },
    { label: 'Upsell', contrib: 24, pct: '12%', op: 0.75 },
    { label: 'Down', contrib: 5, pct: '8%', op: 0.85 },
  ];
  const ox = 20,
    barW = 48,
    gapX = 10;
  const maxH = 90,
    totalAOV = 141;
  const scale = maxH / totalAOV;
  const by = 105;

  let cumH = 0;
  const rects = layers.map((l) => {
    const h = l.contrib * scale;
    const r = { ...l, h, y: by - cumH - h };
    cumH += h;
    return r;
  });

  return (
    <svg viewBox="0 0 280 140" className="w-full h-auto">
      {layers.map((l, i) => {
        const x = ox + i * (barW + gapX);
        const h = l.contrib * scale;
        return (
          <g key={i}>
            <rect x={x} y={by - h} width={barW} height={h} rx="2" fill={P.solid} opacity={l.op} />
            <text
              x={x + barW / 2}
              y={by - h - 4}
              textAnchor="middle"
              fill="rgba(255,255,255,0.8)"
              fontSize="7"
              fontWeight="600"
              fontFamily="sans-serif"
            >
              +R${l.contrib}
            </text>
            <text
              x={x + barW / 2}
              y={by + 10}
              textAnchor="middle"
              fill="rgba(255,255,255,0.45)"
              fontSize="6"
              fontFamily="sans-serif"
            >
              {l.label}
            </text>
            <text
              x={x + barW / 2}
              y={by + 19}
              textAnchor="middle"
              fill="rgba(255,255,255,0.3)"
              fontSize="5.5"
              fontFamily="sans-serif"
            >
              ({l.pct} aceita)
            </text>
          </g>
        );
      })}
      {/* Barra empilhada total */}
      <g>
        {rects.map((r, i) => (
          <rect
            key={i}
            x={240}
            y={r.y}
            width={32}
            height={r.h}
            fill={P.solid}
            opacity={r.op}
            rx={i === rects.length - 1 ? 2 : 0}
          />
        ))}
        <text
          x={256}
          y={rects[rects.length - 1].y - 4}
          textAnchor="middle"
          fill={P.lighter}
          fontSize="9"
          fontWeight="700"
          fontFamily="sans-serif"
        >
          R${totalAOV}
        </text>
        <text
          x={256}
          y={by + 10}
          textAnchor="middle"
          fill="rgba(255,255,255,0.45)"
          fontSize="6"
          fontFamily="sans-serif"
        >
          AOV
        </text>
      </g>
      <line
        x1={ox + 4 * (barW + gapX) - gapX + 2}
        y1={by - 20}
        x2={237}
        y2={by - 20}
        stroke="rgba(255,255,255,0.1)"
        strokeWidth="0.5"
        strokeDasharray="3,2"
      />
    </svg>
  );
};

/* 5. Curva de Decaimento — Fadiga de Criativo */
export const ChartEcFadiga = () => {
  const data = [
    { dia: 1, ctr: 3.2 },
    { dia: 3, ctr: 2.8 },
    { dia: 7, ctr: 2.1 },
    { dia: 10, ctr: 1.7 },
    { dia: 14, ctr: 1.4 },
    { dia: 21, ctr: 1.0 },
    { dia: 30, ctr: 0.8 },
  ];
  const ox = 28,
    oy = 10,
    w = 220,
    h = 95;
  const maxCtr = 3.5,
    breakEven = 1.5;

  const toX = (d: number) => ox + ((d - 1) / 29) * w;
  const toY = (c: number) => oy + h - (c / maxCtr) * h;
  const pts = data.map((d) => `${toX(d.dia)},${toY(d.ctr)}`).join(' ');
  const area = `${toX(1)},${oy + h} ${pts} ${toX(30)},${oy + h}`;
  const breakY = toY(breakEven);

  return (
    <svg viewBox="0 0 280 140" className="w-full h-auto">
      <defs>
        <linearGradient id="ecFadG" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={P.solid} stopOpacity="0.35" />
          <stop offset="100%" stopColor={P.solid} stopOpacity="0.03" />
        </linearGradient>
      </defs>
      <polygon points={area} fill="url(#ecFadG)" />
      <polyline points={pts} fill="none" stroke={P.light} strokeWidth="2" strokeLinejoin="round" />
      {/* Break-even */}
      <line
        x1={ox}
        y1={breakY}
        x2={ox + w}
        y2={breakY}
        stroke="rgba(255,255,255,0.2)"
        strokeWidth="0.7"
        strokeDasharray="4,3"
      />
      <text
        x={ox + w}
        y={breakY - 4}
        textAnchor="end"
        fill="rgba(255,255,255,0.35)"
        fontSize="6"
        fontFamily="sans-serif"
      >
        break-even
      </text>
      {/* Pontos */}
      {data.map((d, i) => (
        <g key={i}>
          <circle cx={toX(d.dia)} cy={toY(d.ctr)} r="2.5" fill={d.ctr >= breakEven ? P.solid : P.o40} />
          <text
            x={toX(d.dia)}
            y={toY(d.ctr) - 6}
            textAnchor="middle"
            fill="rgba(255,255,255,0.8)"
            fontSize="6.5"
            fontWeight="600"
            fontFamily="sans-serif"
          >
            {d.ctr}%
          </text>
        </g>
      ))}
      {/* Eixo X */}
      {data.map((d, i) => (
        <text
          key={i}
          x={toX(d.dia)}
          y={oy + h + 10}
          textAnchor="middle"
          fill="rgba(255,255,255,0.35)"
          fontSize="5.5"
          fontFamily="sans-serif"
        >
          D{d.dia}
        </text>
      ))}
      <text x={ox - 4} y={oy + 4} textAnchor="end" fill="rgba(255,255,255,0.25)" fontSize="5" fontFamily="sans-serif">
        CTR
      </text>
      {/* Marca dia 10 */}
      {(() => {
        const d10x = toX(10);
        return (
          <g>
            <line
              x1={d10x}
              y1={oy}
              x2={d10x}
              y2={oy + h}
              stroke={P.light}
              strokeWidth="0.5"
              strokeDasharray="2,2"
              opacity="0.4"
            />
            <text
              x={d10x}
              y={oy + h + 20}
              textAnchor="middle"
              fill={P.light}
              fontSize="6"
              fontWeight="600"
              fontFamily="sans-serif"
            >
              trocar criativo
            </text>
          </g>
        );
      })()}
    </svg>
  );
};

/* 6. Linhas Multiplas — ROAS por Canal */
export const ChartEcRoas = () => {
  const meses = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun'];
  const tiktok = [2.8, 3.1, 3.5, 3.8, 4.0, 4.2];
  const facebook = [3.8, 3.5, 3.2, 3.0, 2.9, 2.8];
  const google = [3.2, 3.3, 3.4, 3.3, 3.5, 3.4];
  const ox = 28,
    oy = 26,
    w = 242,
    h = 78;
  const minV = 2.5,
    maxV = 4.5;

  const toX = (i: number) => ox + (i / 5) * w;
  const toY = (v: number) => oy + h - ((v - minV) / (maxV - minV)) * h;
  const toLine = (arr: number[]) => arr.map((v, i) => `${toX(i)},${toY(v)}`).join(' ');

  const channels = [
    { name: 'TikTok', data: tiktok, line: toLine(tiktok), op: 0.9, dash: '' },
    { name: 'Facebook', data: facebook, line: toLine(facebook), op: 0.5, dash: '6,3' },
    { name: 'Google', data: google, line: toLine(google), op: 0.35, dash: '2,2' },
  ];

  return (
    <svg viewBox="0 0 280 140" className="w-full h-auto">
      {[2.5, 3.0, 3.5, 4.0, 4.5].map((v) => (
        <g key={v}>
          <line x1={ox} y1={toY(v)} x2={ox + w} y2={toY(v)} stroke="rgba(255,255,255,0.05)" strokeWidth="0.5" />
          <text
            x={ox - 4}
            y={toY(v) + 2}
            textAnchor="end"
            fill="rgba(255,255,255,0.25)"
            fontSize="5.5"
            fontFamily="sans-serif"
          >
            {v.toFixed(1)}x
          </text>
        </g>
      ))}
      {channels.map((ch) => (
        <g key={ch.name}>
          <polyline
            points={ch.line}
            fill="none"
            stroke={P.solid}
            strokeWidth="1.8"
            strokeLinejoin="round"
            opacity={ch.op}
            strokeDasharray={ch.dash || undefined}
          />
          {ch.data.map((v, i) => (
            <circle key={i} cx={toX(i)} cy={toY(v)} r="2" fill={P.solid} opacity={ch.op} />
          ))}
        </g>
      ))}
      {meses.map((m, i) => (
        <text
          key={i}
          x={toX(i)}
          y={oy + h + 12}
          textAnchor="middle"
          fill="rgba(255,255,255,0.35)"
          fontSize="6"
          fontFamily="sans-serif"
        >
          {m}
        </text>
      ))}
      {/* Legenda no topo */}
      {channels.map((ch, i) => (
        <g key={ch.name} transform={`translate(${ox + 8 + i * 68}, 16)`}>
          <line
            x1="0"
            y1="0"
            x2="10"
            y2="0"
            stroke={P.solid}
            strokeWidth="1.5"
            opacity={ch.op}
            strokeDasharray={ch.dash || undefined}
          />
          <text x="13" y="3" fill="rgba(255,255,255,0.5)" fontSize="6" fontFamily="sans-serif">
            {ch.name}
          </text>
        </g>
      ))}
    </svg>
  );
};

/* 7. Barras Horizontais — Abandono de Carrinho */
export const ChartEcCarrinho = () => {
  const motivos = [
    { label: 'Frete alto', pct: 40, op: 0.85 },
    { label: 'Pgto recusado', pct: 25, op: 0.65 },
    { label: 'Cadastro obrig.', pct: 20, op: 0.5 },
    { label: 'Erro/lentidao', pct: 15, op: 0.35 },
  ];
  const ox = 75,
    oy = 12,
    maxW = 180,
    barH = 20,
    gap = 6;

  return (
    <svg viewBox="0 0 280 140" className="w-full h-auto">
      {motivos.map((m, i) => {
        const y = oy + i * (barH + gap);
        const bw = (m.pct / 40) * maxW;
        return (
          <g key={i}>
            <text
              x={ox - 5}
              y={y + barH / 2 + 1}
              textAnchor="end"
              fill="rgba(255,255,255,0.6)"
              fontSize="7"
              fontFamily="sans-serif"
              dominantBaseline="middle"
            >
              {m.label}
            </text>
            <rect x={ox} y={y} width={maxW} height={barH} rx="3" fill="rgba(255,255,255,0.03)" />
            <rect x={ox} y={y} width={bw} height={barH} rx="3" fill={P.solid} opacity={m.op} />
            <text
              x={ox + bw - 4}
              y={y + barH / 2 + 1}
              textAnchor="end"
              fill="rgba(255,255,255,0.9)"
              fontSize="8"
              fontWeight="700"
              fontFamily="sans-serif"
              dominantBaseline="middle"
            >
              {m.pct}%
            </text>
          </g>
        );
      })}
      <text
        x={140}
        y={oy + 4 * (barH + gap) + 12}
        textAnchor="middle"
        fill="rgba(255,255,255,0.3)"
        fontSize="6"
        fontFamily="sans-serif"
      >
        69.8% dos carrinhos sao abandonados
      </text>
    </svg>
  );
};

/* 8. Produto Heroi — Entrada vs Backend */
export const ChartEcHeroi = () => {
  const ox = 20,
    by = 108,
    maxH = 80;
  const barW = 60,
    gapX = 60;
  const scale = maxH / 50;
  const h1 = 3 * scale;
  const h2 = 45 * scale;

  return (
    <svg viewBox="0 0 280 140" className="w-full h-auto">
      <defs>
        <linearGradient id="ecH1" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor={P.solid} stopOpacity="0.2" />
          <stop offset="100%" stopColor={P.solid} stopOpacity="0.4" />
        </linearGradient>
        <linearGradient id="ecH2" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor={P.solid} stopOpacity="0.5" />
          <stop offset="100%" stopColor={P.solid} stopOpacity="0.9" />
        </linearGradient>
      </defs>
      {/* Entrada */}
      <rect x={ox + 20} y={by - h1} width={barW} height={h1} rx="3" fill="url(#ecH1)" />
      <text
        x={ox + 20 + barW / 2}
        y={by - h1 - 8}
        textAnchor="middle"
        fill="rgba(255,255,255,0.4)"
        fontSize="7"
        fontFamily="sans-serif"
      >
        Margem
      </text>
      <text
        x={ox + 20 + barW / 2}
        y={by - h1 - 18}
        textAnchor="middle"
        fill={P.o40}
        fontSize="14"
        fontWeight="800"
        fontFamily="sans-serif"
      >
        3%
      </text>
      <text
        x={ox + 20 + barW / 2}
        y={by + 12}
        textAnchor="middle"
        fill="rgba(255,255,255,0.5)"
        fontSize="7"
        fontFamily="sans-serif"
      >
        Produto R$49
      </text>
      <text
        x={ox + 20 + barW / 2}
        y={by + 22}
        textAnchor="middle"
        fill="rgba(255,255,255,0.3)"
        fontSize="5.5"
        fontFamily="sans-serif"
      >
        (paga o trafego)
      </text>

      {/* Backend */}
      <rect x={ox + 20 + barW + gapX} y={by - h2} width={barW} height={h2} rx="3" fill="url(#ecH2)" />
      <text
        x={ox + 20 + barW + gapX + barW / 2}
        y={by - h2 - 8}
        textAnchor="middle"
        fill="rgba(255,255,255,0.4)"
        fontSize="7"
        fontFamily="sans-serif"
      >
        Margem
      </text>
      <text
        x={ox + 20 + barW + gapX + barW / 2}
        y={by - h2 - 18}
        textAnchor="middle"
        fill={P.lighter}
        fontSize="14"
        fontWeight="800"
        fontFamily="sans-serif"
      >
        45%
      </text>
      <text
        x={ox + 20 + barW + gapX + barW / 2}
        y={by + 12}
        textAnchor="middle"
        fill="rgba(255,255,255,0.5)"
        fontSize="7"
        fontFamily="sans-serif"
      >
        Backend R$297
      </text>
      <text
        x={ox + 20 + barW + gapX + barW / 2}
        y={by + 22}
        textAnchor="middle"
        fill="rgba(255,255,255,0.3)"
        fontSize="5.5"
        fontFamily="sans-serif"
      >
        (lucro real)
      </text>

      {/* Seta */}
      <path
        d={`M${ox + 20 + barW + 5},${by - 8} Q${140},${by - 35} ${ox + 20 + barW + gapX - 5},${by - 8}`}
        fill="none"
        stroke="rgba(255,255,255,0.15)"
        strokeWidth="1"
        strokeDasharray="4,3"
      />
      <text x={140} y={by - 30} textAnchor="middle" fill="rgba(255,255,255,0.35)" fontSize="6" fontFamily="sans-serif">
        trafego pago → lucro real
      </text>
    </svg>
  );
};

/* 9. Heatmap — Hora x Dia */
export const ChartEcHeatmap = () => {
  const dias = ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sab', 'Dom'];
  const horas = ['8h', '12h', '16h', '20h', '22h', '0h'];
  const grid = [
    [2, 3, 3, 3, 4, 5, 4],
    [3, 4, 4, 4, 5, 6, 5],
    [4, 4, 5, 5, 5, 7, 6],
    [5, 5, 6, 6, 7, 8, 9],
    [4, 4, 5, 5, 6, 8, 10],
    [2, 2, 3, 3, 4, 5, 6],
  ];
  const ox = 28,
    oy = 14,
    cellW = 32,
    cellH = 16,
    gap = 2;

  const toOp = (v: number) => {
    if (v >= 9) return 0.9;
    if (v >= 7) return 0.65;
    if (v >= 5) return 0.4;
    if (v >= 3) return 0.2;
    return 0.08;
  };

  return (
    <svg viewBox="0 0 280 140" className="w-full h-auto">
      {grid.map((row, ri) =>
        row.map((v, ci) => (
          <rect
            key={`${ri}-${ci}`}
            x={ox + ci * (cellW + gap)}
            y={oy + ri * (cellH + gap)}
            width={cellW}
            height={cellH}
            rx="2"
            fill={P.solid}
            opacity={toOp(v)}
          />
        )),
      )}
      {dias.map((d, i) => (
        <text
          key={i}
          x={ox + i * (cellW + gap) + cellW / 2}
          y={oy - 3}
          textAnchor="middle"
          fill="rgba(255,255,255,0.45)"
          fontSize="6"
          fontFamily="sans-serif"
        >
          {d}
        </text>
      ))}
      {horas.map((h, i) => (
        <text
          key={i}
          x={ox - 4}
          y={oy + i * (cellH + gap) + cellH / 2 + 1}
          textAnchor="end"
          fill="rgba(255,255,255,0.35)"
          fontSize="5.5"
          fontFamily="sans-serif"
          dominantBaseline="middle"
        >
          {h}
        </text>
      ))}
      {/* Destaque pico */}
      <rect
        x={ox + 6 * (cellW + gap) - 1}
        y={oy + 4 * (cellH + gap) - 1}
        width={cellW + 2}
        height={cellH + 2}
        rx="3"
        fill="none"
        stroke={P.lighter}
        strokeWidth="1.2"
      />
      <text
        x={ox + 7 * (cellW + gap) - 10}
        y={oy + 6 * (cellH + gap) + 10}
        textAnchor="end"
        fill="rgba(255,255,255,0.3)"
        fontSize="5.5"
        fontFamily="sans-serif"
      >
        maior intensidade = maior conversao
      </text>
    </svg>
  );
};

/* 10. Cohort Recompra */
export const ChartEcRecompra = () => {
  const data = [
    { dia: 0, pct: 0 },
    { dia: 15, pct: 8 },
    { dia: 30, pct: 15 },
    { dia: 45, pct: 18 },
    { dia: 60, pct: 22 },
    { dia: 90, pct: 28 },
  ];
  const ox = 28,
    oy = 10,
    w = 215,
    h = 90;
  const maxPct = 35,
    meta = 30;

  const toX = (d: number) => ox + (d / 90) * w;
  const toY = (p: number) => oy + h - (p / maxPct) * h;
  const pts = data.map((d) => `${toX(d.dia)},${toY(d.pct)}`).join(' ');
  const area = `${toX(0)},${oy + h} ${pts} ${toX(90)},${oy + h}`;

  return (
    <svg viewBox="0 0 280 140" className="w-full h-auto">
      <defs>
        <linearGradient id="ecRcG" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={P.solid} stopOpacity="0.35" />
          <stop offset="100%" stopColor={P.solid} stopOpacity="0.03" />
        </linearGradient>
      </defs>
      <polygon points={area} fill="url(#ecRcG)" />
      <polyline points={pts} fill="none" stroke={P.light} strokeWidth="2" strokeLinejoin="round" />
      {/* Meta */}
      <line
        x1={ox}
        y1={toY(meta)}
        x2={ox + w}
        y2={toY(meta)}
        stroke="rgba(255,255,255,0.15)"
        strokeWidth="0.7"
        strokeDasharray="4,3"
      />
      <text
        x={ox + w}
        y={toY(meta) - 4}
        textAnchor="end"
        fill="rgba(255,255,255,0.35)"
        fontSize="6"
        fontFamily="sans-serif"
      >
        meta 30%
      </text>
      {data.map((d, i) => (
        <g key={i}>
          <circle cx={toX(d.dia)} cy={toY(d.pct)} r="2.5" fill={P.solid} />
          {d.pct > 0 && (
            <text
              x={toX(d.dia)}
              y={toY(d.pct) - 6}
              textAnchor="middle"
              fill="rgba(255,255,255,0.8)"
              fontSize="6.5"
              fontWeight="600"
              fontFamily="sans-serif"
            >
              {d.pct}%
            </text>
          )}
        </g>
      ))}
      {data.map((d, i) => (
        <text
          key={i}
          x={toX(d.dia)}
          y={oy + h + 12}
          textAnchor="middle"
          fill="rgba(255,255,255,0.35)"
          fontSize="5.5"
          fontFamily="sans-serif"
        >
          {d.dia}d
        </text>
      ))}
      <text x={ox - 4} y={oy + 4} textAnchor="end" fill="rgba(255,255,255,0.25)" fontSize="5" fontFamily="sans-serif">
        %
      </text>
      {/* Destaque dia 15 */}
      <line
        x1={toX(15)}
        y1={toY(8) + 4}
        x2={toX(15)}
        y2={oy + h}
        stroke={P.light}
        strokeWidth="0.5"
        strokeDasharray="2,2"
        opacity="0.3"
      />
      <text
        x={toX(15)}
        y={oy + h + 22}
        textAnchor="middle"
        fill={P.light}
        fontSize="5.5"
        fontWeight="600"
        fontFamily="sans-serif"
      >
        email recompra
      </text>
    </svg>
  );
};

/* 11. Frete — 3 cenarios barras duplas */
export const ChartEcFrete = () => {
  const cenarios = [
    { label: ['Frete', 'cobrado'], ticket: 112, conv: 1.8, op: 0.35 },
    { label: ['Gratis', '>R$200'], ticket: 168, conv: 2.3, op: 0.55 },
    { label: ['Gratis', '>R$150'], ticket: 152, conv: 2.8, op: 0.85 },
  ];
  const ox = 22,
    oy = 20,
    groupW = 75,
    gapG = 16;
  const barW = 28,
    maxH = 75;
  const maxTicket = 200,
    maxConv = 3.5;

  return (
    <svg viewBox="0 0 280 140" className="w-full h-auto">
      {cenarios.map((c, i) => {
        const gx = ox + i * (groupW + gapG);
        const th = (c.ticket / maxTicket) * maxH;
        const ch = (c.conv / maxConv) * maxH;
        const by = oy + maxH + 5;
        const isBest = i === 2;
        return (
          <g key={i}>
            <rect x={gx} y={by - th} width={barW} height={th} rx="2" fill={P.solid} opacity={c.op} />
            <text
              x={gx + barW / 2}
              y={by - th - 4}
              textAnchor="middle"
              fill="rgba(255,255,255,0.75)"
              fontSize="6.5"
              fontWeight="600"
              fontFamily="sans-serif"
            >
              R${c.ticket}
            </text>
            <rect x={gx + barW + 4} y={by - ch} width={barW} height={ch} rx="2" fill={P.light} opacity={c.op} />
            <text
              x={gx + barW + 4 + barW / 2}
              y={by - ch - 4}
              textAnchor="middle"
              fill="rgba(255,255,255,0.75)"
              fontSize="6.5"
              fontWeight="600"
              fontFamily="sans-serif"
            >
              {c.conv}%
            </text>
            {c.label.map((line, li) => (
              <text
                key={li}
                x={gx + barW + 2}
                y={by + 12 + li * 9}
                textAnchor="middle"
                fill="rgba(255,255,255,0.4)"
                fontSize="6"
                fontFamily="sans-serif"
              >
                {line}
              </text>
            ))}
            {isBest && (
              <rect
                x={gx - 3}
                y={by - Math.max(th, ch) - 12}
                width={barW * 2 + 10}
                height={Math.max(th, ch) + 16}
                rx="4"
                fill="none"
                stroke={P.light}
                strokeWidth="0.8"
                strokeDasharray="3,2"
                opacity="0.4"
              />
            )}
          </g>
        );
      })}
      {/* Legenda */}
      {/* Legenda no topo */}
      <g transform="translate(22, 14)">
        <rect x="0" y="0" width="8" height="3" rx="1" fill={P.solid} opacity="0.6" />
        <text x="11" y="3" fill="rgba(255,255,255,0.4)" fontSize="5.5" fontFamily="sans-serif">
          Ticket
        </text>
        <rect x="45" y="0" width="8" height="3" rx="1" fill={P.light} opacity="0.6" />
        <text x="56" y="3" fill="rgba(255,255,255,0.4)" fontSize="5.5" fontFamily="sans-serif">
          Conv.
        </text>
      </g>
    </svg>
  );
};

/* 12. Histograma — Margem sem/com upsell */
export const ChartEcMargem = () => {
  const ox = 28,
    oy = 22,
    w = 230,
    h = 85;
  const semUpsell = [
    { x: -20, y: 10 },
    { x: -10, y: 25 },
    { x: 0, y: 55 },
    { x: 5, y: 45 },
    { x: 10, y: 30 },
    { x: 20, y: 18 },
    { x: 30, y: 10 },
    { x: 40, y: 5 },
    { x: 50, y: 2 },
  ];
  const comUpsell = [
    { x: -20, y: 2 },
    { x: -10, y: 5 },
    { x: 0, y: 10 },
    { x: 10, y: 18 },
    { x: 20, y: 30 },
    { x: 28, y: 48 },
    { x: 35, y: 45 },
    { x: 40, y: 32 },
    { x: 50, y: 15 },
  ];
  const minX = -20,
    maxX = 50,
    maxY = 60;
  const toSX = (v: number) => ox + ((v - minX) / (maxX - minX)) * w;
  const toSY = (v: number) => oy + h - (v / maxY) * h;
  const toPath = (pts: { x: number; y: number }[]) =>
    pts.map((p, i) => `${i === 0 ? 'M' : 'L'}${toSX(p.x)},${toSY(p.y)}`).join(' ');
  const toArea = (pts: { x: number; y: number }[]) =>
    `${toSX(pts[0].x)},${oy + h} ${pts.map((p) => `${toSX(p.x)},${toSY(p.y)}`).join(' ')} ${toSX(pts[pts.length - 1].x)},${oy + h}`;

  return (
    <svg viewBox="0 0 280 140" className="w-full h-auto">
      <defs>
        <linearGradient id="ecMS" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={P.solid} stopOpacity="0.2" />
          <stop offset="100%" stopColor={P.solid} stopOpacity="0.02" />
        </linearGradient>
        <linearGradient id="ecMC" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={P.lighter} stopOpacity="0.3" />
          <stop offset="100%" stopColor={P.lighter} stopOpacity="0.03" />
        </linearGradient>
      </defs>
      {/* Zero line */}
      <line x1={toSX(0)} y1={oy} x2={toSX(0)} y2={oy + h} stroke="rgba(255,255,255,0.12)" strokeWidth="0.5" />
      <text
        x={toSX(0)}
        y={oy + h + 10}
        textAnchor="middle"
        fill="rgba(255,255,255,0.35)"
        fontSize="5.5"
        fontFamily="sans-serif"
      >
        R$0
      </text>
      {/* Areas e linhas */}
      <polygon points={toArea(semUpsell)} fill="url(#ecMS)" />
      <polygon points={toArea(comUpsell)} fill="url(#ecMC)" />
      <path d={toPath(semUpsell)} fill="none" stroke={P.solid} strokeWidth="1.5" opacity="0.5" />
      <path d={toPath(comUpsell)} fill="none" stroke={P.lighter} strokeWidth="1.5" opacity="0.8" />
      {/* Eixo X */}
      {[-20, -10, 0, 10, 20, 30, 40, 50].map((v) => (
        <text
          key={v}
          x={toSX(v)}
          y={oy + h + 10}
          textAnchor="middle"
          fill="rgba(255,255,255,0.25)"
          fontSize="5"
          fontFamily="sans-serif"
        >
          {v > 0 ? `+${v}` : v}
        </text>
      ))}
      {/* Legenda */}
      <g transform="translate(180, 24)">
        <line x1="0" y1="0" x2="12" y2="0" stroke={P.solid} strokeWidth="1.5" opacity="0.5" />
        <text x="15" y="3" fill="rgba(255,255,255,0.5)" fontSize="6" fontFamily="sans-serif">
          Sem upsell
        </text>
        <line x1="0" y1="12" x2="12" y2="12" stroke={P.lighter} strokeWidth="1.5" opacity="0.8" />
        <text x="15" y="15" fill="rgba(255,255,255,0.5)" fontSize="6" fontFamily="sans-serif">
          Com upsell
        </text>
      </g>
      <text x={toSX(-10)} y={oy + 4} fill={P.o50} fontSize="6" fontWeight="600" fontFamily="sans-serif">
        60% prejuizo
      </text>
      <text x={toSX(35)} y={oy + 4} fill={P.lighter} fontSize="6" fontWeight="600" fontFamily="sans-serif">
        so 15%
      </text>
    </svg>
  );
};

/* 13. Barras Agrupadas — LTV por Origem */
export const ChartEcLtv = () => {
  const origens = [
    { name: 'Google', aov: 145, ltv: 195, op1: 0.3, op2: 0.5 },
    { name: 'Facebook', aov: 118, ltv: 245, op1: 0.4, op2: 0.65 },
    { name: 'TikTok', aov: 98, ltv: 310, op1: 0.5, op2: 0.9 },
  ];
  const ox = 30,
    oy = 18,
    groupW = 68,
    gapG = 14,
    barW = 26,
    maxH = 82;
  const maxVal = 320;
  const by = oy + maxH + 5;

  return (
    <svg viewBox="0 0 280 140" className="w-full h-auto">
      {origens.map((o, i) => {
        const gx = ox + i * (groupW + gapG);
        const aovH = (o.aov / maxVal) * maxH;
        const ltvH = (o.ltv / maxVal) * maxH;
        const isTiktok = i === 2;
        return (
          <g key={i}>
            <rect x={gx} y={by - aovH} width={barW} height={aovH} rx="2" fill={P.solid} opacity={o.op1} />
            <text
              x={gx + barW / 2}
              y={by - aovH - 4}
              textAnchor="middle"
              fill="rgba(255,255,255,0.65)"
              fontSize="6.5"
              fontWeight="600"
              fontFamily="sans-serif"
            >
              R${o.aov}
            </text>
            <rect x={gx + barW + 4} y={by - ltvH} width={barW} height={ltvH} rx="2" fill={P.light} opacity={o.op2} />
            <text
              x={gx + barW + 4 + barW / 2}
              y={by - ltvH - 4}
              textAnchor="middle"
              fill="rgba(255,255,255,0.85)"
              fontSize="6.5"
              fontWeight="700"
              fontFamily="sans-serif"
            >
              R${o.ltv}
            </text>
            <text
              x={gx + barW + 2}
              y={by + 12}
              textAnchor="middle"
              fill="rgba(255,255,255,0.5)"
              fontSize="7"
              fontFamily="sans-serif"
            >
              {o.name}
            </text>
            {isTiktok && (
              <rect
                x={gx - 3}
                y={by - ltvH - 12}
                width={barW * 2 + 10}
                height={ltvH + 16}
                rx="4"
                fill="none"
                stroke={P.light}
                strokeWidth="0.8"
                strokeDasharray="3,2"
                opacity="0.4"
              />
            )}
          </g>
        );
      })}
      {/* Legenda no topo */}
      <g transform="translate(30, 12)">
        <rect x="0" y="0" width="8" height="3" rx="1" fill={P.solid} opacity="0.4" />
        <text x="11" y="3" fill="rgba(255,255,255,0.4)" fontSize="5.5" fontFamily="sans-serif">
          AOV
        </text>
        <rect x="40" y="0" width="8" height="3" rx="1" fill={P.light} opacity="0.7" />
        <text x="51" y="3" fill="rgba(255,255,255,0.4)" fontSize="5.5" fontFamily="sans-serif">
          LTV 90d
        </text>
      </g>
    </svg>
  );
};

/* 14. Retargeting vs Trafego Frio — dual gauge ROAS */
export const ChartEcRetarget = () => {
  const r = 38;
  const sw = 8;
  const maxRoas = 12;
  const frioRoas = 2.0,
    retargetRoas = 11.3;

  // Gauge: arco de 240 graus (de 150° a -60°, sentido horario)
  const totalAngle = (240 * Math.PI) / 180;
  const startA = (150 * Math.PI) / 180;

  const arc = (cx: number, cy: number, pct: number) => {
    const endA = startA - pct * totalAngle;
    const x1 = cx + r * Math.cos(startA);
    const y1 = cy - r * Math.sin(startA);
    const x2 = cx + r * Math.cos(endA);
    const y2 = cy - r * Math.sin(endA);
    const large = pct * totalAngle > Math.PI ? 1 : 0;
    return `M${x1},${y1} A${r},${r} 0 ${large} 1 ${x2},${y2}`;
  };

  const cx1 = 78,
    cx2 = 202,
    cy = 62;

  return (
    <svg viewBox="0 0 280 140" className="w-full h-auto">
      {/* === Gauge Frio === */}
      {/* Trilho */}
      <path d={arc(cx1, cy, 1)} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth={sw} strokeLinecap="round" />
      {/* Preenchido */}
      <path
        d={arc(cx1, cy, frioRoas / maxRoas)}
        fill="none"
        stroke={P.solid}
        strokeWidth={sw}
        strokeLinecap="round"
        opacity="0.3"
      />
      {/* Valor central */}
      <text
        x={cx1}
        y={cy - 4}
        textAnchor="middle"
        fill="rgba(255,255,255,0.5)"
        fontSize="18"
        fontWeight="800"
        fontFamily="sans-serif"
      >
        2.0x
      </text>
      <text x={cx1} y={cy + 9} textAnchor="middle" fill="rgba(255,255,255,0.3)" fontSize="7" fontFamily="sans-serif">
        ROAS
      </text>
      {/* Label */}
      <text
        x={cx1}
        y={cy + r + 16}
        textAnchor="middle"
        fill="rgba(255,255,255,0.4)"
        fontSize="8"
        fontWeight="600"
        fontFamily="sans-serif"
      >
        Trafego Frio
      </text>
      {/* Sub-metricas */}
      <text
        x={cx1 - 22}
        y={cy + r + 28}
        textAnchor="middle"
        fill="rgba(255,255,255,0.3)"
        fontSize="6"
        fontFamily="sans-serif"
      >
        Conv 2.1%
      </text>
      <text
        x={cx1 + 22}
        y={cy + r + 28}
        textAnchor="middle"
        fill="rgba(255,255,255,0.3)"
        fontSize="6"
        fontFamily="sans-serif"
      >
        CPA R$62
      </text>

      {/* === Gauge Retarget === */}
      {/* Trilho */}
      <path d={arc(cx2, cy, 1)} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth={sw} strokeLinecap="round" />
      {/* Preenchido */}
      <path
        d={arc(cx2, cy, retargetRoas / maxRoas)}
        fill="none"
        stroke={P.solid}
        strokeWidth={sw}
        strokeLinecap="round"
        opacity="0.85"
      />
      {/* Glow sutil */}
      <path
        d={arc(cx2, cy, retargetRoas / maxRoas)}
        fill="none"
        stroke={P.light}
        strokeWidth={sw + 4}
        strokeLinecap="round"
        opacity="0.08"
      />
      {/* Valor central */}
      <text
        x={cx2}
        y={cy - 4}
        textAnchor="middle"
        fill={P.lighter}
        fontSize="18"
        fontWeight="800"
        fontFamily="sans-serif"
      >
        11.3x
      </text>
      <text x={cx2} y={cy + 9} textAnchor="middle" fill="rgba(255,255,255,0.5)" fontSize="7" fontFamily="sans-serif">
        ROAS
      </text>
      {/* Label */}
      <text
        x={cx2}
        y={cy + r + 16}
        textAnchor="middle"
        fill={P.lighter}
        fontSize="8"
        fontWeight="600"
        fontFamily="sans-serif"
      >
        Retargeting
      </text>
      {/* Sub-metricas */}
      <text
        x={cx2 - 22}
        y={cy + r + 28}
        textAnchor="middle"
        fill="rgba(255,255,255,0.45)"
        fontSize="6"
        fontFamily="sans-serif"
      >
        Conv 12.4%
      </text>
      <text
        x={cx2 + 22}
        y={cy + r + 28}
        textAnchor="middle"
        fill="rgba(255,255,255,0.45)"
        fontSize="6"
        fontFamily="sans-serif"
      >
        CPA R$11
      </text>

      {/* Seta central com multiplicador */}
      <text
        x={140}
        y={cy - 2}
        textAnchor="middle"
        fill={P.lighter}
        fontSize="12"
        fontWeight="800"
        fontFamily="sans-serif"
      >
        5.7x
      </text>
      <text x={140} y={cy + 8} textAnchor="middle" fill="rgba(255,255,255,0.25)" fontSize="6" fontFamily="sans-serif">
        melhor
      </text>
      <line x1={120} y1={cy + 1} x2={126} y2={cy + 1} stroke={P.light} strokeWidth="0.5" opacity="0.3" />
      <line x1={154} y1={cy + 1} x2={160} y2={cy + 1} stroke={P.light} strokeWidth="0.5" opacity="0.3" />
    </svg>
  );
};
