/* ============================================================
   Charts SVG para Advocacia (Escritorios de Advocacia)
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

/* 1. Waterfall — Anatomia do Honorario
   Conteudo: titulo(nao tem), barras oy=12..oy+h=107, val labels -3 acima, labels +10 abaixo,
   insight +22 abaixo = 129. Total ~3..129 = 126. Center = (140-126)/2 = 7 -> oy=12 ok */
export const ChartAdvAnatomia = () => {
  const items = [
    { label: 'Honor.', val: 15, cum: 0, op: 0.9 },
    { label: 'Impostos', val: -3.5, cum: 15, op: 0.7 },
    { label: 'Aluguel', val: -2.8, cum: 11.5, op: 0.6 },
    { label: 'Pessoal', val: -2.5, cum: 8.7, op: 0.5 },
    { label: 'Sistemas', val: -1.5, cum: 6.2, op: 0.4 },
    { label: 'Market.', val: -1.2, cum: 4.7, op: 0.35 },
    { label: 'Custas', val: -1, cum: 3.5, op: 0.3 },
    { label: 'Sobra', val: 2.5, cum: 0, op: 0.95 },
  ];
  const ox = 8,
    oy = 12,
    w = 264,
    h = 95;
  const bw = w / items.length - 4;
  const scale = h / 15;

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
              {isFirst || isLast ? `R$${it.val}k` : `-R$${Math.abs(it.val)}k`}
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
        83% consumido — sobram R$2.5k (17%)
      </text>
    </svg>
  );
};

/* 2. Funil 4 etapas — Conversao juridica
   4 stages: 28h + 3gap = 31 cada. Total height = 4*28 + 3*3 = 121.
   + footer label. Conteudo: sy..sy+121+footer.
   sy=10, stages end=10+121=131, footer=131+8=139. Total ~10..139=129. Center=(140-129)/2=5.5 -> sy=10 ok
   Ajustei stageH para 27 e footer y para 135 para caber melhor */
export const ChartAdvFunil = () => {
  const stages = [
    { label: 'Consulta', pct: '100%' },
    { label: 'Proposta', pct: '42%' },
    { label: 'Contrato', pct: '18%' },
    { label: 'Pag. Integral', pct: '12%' },
  ];
  const cx = 140,
    sy = 8,
    stageH = 27,
    gap = 3;
  const widths = [260, 170, 100, 55];
  const opacities = [0.2, 0.35, 0.55, 0.85];

  return (
    <svg viewBox="0 0 280 140" className="w-full h-auto">
      <defs>
        {widths.map((_, i) => (
          <linearGradient key={i} id={`advFg${i}`} x1="0" y1="0" x2="1" y2="0">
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
              fill={`url(#advFg${i})`}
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
      <text
        x={140}
        y={sy + 4 * stageH + 3 * gap + 10}
        textAnchor="middle"
        fill="rgba(255,255,255,0.35)"
        fontSize="6"
        fontFamily="sans-serif"
      >
        88% desistem antes do contrato
      </text>
    </svg>
  );
};

/* 3. Barras horizontais — Tempo medio por area
   Titulo y=10, barras oy=16..oy+h=112, labels ate oy+h+12=124, insight y=134.
   Conteudo ~10..134=124. Center=(140-124)/2=8 -> oy=16 ajusta */
export const ChartAdvTempo = () => {
  const areas = [
    { label: 'Tributario', meses: 24, op: 0.85 },
    { label: 'Criminal', meses: 18, op: 0.65 },
    { label: 'Civil', meses: 14, op: 0.5 },
    { label: 'Trabalhista', meses: 8, op: 0.35 },
  ];
  const ox = 65,
    oy = 16,
    w = 195,
    h = 96;
  const barH = 18,
    gap = (h - barH * areas.length) / (areas.length - 1);
  const maxVal = 24;

  return (
    <svg viewBox="0 0 280 140" className="w-full h-auto">
      <text
        x={140}
        y={10}
        textAnchor="middle"
        fill="rgba(255,255,255,0.5)"
        fontSize="7"
        fontWeight="600"
        fontFamily="sans-serif"
      >
        Tempo medio por area (meses)
      </text>
      {areas.map((a, i) => {
        const y = oy + i * (barH + gap);
        const barW = (a.meses / maxVal) * w;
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
              {a.label}
            </text>
            <rect x={ox} y={y} width={barW} height={barH} rx="3" fill={P.solid} opacity={a.op} />
            <text
              x={ox + barW - 4}
              y={y + barH / 2 + 1}
              textAnchor="end"
              fill="rgba(255,255,255,0.9)"
              fontSize="8"
              fontWeight="700"
              fontFamily="sans-serif"
              dominantBaseline="middle"
            >
              {a.meses}m
            </text>
          </g>
        );
      })}
      <text x={140} y={134} textAnchor="middle" fill="rgba(255,255,255,0.3)" fontSize="6" fontFamily="sans-serif">
        Dinheiro preso de 8 a 24 meses
      </text>
    </svg>
  );
};

/* 4. Before/After — Avulso vs Contrato mensal (LTV)
   Barras: oy=14..oy+maxH=99, val labels -4 acima=~6, bottom labels +12=111, insight y=132.
   Conteudo ~6..132=126. Center=(140-126)/2=7 -> oy=14 ok */
export const ChartAdvTicket = () => {
  const maxH = 85;
  const avulsoVal = 3.5,
    mensalVal = 2.8,
    ltvVal = 33.6;
  const scale = maxH / ltvVal;
  const avH = avulsoVal * scale;
  const mensH = mensalVal * scale;
  const ltvH = ltvVal * scale;
  const oy = 14,
    barW = 50;

  return (
    <svg viewBox="0 0 280 140" className="w-full h-auto">
      {/* Avulso */}
      <rect x={40} y={oy + maxH - avH} width={barW} height={avH} rx="3" fill={P.solid} opacity={0.35} />
      <text
        x={65}
        y={oy + maxH - avH - 4}
        textAnchor="middle"
        fill="rgba(255,255,255,0.7)"
        fontSize="8"
        fontWeight="600"
        fontFamily="sans-serif"
      >
        R$3.5k
      </text>
      <text
        x={65}
        y={oy + maxH + 12}
        textAnchor="middle"
        fill="rgba(255,255,255,0.45)"
        fontSize="6.5"
        fontFamily="sans-serif"
      >
        Avulso
      </text>

      {/* Seta */}
      <text
        x={125}
        y={oy + maxH / 2 + 6}
        textAnchor="middle"
        fill="rgba(255,255,255,0.3)"
        fontSize="14"
        fontFamily="sans-serif"
      >
        {'\u2192'}
      </text>

      {/* Contrato mensal - barra pequena do mensal */}
      <rect x={155} y={oy + maxH - mensH} width={barW} height={mensH} rx="3" fill={P.solid} opacity={0.5} />
      <text
        x={180}
        y={oy + maxH - mensH - 4}
        textAnchor="middle"
        fill="rgba(255,255,255,0.6)"
        fontSize="7"
        fontWeight="500"
        fontFamily="sans-serif"
      >
        R$2.8k/mes
      </text>
      <text
        x={180}
        y={oy + maxH + 12}
        textAnchor="middle"
        fill="rgba(255,255,255,0.45)"
        fontSize="6.5"
        fontFamily="sans-serif"
      >
        Mensal
      </text>

      {/* LTV */}
      <rect x={220} y={oy + maxH - ltvH} width={barW} height={ltvH} rx="3" fill={P.solid} opacity={0.9} />
      <text
        x={245}
        y={oy + maxH - ltvH - 4}
        textAnchor="middle"
        fill="rgba(255,255,255,0.95)"
        fontSize="8"
        fontWeight="700"
        fontFamily="sans-serif"
      >
        R$33.6k
      </text>
      <text
        x={245}
        y={oy + maxH + 12}
        textAnchor="middle"
        fill="rgba(255,255,255,0.45)"
        fontSize="6.5"
        fontFamily="sans-serif"
      >
        LTV/ano
      </text>

      <text x={140} y={134} textAnchor="middle" fill={P.light} fontSize="7" fontWeight="700" fontFamily="sans-serif">
        LTV 9.6x maior com contrato mensal
      </text>
    </svg>
  );
};

/* 5. Dual gauge — Taxa de exito
   FIX: large-arc flag corrigido (pct >= 1 para background, 0 para foreground)
   Gauges: cy=70, r=38 -> arco y=32..70. Textos dentro y=64,77. Centro: y=52,63. Footer y=126.
   Conteudo ~32..126=94. Center=(140-94)/2=23. Mover cy para 23+38=61. Ajustado cy=62. */
export const ChartAdvExito = () => {
  const r = 38;
  const cx1 = 80,
    cx2 = 200,
    cy = 62;
  const startAngle = Math.PI;
  const trab = 0.72,
    trib = 0.45;

  const arc = (pctVal: number) => {
    /* Para gauge semicircular (PI a 2*PI), o arco desejado vai "por cima".
       Quando pct < 1, o arco por cima e sempre o MENOR arco -> large=0.
       Quando pct = 1, precisamos do semicirculo completo -> large=1. */
    const large = pctVal >= 1 ? 1 : 0;
    return large;
  };

  const arcPath = (cx: number, pct: number) => {
    const endAngle = Math.PI + pct * Math.PI;
    const x1 = cx + r * Math.cos(startAngle);
    const y1 = cy + r * Math.sin(startAngle);
    const x2 = cx + r * Math.cos(endAngle);
    const y2 = cy + r * Math.sin(endAngle);
    const large = arc(pct);
    return `M ${x1} ${y1} A ${r} ${r} 0 ${large} 1 ${x2} ${y2}`;
  };

  return (
    <svg viewBox="0 0 280 140" className="w-full h-auto">
      {/* Trilha esquerda */}
      <path d={arcPath(cx1, 1)} fill="none" stroke={P.solid} strokeWidth="8" opacity={0.12} strokeLinecap="round" />
      <path d={arcPath(cx1, trab)} fill="none" stroke={P.solid} strokeWidth="8" opacity={0.8} strokeLinecap="round" />
      <text
        x={cx1}
        y={cy - 6}
        textAnchor="middle"
        fill="rgba(255,255,255,0.95)"
        fontSize="14"
        fontWeight="700"
        fontFamily="sans-serif"
      >
        72%
      </text>
      <text x={cx1} y={cy + 7} textAnchor="middle" fill="rgba(255,255,255,0.5)" fontSize="7" fontFamily="sans-serif">
        Trabalhista
      </text>

      {/* Trilha direita */}
      <path d={arcPath(cx2, 1)} fill="none" stroke={P.solid} strokeWidth="8" opacity={0.12} strokeLinecap="round" />
      <path d={arcPath(cx2, trib)} fill="none" stroke={P.solid} strokeWidth="8" opacity={0.5} strokeLinecap="round" />
      <text
        x={cx2}
        y={cy - 6}
        textAnchor="middle"
        fill="rgba(255,255,255,0.8)"
        fontSize="14"
        fontWeight="700"
        fontFamily="sans-serif"
      >
        45%
      </text>
      <text x={cx2} y={cy + 7} textAnchor="middle" fill="rgba(255,255,255,0.5)" fontSize="7" fontFamily="sans-serif">
        Tributario
      </text>

      {/* Centro - diferenca */}
      <text
        x={140}
        y={cy - 8}
        textAnchor="middle"
        fill={P.light}
        fontSize="10"
        fontWeight="700"
        fontFamily="sans-serif"
      >
        +27pp
      </text>
      <text x={140} y={cy + 3} textAnchor="middle" fill="rgba(255,255,255,0.3)" fontSize="6" fontFamily="sans-serif">
        diferenca
      </text>

      <text x={140} y={126} textAnchor="middle" fill="rgba(255,255,255,0.35)" fontSize="6" fontFamily="sans-serif">
        Taxa de exito por area juridica
      </text>
    </svg>
  );
};

/* 6. Barras horizontais — Inadimplencia por tipo de cliente
   Titulo y=10, barras oy=16..oy+h=112, footer y=132.
   Conteudo ~10..132=122. Center=(140-122)/2=9 -> oy=16 */
export const ChartAdvInadimplencia = () => {
  const tipos = [
    { label: 'PF', pct: 32, op: 0.85 },
    { label: 'MEI', pct: 25, op: 0.65 },
    { label: 'PME', pct: 15, op: 0.45 },
    { label: 'Grande Emp.', pct: 5, op: 0.3 },
  ];
  const ox = 72,
    oy = 16,
    w = 185,
    h = 96;
  const barH = 18,
    gap = (h - barH * tipos.length) / (tipos.length - 1);
  const maxVal = 35;

  return (
    <svg viewBox="0 0 280 140" className="w-full h-auto">
      <text
        x={140}
        y={10}
        textAnchor="middle"
        fill="rgba(255,255,255,0.5)"
        fontSize="7"
        fontWeight="600"
        fontFamily="sans-serif"
      >
        Inadimplencia por tipo de cliente
      </text>
      {tipos.map((t, i) => {
        const y = oy + i * (barH + gap);
        const barW = (t.pct / maxVal) * w;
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
              {t.label}
            </text>
            <rect x={ox} y={y} width={barW} height={barH} rx="3" fill={P.solid} opacity={t.op} />
            <text
              x={ox + barW + 5}
              y={y + barH / 2 + 1}
              textAnchor="start"
              fill="rgba(255,255,255,0.8)"
              fontSize="8"
              fontWeight="700"
              fontFamily="sans-serif"
              dominantBaseline="middle"
            >
              {t.pct}%
            </text>
          </g>
        );
      })}
      <text x={140} y={132} textAnchor="middle" fill="rgba(255,255,255,0.3)" fontSize="6" fontFamily="sans-serif">
        PF inadimple 6.4x mais que grandes empresas
      </text>
    </svg>
  );
};

/* 7. Barras verticais — Captacao de clientes
   Barras: oy=10..oy+h=100, val labels -4=~6, bottom labels +11=111, insight +24=124.
   Conteudo ~6..124=118. Center=(140-118)/2=11 -> oy=11. Ajustado oy=11 */
export const ChartAdvCaptacao = () => {
  const canais = [
    { label: 'Indicacao', pct: 45, op: 0.85 },
    { label: 'Google', pct: 22, op: 0.6 },
    { label: 'OAB', pct: 12, op: 0.45 },
    { label: 'Instagram', pct: 8, op: 0.3 },
    { label: 'Outros', pct: 13, op: 0.35 },
  ];
  const ox = 18,
    oy = 11,
    w = 250,
    h = 90;
  const barW = w / canais.length - 8;
  const maxVal = 50;

  return (
    <svg viewBox="0 0 280 140" className="w-full h-auto">
      <line x1={ox} y1={oy + h} x2={ox + w} y2={oy + h} stroke="rgba(255,255,255,0.08)" strokeWidth="0.5" />
      {canais.map((c, i) => {
        const x = ox + i * (barW + 8) + 4;
        const barH = (c.pct / maxVal) * h;
        const barY = oy + h - barH;
        return (
          <g key={i}>
            <rect x={x} y={barY} width={barW} height={barH} rx="2" fill={P.solid} opacity={c.op} />
            <text
              x={x + barW / 2}
              y={barY - 4}
              textAnchor="middle"
              fill="rgba(255,255,255,0.85)"
              fontSize="7.5"
              fontWeight="700"
              fontFamily="sans-serif"
            >
              {c.pct}%
            </text>
            <text
              x={x + barW / 2}
              y={oy + h + 11}
              textAnchor="middle"
              fill="rgba(255,255,255,0.45)"
              fontSize="5.5"
              fontFamily="sans-serif"
            >
              {c.label}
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
        45% por indicacao — depende da reputacao
      </text>
    </svg>
  );
};

/* 8. Stacked bar / Heatmap — Alocacao de horas
   Titulo y=10, barra oy=18..18+32=50, legenda 50+14=64..72, insight y=82,
   heatmap y=90..90+4*5+4=114. Total ~10..114=104. Center=(140-104)/2=18 -> offset ~10. ok
   Reducao do heatmap para 4 rows (seg-qui) x 8 cols, menor spacing */
export const ChartAdvHoras = () => {
  const blocos = [
    { label: 'Produtivas', pct: 55, op: 0.85 },
    { label: 'Administrativo', pct: 25, op: 0.55 },
    { label: 'Comercial', pct: 12, op: 0.35 },
    { label: 'Ocioso', pct: 8, op: 0.15 },
  ];
  const ox = 14,
    oy = 18,
    totalW = 252,
    barH = 32;
  let cumX = ox;

  return (
    <svg viewBox="0 0 280 140" className="w-full h-auto">
      <text
        x={140}
        y={10}
        textAnchor="middle"
        fill="rgba(255,255,255,0.5)"
        fontSize="7"
        fontWeight="600"
        fontFamily="sans-serif"
      >
        Alocacao de horas do advogado
      </text>

      {/* Barra empilhada horizontal */}
      {blocos.map((b, i) => {
        const segW = (b.pct / 100) * totalW;
        const x = cumX;
        cumX += segW;
        return (
          <g key={i}>
            <rect x={x} y={oy} width={segW} height={barH} rx={i === 0 ? 4 : 0} fill={P.solid} opacity={b.op} />
            {segW > 30 && (
              <text
                x={x + segW / 2}
                y={oy + barH / 2 + 1}
                textAnchor="middle"
                fill="rgba(255,255,255,0.9)"
                fontSize="8"
                fontWeight="700"
                fontFamily="sans-serif"
                dominantBaseline="middle"
              >
                {b.pct}%
              </text>
            )}
          </g>
        );
      })}

      {/* Legenda */}
      {blocos.map((b, i) => {
        const lx = 14 + i * 68;
        const ly = oy + barH + 12;
        return (
          <g key={i}>
            <rect x={lx} y={ly} width={8} height={8} rx="2" fill={P.solid} opacity={b.op} />
            <text x={lx + 12} y={ly + 7} fill="rgba(255,255,255,0.55)" fontSize="6" fontFamily="sans-serif">
              {b.label}
            </text>
          </g>
        );
      })}

      {/* Insight */}
      <text
        x={140}
        y={oy + barH + 36}
        textAnchor="middle"
        fill={P.light}
        fontSize="7"
        fontWeight="700"
        fontFamily="sans-serif"
      >
        Apenas 55% do tempo gera receita
      </text>

      {/* Heatmap visual - grade semanal */}
      <g>
        {[0, 1, 2, 3, 4].map((d) =>
          [0, 1, 2, 3, 4, 5, 6, 7].map((h) => {
            const prod = d < 4 && h < 5 ? 0.6 + Math.random() * 0.3 : 0.1 + Math.random() * 0.15;
            return (
              <rect
                key={`${d}-${h}`}
                x={62 + h * 20}
                y={oy + barH + 46 + d * 6}
                width={18}
                height={4}
                rx="1"
                fill={P.solid}
                opacity={prod}
              />
            );
          }),
        )}
      </g>
    </svg>
  );
};

/* 9. Cohort ascendente — Recorrencia
   Conteudo: meta label ~toY(60)-3, area oy=14..oy+h=102, x labels +10=112, insight +22=124.
   Min Y: toY(65)=14+88-(65/65)*88=14. Max Y: 124. Content=110. Center=(140-110)/2=15 -> oy=15 */
export const ChartAdvRecorrencia = () => {
  const points = [
    { label: '0m', pct: 0 },
    { label: '3m', pct: 15 },
    { label: '6m', pct: 28 },
    { label: '12m', pct: 38 },
    { label: '18m', pct: 45 },
    { label: '24m', pct: 52 },
  ];
  const ox = 14,
    oy = 15,
    w = 252,
    h = 86;
  const maxPct = 65;
  const meta = 60;

  const toX = (i: number) => ox + (i / (points.length - 1)) * w;
  const toY = (pct: number) => oy + h - (pct / maxPct) * h;

  const linePath = points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${toX(i)} ${toY(p.pct)}`).join(' ');
  const areaPath = linePath + ` L ${toX(points.length - 1)} ${oy + h} L ${toX(0)} ${oy + h} Z`;

  return (
    <svg viewBox="0 0 280 140" className="w-full h-auto">
      {/* Linha meta */}
      <line
        x1={ox}
        y1={toY(meta)}
        x2={ox + w}
        y2={toY(meta)}
        stroke={P.solid}
        strokeWidth="0.5"
        strokeDasharray="3,2"
        opacity={0.3}
      />
      <text
        x={ox + w - 2}
        y={toY(meta) - 3}
        textAnchor="end"
        fill="rgba(255,255,255,0.4)"
        fontSize="6"
        fontFamily="sans-serif"
      >
        Meta 60%
      </text>

      {/* Area */}
      <path d={areaPath} fill={P.solid} opacity={0.12} />
      {/* Linha */}
      <path d={linePath} fill="none" stroke={P.solid} strokeWidth="1.5" opacity={0.7} />

      {/* Pontos e labels */}
      {points.map((p, i) => (
        <g key={i}>
          <circle cx={toX(i)} cy={toY(p.pct)} r="2.5" fill={P.solid} opacity={0.9} />
          <text
            x={toX(i)}
            y={toY(p.pct) - 6}
            textAnchor="middle"
            fill="rgba(255,255,255,0.8)"
            fontSize="6.5"
            fontWeight="600"
            fontFamily="sans-serif"
          >
            {p.pct}%
          </text>
          <text
            x={toX(i)}
            y={oy + h + 10}
            textAnchor="middle"
            fill="rgba(255,255,255,0.4)"
            fontSize="5.5"
            fontFamily="sans-serif"
          >
            {p.label}
          </text>
        </g>
      ))}

      <line x1={ox} y1={oy + h} x2={ox + w} y2={oy + h} stroke="rgba(255,255,255,0.08)" strokeWidth="0.5" />

      <text
        x={140}
        y={oy + h + 22}
        textAnchor="middle"
        fill={P.light}
        fontSize="7"
        fontWeight="700"
        fontFamily="sans-serif"
      >
        52% recorrencia em 24 meses — meta 60%
      </text>
    </svg>
  );
};

/* 10. Stacked bars / Cascata — Custo por processo
   Titulo y=10, barras oy=16..oy+h=106, labels y=118, insight y=134.
   Conteudo ~10..134=124. Center=(140-124)/2=8 -> ok com oy=16 */
export const ChartAdvCusto = () => {
  const custos = [
    { label: 'Custas', val: 1.2, op: 0.85 },
    { label: 'Pericias', val: 0.8, op: 0.7 },
    { label: 'Desloc.', val: 0.4, op: 0.55 },
    { label: 'Pesquisa', val: 0.6, op: 0.4 },
    { label: 'Impress.', val: 0.2, op: 0.25 },
  ];
  const total = custos.reduce((s, c) => s + c.val, 0);
  const ox = 30,
    oy = 16,
    barW = 54,
    h = 88;
  const scale = h / (total + 0.5);

  return (
    <svg viewBox="0 0 280 140" className="w-full h-auto">
      <text
        x={140}
        y={10}
        textAnchor="middle"
        fill="rgba(255,255,255,0.5)"
        fontSize="7"
        fontWeight="600"
        fontFamily="sans-serif"
      >
        Custo por processo (R$ mil)
      </text>

      {/* Barra empilhada vertical */}
      {(() => {
        let cumH = 0;
        return custos.map((c, i) => {
          const segH = c.val * scale;
          const y = oy + h - cumH - segH;
          cumH += segH;
          return (
            <g key={i}>
              <rect x={ox} y={y} width={barW} height={segH} fill={P.solid} opacity={c.op} />
              <text
                x={ox + barW + 5}
                y={y + segH / 2 + 1}
                textAnchor="start"
                fill="rgba(255,255,255,0.65)"
                fontSize="6.5"
                fontFamily="sans-serif"
                dominantBaseline="middle"
              >
                {c.label} R${c.val}k
              </text>
            </g>
          );
        });
      })()}

      {/* Chave total */}
      <line
        x1={ox - 6}
        y1={oy + h - total * scale}
        x2={ox - 6}
        y2={oy + h}
        stroke="rgba(255,255,255,0.2)"
        strokeWidth="1"
      />
      <line
        x1={ox - 8}
        y1={oy + h - total * scale}
        x2={ox - 6}
        y2={oy + h - total * scale}
        stroke="rgba(255,255,255,0.2)"
        strokeWidth="1"
      />
      <line x1={ox - 8} y1={oy + h} x2={ox - 6} y2={oy + h} stroke="rgba(255,255,255,0.2)" strokeWidth="1" />

      {/* Comparacao com barra de honorario */}
      <rect x={170} y={oy + h - 15 * scale} width={barW} height={15 * scale} rx="3" fill={P.solid} opacity={0.15} />
      <rect
        x={170}
        y={oy + h - total * scale}
        width={barW}
        height={total * scale}
        rx="3"
        fill={P.solid}
        opacity={0.7}
      />
      <text
        x={197}
        y={oy + h - total * scale - 5}
        textAnchor="middle"
        fill="rgba(255,255,255,0.85)"
        fontSize="8"
        fontWeight="700"
        fontFamily="sans-serif"
      >
        R$3.2k
      </text>
      <text
        x={197}
        y={oy + h + 12}
        textAnchor="middle"
        fill="rgba(255,255,255,0.45)"
        fontSize="6"
        fontFamily="sans-serif"
      >
        Custo vs Honor.
      </text>

      <text x={140} y={134} textAnchor="middle" fill={P.light} fontSize="7" fontWeight="700" fontFamily="sans-serif">
        R$3.2k de custo antes de ganhar
      </text>
    </svg>
  );
};

/* 11. Area line 12 meses — Sazonalidade
   Conteudo: labels acima ~toY(82)-5, area oy=14..oy+h=102, month labels +10=112, insight +22=124.
   Min Y: ~14+88-(82/90)*88 ~14+7.8=21.8, -5=~17. Conteudo ~12..124=112.
   Center=(140-112)/2=14. Ajustado oy=14 */
export const ChartAdvSazonalidade = () => {
  const meses = [
    { m: 'Jan', v: 45 },
    { m: 'Fev', v: 50 },
    { m: 'Mar', v: 82 },
    { m: 'Abr', v: 60 },
    { m: 'Mai', v: 55 },
    { m: 'Jun', v: 48 },
    { m: 'Jul', v: 35 },
    { m: 'Ago', v: 55 },
    { m: 'Set', v: 78 },
    { m: 'Out', v: 58 },
    { m: 'Nov', v: 52 },
    { m: 'Dez', v: 30 },
  ];
  const ox = 8,
    oy = 14,
    w = 264,
    h = 88;
  const maxVal = 90;

  const toX = (i: number) => ox + (i / (meses.length - 1)) * w;
  const toY = (v: number) => oy + h - (v / maxVal) * h;

  const linePath = meses.map((m, i) => `${i === 0 ? 'M' : 'L'} ${toX(i)} ${toY(m.v)}`).join(' ');
  const areaPath = linePath + ` L ${toX(meses.length - 1)} ${oy + h} L ${toX(0)} ${oy + h} Z`;

  return (
    <svg viewBox="0 0 280 140" className="w-full h-auto">
      <defs>
        <linearGradient id="advSazGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={P.solid} stopOpacity={0.35} />
          <stop offset="100%" stopColor={P.solid} stopOpacity={0.02} />
        </linearGradient>
      </defs>

      <line x1={ox} y1={oy + h} x2={ox + w} y2={oy + h} stroke="rgba(255,255,255,0.08)" strokeWidth="0.5" />
      <path d={areaPath} fill="url(#advSazGrad)" />
      <path d={linePath} fill="none" stroke={P.solid} strokeWidth="1.5" opacity={0.8} />

      {/* Pontos e labels de mes */}
      {meses.map((m, i) => (
        <g key={i}>
          {(m.m === 'Mar' || m.m === 'Jul' || m.m === 'Set' || m.m === 'Dez') && (
            <>
              <circle cx={toX(i)} cy={toY(m.v)} r="2.5" fill={P.solid} opacity={0.9} />
              <text
                x={toX(i)}
                y={toY(m.v) - 5}
                textAnchor="middle"
                fill="rgba(255,255,255,0.8)"
                fontSize="6"
                fontWeight="600"
                fontFamily="sans-serif"
              >
                {m.m === 'Mar' || m.m === 'Set' ? 'pico' : 'baixa'}
              </text>
            </>
          )}
          <text
            x={toX(i)}
            y={oy + h + 10}
            textAnchor="middle"
            fill="rgba(255,255,255,0.35)"
            fontSize="5"
            fontFamily="sans-serif"
          >
            {m.m}
          </text>
        </g>
      ))}

      <text
        x={140}
        y={oy + h + 22}
        textAnchor="middle"
        fill={P.light}
        fontSize="6.5"
        fontWeight="700"
        fontFamily="sans-serif"
      >
        Picos em Mar (IRPF) e Set (trabalhista)
      </text>
    </svg>
  );
};

/* 12. Before/After — Contencioso vs Consultoria (margem)
   Barras: oy=12..oy+maxH=97, val labels -5=~7, bottom labels +12=109, insight y=132.
   Conteudo ~7..132=125. Center=(140-125)/2=7.5 -> oy=12 */
export const ChartAdvConsultoria = () => {
  const maxH = 85;
  const contPct = 15,
    consPct = 45;
  const scale = maxH / 50;
  const contH = contPct * scale;
  const consH = consPct * scale;
  const oy = 12,
    barW = 64;

  return (
    <svg viewBox="0 0 280 140" className="w-full h-auto">
      {/* Linha de referencia */}
      <line x1={20} y1={oy + maxH} x2={260} y2={oy + maxH} stroke="rgba(255,255,255,0.08)" strokeWidth="0.5" />

      {/* Contencioso */}
      <rect x={52} y={oy + maxH - contH} width={barW} height={contH} rx="3" fill={P.solid} opacity={0.35} />
      <text
        x={84}
        y={oy + maxH - contH - 5}
        textAnchor="middle"
        fill="rgba(255,255,255,0.7)"
        fontSize="10"
        fontWeight="700"
        fontFamily="sans-serif"
      >
        15%
      </text>
      <text
        x={84}
        y={oy + maxH + 12}
        textAnchor="middle"
        fill="rgba(255,255,255,0.45)"
        fontSize="6.5"
        fontFamily="sans-serif"
      >
        Contencioso
      </text>

      {/* Seta central */}
      <text
        x={140}
        y={oy + maxH / 2 + 8}
        textAnchor="middle"
        fill="rgba(255,255,255,0.3)"
        fontSize="14"
        fontFamily="sans-serif"
      >
        {'\u2192'}
      </text>

      {/* Consultoria */}
      <rect x={164} y={oy + maxH - consH} width={barW} height={consH} rx="3" fill={P.solid} opacity={0.85} />
      <text
        x={196}
        y={oy + maxH - consH - 5}
        textAnchor="middle"
        fill="rgba(255,255,255,0.95)"
        fontSize="10"
        fontWeight="700"
        fontFamily="sans-serif"
      >
        45%
      </text>
      <text
        x={196}
        y={oy + maxH + 12}
        textAnchor="middle"
        fill="rgba(255,255,255,0.45)"
        fontSize="6.5"
        fontFamily="sans-serif"
      >
        Consultoria
      </text>

      <text x={140} y={132} textAnchor="middle" fill={P.light} fontSize="7" fontWeight="700" fontFamily="sans-serif">
        Margem 3x maior na consultoria preventiva
      </text>
    </svg>
  );
};

/* 13. Grouped bars 3 pares — LTV por segmento
   Barras: oy=10..oy+h=98, val labels -3=7, bottom labels +11=109, legenda y=126..132, insight y=132.
   Conteudo ~7..132=125. Center=(140-125)/2=7.5. Legenda e insight no mesmo Y - separar.
   Ajustei legenda para y=124 e insight x=200 y=124 (na mesma linha) */
export const ChartAdvLtv = () => {
  const segs = [
    { label: 'PF', ticket: 3, ltv: 8 },
    { label: 'PME', ticket: 5, ltv: 42 },
    { label: 'Corporativo', ticket: 15, ltv: 180 },
  ];
  const ox = 22,
    oy = 10,
    w = 240,
    h = 88;
  const groupW = w / segs.length;
  const barW = 22;
  const maxVal = 180;
  const scale = h / maxVal;

  return (
    <svg viewBox="0 0 280 140" className="w-full h-auto">
      <line x1={ox} y1={oy + h} x2={ox + w + 10} y2={oy + h} stroke="rgba(255,255,255,0.08)" strokeWidth="0.5" />

      {segs.map((s, i) => {
        const gx = ox + i * groupW + groupW / 2;
        const tickH = s.ticket * scale;
        const ltvH = s.ltv * scale;
        const isHighlight = i === 2;

        return (
          <g key={i}>
            {/* Ticket */}
            <rect
              x={gx - barW - 2}
              y={oy + h - tickH}
              width={barW}
              height={tickH}
              rx="2"
              fill={P.solid}
              opacity={isHighlight ? 0.4 : 0.25}
            />
            <text
              x={gx - barW / 2 - 2}
              y={oy + h - tickH - 3}
              textAnchor="middle"
              fill="rgba(255,255,255,0.6)"
              fontSize="5.5"
              fontWeight="600"
              fontFamily="sans-serif"
            >
              R${s.ticket}k
            </text>

            {/* LTV */}
            <rect
              x={gx + 2}
              y={oy + h - ltvH}
              width={barW}
              height={ltvH}
              rx="2"
              fill={P.solid}
              opacity={isHighlight ? 0.9 : 0.55}
            />
            <text
              x={gx + barW / 2 + 2}
              y={Math.max(oy + h - ltvH - 3, oy + 4)}
              textAnchor="middle"
              fill={isHighlight ? 'rgba(255,255,255,0.95)' : 'rgba(255,255,255,0.75)'}
              fontSize={isHighlight ? '7' : '5.5'}
              fontWeight="700"
              fontFamily="sans-serif"
            >
              {s.ltv >= 100 ? `R$${s.ltv}k` : `R$${s.ltv}k`}
            </text>

            {/* Label */}
            <text
              x={gx}
              y={oy + h + 11}
              textAnchor="middle"
              fill={isHighlight ? 'rgba(255,255,255,0.7)' : 'rgba(255,255,255,0.4)'}
              fontSize="6.5"
              fontWeight={isHighlight ? '600' : '400'}
              fontFamily="sans-serif"
            >
              {s.label}
            </text>
          </g>
        );
      })}

      {/* Legenda */}
      <rect x={10} y={122} width={6} height={6} rx="1" fill={P.solid} opacity={0.3} />
      <text x={19} y={128} fill="rgba(255,255,255,0.4)" fontSize="5.5" fontFamily="sans-serif">
        Ticket
      </text>
      <rect x={50} y={122} width={6} height={6} rx="1" fill={P.solid} opacity={0.8} />
      <text x={59} y={128} fill="rgba(255,255,255,0.4)" fontSize="5.5" fontFamily="sans-serif">
        LTV
      </text>

      <text x={190} y={128} textAnchor="middle" fill={P.light} fontSize="6.5" fontWeight="700" fontFamily="sans-serif">
        Corporativo: LTV 12x o ticket
      </text>
    </svg>
  );
};

/* 14. Dual gauge — Atendimento presencial vs digital
   FIX: large-arc flag corrigido (mesmo fix do chart 5)
   Gauges: cy=62, r=38 -> arco y=24..62. Labels ate cy+14=76. Centro: y=50,63. Footer y=126.
   Conteudo ~24..126=102. Center=(140-102)/2=19. 19+38=57 -> cy=60 */
export const ChartAdvDigital = () => {
  const r = 38;
  const cx1 = 80,
    cx2 = 200,
    cy = 60;
  const startAngle = Math.PI;
  const presMax = 10,
    digMax = 10;
  const presVal = 3.2,
    digVal = 8.5;
  const presPct = presVal / presMax;
  const digPct = digVal / digMax;

  const arcPath = (cx: number, pct: number) => {
    const endAngle = Math.PI + pct * Math.PI;
    const x1 = cx + r * Math.cos(startAngle);
    const y1 = cy + r * Math.sin(startAngle);
    const x2 = cx + r * Math.cos(endAngle);
    const y2 = cy + r * Math.sin(endAngle);
    /* Para gauge semicircular (PI a 2*PI), arco por cima e sempre o menor quando pct < 1 */
    const large = pct >= 1 ? 1 : 0;
    return `M ${x1} ${y1} A ${r} ${r} 0 ${large} 1 ${x2} ${y2}`;
  };

  return (
    <svg viewBox="0 0 280 140" className="w-full h-auto">
      {/* Gauge esquerdo - presencial */}
      <path d={arcPath(cx1, 1)} fill="none" stroke={P.solid} strokeWidth="8" opacity={0.12} strokeLinecap="round" />
      <path
        d={arcPath(cx1, presPct)}
        fill="none"
        stroke={P.solid}
        strokeWidth="8"
        opacity={0.4}
        strokeLinecap="round"
      />
      <text
        x={cx1}
        y={cy - 8}
        textAnchor="middle"
        fill="rgba(255,255,255,0.75)"
        fontSize="12"
        fontWeight="700"
        fontFamily="sans-serif"
      >
        3.2
      </text>
      <text x={cx1} y={cy + 4} textAnchor="middle" fill="rgba(255,255,255,0.45)" fontSize="6" fontFamily="sans-serif">
        clientes/dia
      </text>
      <text x={cx1} y={cy + 14} textAnchor="middle" fill="rgba(255,255,255,0.35)" fontSize="6" fontFamily="sans-serif">
        Presencial
      </text>

      {/* Centro - multiplicador */}
      <text
        x={140}
        y={cy - 12}
        textAnchor="middle"
        fill={P.light}
        fontSize="14"
        fontWeight="800"
        fontFamily="sans-serif"
      >
        2.7x
      </text>
      <text x={140} y={cy + 1} textAnchor="middle" fill="rgba(255,255,255,0.35)" fontSize="6" fontFamily="sans-serif">
        mais eficiente
      </text>

      {/* Gauge direito - digital */}
      <path d={arcPath(cx2, 1)} fill="none" stroke={P.solid} strokeWidth="8" opacity={0.12} strokeLinecap="round" />
      <path
        d={arcPath(cx2, digPct)}
        fill="none"
        stroke={P.solid}
        strokeWidth="8"
        opacity={0.85}
        strokeLinecap="round"
      />
      <text
        x={cx2}
        y={cy - 8}
        textAnchor="middle"
        fill="rgba(255,255,255,0.95)"
        fontSize="12"
        fontWeight="700"
        fontFamily="sans-serif"
      >
        8.5
      </text>
      <text x={cx2} y={cy + 4} textAnchor="middle" fill="rgba(255,255,255,0.45)" fontSize="6" fontFamily="sans-serif">
        clientes/dia
      </text>
      <text x={cx2} y={cy + 14} textAnchor="middle" fill="rgba(255,255,255,0.35)" fontSize="6" fontFamily="sans-serif">
        Digital
      </text>

      <text x={140} y={126} textAnchor="middle" fill="rgba(255,255,255,0.3)" fontSize="6" fontFamily="sans-serif">
        Atendimento digital escala sem custo fixo
      </text>
    </svg>
  );
};
