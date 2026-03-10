/* ============================================================
   Charts SVG para Agencias de Marketing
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

/* 1. Waterfall — Anatomia do Fee */
export const ChartAgAnatomia = () => {
  const items = [
    { label: 'Fee', val: 100, cum: 0, op: 0.9 },
    { label: 'Equipe', val: -35, cum: 100, op: 0.7 },
    { label: 'Ferrament.', val: -20, cum: 65, op: 0.6 },
    { label: 'Impostos', val: -12, cum: 45, op: 0.5 },
    { label: 'Escritorio', val: -8, cum: 33, op: 0.4 },
    { label: 'Prospec.', val: -5, cum: 25, op: 0.35 },
    { label: 'Sobra', val: 20, cum: 0, op: 0.95 },
  ];
  /* contentHeight: valor top ~oy-3 ate oy+h+22 = ~120px. (140-120)/2 = 10 */
  const ox = 8,
    oy = 10,
    w = 264,
    h = 92;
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
              fontSize="6.5"
              fontWeight="600"
              fontFamily="sans-serif"
            >
              {isFirst ? 'R$10k' : isLast ? 'R$2k' : `-R$${(Math.abs(it.val) / 10).toFixed(1)}k`}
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
        80% consumido — sobram 20%
      </text>
    </svg>
  );
};

/* 2. Funil 4 etapas */
export const ChartAgFunil = () => {
  const stages = [
    { label: 'Lead', pct: '100%' },
    { label: 'Reuniao', pct: '35%' },
    { label: 'Proposta', pct: '18%' },
    { label: 'Fechamento', pct: '8%' },
  ];
  /* 4 stages * (26+3) - 3 = 113. Bottom text +10 = 123. (140-123)/2 ~= 8 */
  const cx = 140,
    sy = 8,
    stageH = 26,
    gap = 3;
  const widths = [256, 170, 100, 48];
  const opacities = [0.2, 0.35, 0.55, 0.85];

  return (
    <svg viewBox="0 0 280 140" className="w-full h-auto">
      <defs>
        {widths.map((_, i) => (
          <linearGradient key={i} id={`agFg${i}`} x1="0" y1="0" x2="1" y2="0">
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
              fill={`url(#agFg${i})`}
              stroke="rgba(255,255,255,0.06)"
              strokeWidth="0.5"
            />
            <text
              x={cx - 2}
              y={y + stageH / 2 + 1}
              textAnchor="end"
              fill="rgba(255,255,255,0.8)"
              fontSize="7.5"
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
              fontSize="9.5"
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
        y={sy + 4 * (stageH + gap) + 8}
        textAnchor="middle"
        fill="rgba(255,255,255,0.35)"
        fontSize="6"
        fontFamily="sans-serif"
      >
        92% dos leads nao chegam a proposta
      </text>
    </svg>
  );
};

/* 3. ROAS — Linha dupla com IA vs sem IA */
export const ChartAgRoas = () => {
  const months = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun'];
  const comIA = [2.8, 3.1, 3.5, 3.8, 4.1, 4.5];
  const semIA = [2.8, 2.7, 2.5, 2.4, 2.3, 2.2];
  /* ox=28, w=220 => ultimo ponto 28+220=248. Labels finais x=248+6=254, texto ~280. Ajustar w. */
  const ox = 28,
    oy = 12,
    w = 216,
    h = 88;
  const minV = 2.0,
    maxV = 4.8;
  const scaleX = w / (months.length - 1);
  const scaleY = h / (maxV - minV);
  const toX = (i: number) => ox + i * scaleX;
  const toY = (v: number) => oy + h - (v - minV) * scaleY;
  const pathStr = (data: number[]) => data.map((v, i) => `${i === 0 ? 'M' : 'L'}${toX(i)},${toY(v)}`).join(' ');

  return (
    <svg viewBox="0 0 280 140" className="w-full h-auto">
      {/* Linhas de grade */}
      {[2.0, 3.0, 4.0].map((v) => (
        <line key={v} x1={ox} y1={toY(v)} x2={ox + w} y2={toY(v)} stroke="rgba(255,255,255,0.06)" strokeWidth="0.5" />
      ))}
      {/* Eixo Y labels */}
      {[2.0, 3.0, 4.0].map((v) => (
        <text
          key={v}
          x={ox - 4}
          y={toY(v) + 2}
          textAnchor="end"
          fill="rgba(255,255,255,0.3)"
          fontSize="5.5"
          fontFamily="sans-serif"
        >
          {v.toFixed(1)}
        </text>
      ))}
      {/* Meses no eixo X */}
      {months.map((m, i) => (
        <text
          key={m}
          x={toX(i)}
          y={oy + h + 11}
          textAnchor="middle"
          fill="rgba(255,255,255,0.35)"
          fontSize="5.5"
          fontFamily="sans-serif"
        >
          {m}
        </text>
      ))}
      {/* Linha sem IA — tracejada, menor opacidade */}
      <path
        d={pathStr(semIA)}
        fill="none"
        stroke={P.solid}
        strokeWidth="1.5"
        strokeOpacity="0.35"
        strokeDasharray="4,3"
      />
      {/* Linha com IA — solida, maior opacidade */}
      <path d={pathStr(comIA)} fill="none" stroke={P.solid} strokeWidth="2" strokeOpacity="0.9" />
      {/* Dots finais */}
      <circle cx={toX(5)} cy={toY(4.5)} r="3" fill={P.solid} opacity="0.9" />
      <circle cx={toX(5)} cy={toY(2.2)} r="2.5" fill={P.solid} opacity="0.35" />
      {/* Labels finais */}
      <text
        x={toX(5) + 6}
        y={toY(4.5) + 2}
        fill="rgba(255,255,255,0.9)"
        fontSize="7"
        fontWeight="700"
        fontFamily="sans-serif"
      >
        4.5x
      </text>
      <text
        x={toX(5) + 6}
        y={toY(2.2) + 2}
        fill="rgba(255,255,255,0.4)"
        fontSize="7"
        fontWeight="600"
        fontFamily="sans-serif"
      >
        2.2x
      </text>
      {/* Legenda */}
      <line x1={10} y1={132} x2={22} y2={132} stroke={P.solid} strokeWidth="1.5" strokeOpacity="0.9" />
      <text x={24} y={134} fill="rgba(255,255,255,0.7)" fontSize="5.5" fontFamily="sans-serif">
        Com IA
      </text>
      <line
        x1={60}
        y1={132}
        x2={72}
        y2={132}
        stroke={P.solid}
        strokeWidth="1.5"
        strokeOpacity="0.35"
        strokeDasharray="4,3"
      />
      <text x={74} y={134} fill="rgba(255,255,255,0.45)" fontSize="5.5" fontFamily="sans-serif">
        Sem IA
      </text>
    </svg>
  );
};

/* 4. Churn — Curva de decaimento com area */
export const ChartAgChurn = () => {
  const pts = [
    { m: 1, v: 100 },
    { m: 3, v: 82 },
    { m: 6, v: 65 },
    { m: 9, v: 52 },
    { m: 12, v: 38 },
  ];
  /* Top content: toY(100)-5 label. Bottom: oy+h+22. Need ~120px. (140-120)/2=10. */
  /* "zona critica" text at x=ox+w+2 pode overflow. w=218 => ox+w=248, +2+~45=295 overflow! Reduzir w. */
  const ox = 30,
    oy = 14,
    w = 206,
    h = 88;
  const scaleX = w / 11;
  const scaleY = h / 100;
  const toX = (m: number) => ox + (m - 1) * scaleX;
  const toY = (v: number) => oy + h - v * scaleY;
  const lineD = pts.map((p, i) => `${i === 0 ? 'M' : 'L'}${toX(p.m)},${toY(p.v)}`).join(' ');
  const last = pts[pts.length - 1];
  const areaD = `${lineD} L${toX(last.m)},${oy + h} L${toX(pts[0].m)},${oy + h} Z`;
  const critY = toY(50);

  return (
    <svg viewBox="0 0 280 140" className="w-full h-auto">
      <defs>
        <linearGradient id="agChurnGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={P.solid} stopOpacity="0.3" />
          <stop offset="100%" stopColor={P.solid} stopOpacity="0.02" />
        </linearGradient>
      </defs>
      {/* Linhas de grade */}
      {[100, 75, 50, 25].map((v) => (
        <g key={v}>
          <line x1={ox} y1={toY(v)} x2={ox + w} y2={toY(v)} stroke="rgba(255,255,255,0.06)" strokeWidth="0.5" />
          <text
            x={ox - 4}
            y={toY(v) + 2}
            textAnchor="end"
            fill="rgba(255,255,255,0.3)"
            fontSize="5"
            fontFamily="sans-serif"
          >
            {v}%
          </text>
        </g>
      ))}
      {/* Area preenchida */}
      <path d={areaD} fill="url(#agChurnGrad)" />
      {/* Linha de curva */}
      <path d={lineD} fill="none" stroke={P.solid} strokeWidth="2" strokeOpacity="0.85" strokeLinejoin="round" />
      {/* Linha critica 50% */}
      <line
        x1={ox}
        y1={critY}
        x2={ox + w}
        y2={critY}
        stroke={P.solid}
        strokeWidth="0.8"
        strokeOpacity="0.4"
        strokeDasharray="4,3"
      />
      <text x={ox + w + 3} y={critY + 2} fill="rgba(255,255,255,0.4)" fontSize="5" fontFamily="sans-serif">
        critico
      </text>
      {/* Pontos */}
      {pts.map((p, i) => (
        <g key={i}>
          <circle cx={toX(p.m)} cy={toY(p.v)} r="2.5" fill={P.solid} opacity="0.85" />
          <text
            x={toX(p.m)}
            y={toY(p.v) - 5}
            textAnchor="middle"
            fill="rgba(255,255,255,0.7)"
            fontSize="6"
            fontWeight="600"
            fontFamily="sans-serif"
          >
            {p.v}%
          </text>
        </g>
      ))}
      {/* Meses no eixo X */}
      {pts.map((p, i) => (
        <text
          key={i}
          x={toX(p.m)}
          y={oy + h + 11}
          textAnchor="middle"
          fill="rgba(255,255,255,0.35)"
          fontSize="5.5"
          fontFamily="sans-serif"
        >
          M{p.m}
        </text>
      ))}
      <text
        x={140}
        y={oy + h + 24}
        textAnchor="middle"
        fill={P.light}
        fontSize="6.5"
        fontWeight="700"
        fontFamily="sans-serif"
      >
        62% de perda em 12 meses
      </text>
    </svg>
  );
};

/* 5. Ticket — Before/After */
export const ChartAgTicket = () => {
  const maxH = 85;
  const before = 3.5,
    after = 8.2;
  const scale = maxH / after;
  const bH = before * scale,
    aH = after * scale;
  /* Center 2 bars horizontally: total width = barW + gapX + barW = 60+50+60 = 170. ox = (280-170)/2 = 55 */
  const ox = 55,
    barW = 60,
    gapX = 50;
  /* Top content: baseY-aH-5. aH=85. If baseY=110: 110-85-5=20. Bottom: 132. Content=112. (140-112)/2=14 */
  const baseY = 106;

  return (
    <svg viewBox="0 0 280 140" className="w-full h-auto">
      {/* Barra Antes */}
      <rect x={ox} y={baseY - bH} width={barW} height={bH} rx="3" fill={P.solid} opacity="0.35" />
      <text
        x={ox + barW / 2}
        y={baseY - bH - 5}
        textAnchor="middle"
        fill="rgba(255,255,255,0.7)"
        fontSize="8"
        fontWeight="700"
        fontFamily="sans-serif"
      >
        R$3.5k
      </text>
      <text
        x={ox + barW / 2}
        y={baseY + 12}
        textAnchor="middle"
        fill="rgba(255,255,255,0.4)"
        fontSize="6.5"
        fontFamily="sans-serif"
      >
        Fee basico
      </text>
      {/* Barra Depois */}
      <rect x={ox + barW + gapX} y={baseY - aH} width={barW} height={aH} rx="3" fill={P.solid} opacity="0.85" />
      <text
        x={ox + barW + gapX + barW / 2}
        y={baseY - aH - 5}
        textAnchor="middle"
        fill="rgba(255,255,255,0.9)"
        fontSize="8"
        fontWeight="700"
        fontFamily="sans-serif"
      >
        R$8.2k
      </text>
      <text
        x={ox + barW + gapX + barW / 2}
        y={baseY + 12}
        textAnchor="middle"
        fill="rgba(255,255,255,0.4)"
        fontSize="6.5"
        fontFamily="sans-serif"
      >
        Fee+Perform.
      </text>
      {/* Seta e destaque */}
      <line
        x1={ox + barW + 8}
        y1={baseY - bH / 2}
        x2={ox + barW + gapX - 8}
        y2={baseY - aH / 2}
        stroke={P.light}
        strokeWidth="1"
        strokeDasharray="3,2"
      />
      <text x={140} y={132} textAnchor="middle" fill={P.light} fontSize="9" fontWeight="800" fontFamily="sans-serif">
        +134%
      </text>
    </svg>
  );
};

/* 6. Horas — Barra horizontal empilhada */
export const ChartAgHoras = () => {
  const segments = [
    { label: 'Execucao', pct: 45, op: 0.85 },
    { label: 'Relatorios', pct: 22, op: 0.65 },
    { label: 'Reunioes', pct: 18, op: 0.5 },
    { label: 'Prospec.', pct: 10, op: 0.35 },
    { label: 'Admin', pct: 5, op: 0.2 },
  ];
  /* Title(y=26) to bottom text(barY+barH+32). barY=48,barH=34 => 48+34+32=114. Title at 26. Content=114-26=88. (140-88)/2=26 */
  const ox = 10,
    barY = 48,
    barH = 34,
    barW = 260;
  let accX = ox;

  return (
    <svg viewBox="0 0 280 140" className="w-full h-auto">
      <text
        x={140}
        y={30}
        textAnchor="middle"
        fill="rgba(255,255,255,0.6)"
        fontSize="7"
        fontWeight="600"
        fontFamily="sans-serif"
      >
        Alocacao de horas da equipe
      </text>
      {/* Barra empilhada */}
      {segments.map((seg, i) => {
        const segW = (seg.pct / 100) * barW;
        const x = accX;
        accX += segW;
        return (
          <g key={i}>
            <rect x={x} y={barY} width={segW} height={barH} fill={P.solid} opacity={seg.op} rx={i === 0 ? 3 : 0} />
            {segW > 24 && (
              <text
                x={x + segW / 2}
                y={barY + barH / 2 + 1}
                textAnchor="middle"
                dominantBaseline="middle"
                fill="rgba(255,255,255,0.9)"
                fontSize="7"
                fontWeight="700"
                fontFamily="sans-serif"
              >
                {seg.pct}%
              </text>
            )}
          </g>
        );
      })}
      {/* Arredondar ultimo segmento — clip */}
      <rect
        x={ox}
        y={barY}
        width={barW}
        height={barH}
        rx="3"
        fill="none"
        stroke="rgba(255,255,255,0.08)"
        strokeWidth="0.5"
      />
      {/* Labels abaixo */}
      {(() => {
        let lx = ox;
        return segments.map((seg, i) => {
          const segW = (seg.pct / 100) * barW;
          const x = lx + segW / 2;
          lx += segW;
          return (
            <text
              key={i}
              x={x}
              y={barY + barH + 14}
              textAnchor="middle"
              fill="rgba(255,255,255,0.4)"
              fontSize="5.5"
              fontFamily="sans-serif"
            >
              {seg.label}
            </text>
          );
        });
      })()}
      <text
        x={140}
        y={barY + barH + 32}
        textAnchor="middle"
        fill="rgba(255,255,255,0.35)"
        fontSize="6"
        fontFamily="sans-serif"
      >
        Apenas 45% do tempo gera valor direto ao cliente
      </text>
    </svg>
  );
};

/* 7. Mix de receita — Barras verticais */
export const ChartAgMix = () => {
  const items = [
    { label: 'Fee fixo', pct: 55, op: 0.85, note: 'Estavel' },
    { label: 'Success', pct: 20, op: 0.6, note: 'Volatil' },
    { label: 'Projeto', pct: 15, op: 0.45, note: '' },
    { label: 'Consult.', pct: 10, op: 0.3, note: '' },
  ];
  /* 4 bars: (42+16)*4-16=216. ox=(280-216)/2=32. Top note: baseY-82-14. Bottom text: baseY+11+20=131 */
  /* Content: ~14 to 132 = 118. (140-118)/2 = 11. Top at 11 => baseY-82-14=11 => baseY=107 */
  const ox = 32,
    baseY = 107,
    maxH = 80;
  const barW = 42,
    gap = 16;
  const scale = maxH / 55;

  return (
    <svg viewBox="0 0 280 140" className="w-full h-auto">
      {items.map((it, i) => {
        const x = ox + i * (barW + gap);
        const barH = it.pct * scale;
        return (
          <g key={i}>
            <rect x={x} y={baseY - barH} width={barW} height={barH} rx="3" fill={P.solid} opacity={it.op} />
            <text
              x={x + barW / 2}
              y={baseY - barH - 5}
              textAnchor="middle"
              fill="rgba(255,255,255,0.85)"
              fontSize="7.5"
              fontWeight="700"
              fontFamily="sans-serif"
            >
              {it.pct}%
            </text>
            {it.note && (
              <text
                x={x + barW / 2}
                y={baseY - barH - 14}
                textAnchor="middle"
                fill="rgba(255,255,255,0.35)"
                fontSize="5"
                fontFamily="sans-serif"
              >
                {it.note}
              </text>
            )}
            <text
              x={x + barW / 2}
              y={baseY + 11}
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
      <text x={140} y={132} textAnchor="middle" fill="rgba(255,255,255,0.35)" fontSize="6" fontFamily="sans-serif">
        75% previsivel — 25% variavel
      </text>
    </svg>
  );
};

/* 8. NPS vs Retencao — Scatter com curva */
export const ChartAgNps = () => {
  const pts = [
    { nps: 20, ret: 40 },
    { nps: 40, ret: 55 },
    { nps: 60, ret: 72 },
    { nps: 75, ret: 85 },
    { nps: 90, ret: 95 },
  ];
  /* Rotated "Retencao" at x=8 needs ~2px margin. Top point 95% label at toY(95)-6. */
  /* With oy=12, h=90: toY(95)=12+90-(95/100)*90=12+90-85.5=16.5. Label at 10.5. OK. */
  /* Bottom: NPS label at oy+h+20=122. Final text at 134. Content: 10-134=124. (140-124)/2=8 */
  const ox = 34,
    oy = 10,
    w = 220,
    h = 90;
  const toX = (nps: number) => ox + (nps / 100) * w;
  const toY = (ret: number) => oy + h - (ret / 100) * h;
  const curveD = pts
    .map((p, i) => {
      const x = toX(p.nps),
        y = toY(p.ret);
      if (i === 0) return `M${x},${y}`;
      const prev = pts[i - 1];
      const px = toX(prev.nps),
        py = toY(prev.ret);
      const cpx = (px + x) / 2;
      return `C${cpx},${py} ${cpx},${y} ${x},${y}`;
    })
    .join(' ');

  return (
    <svg viewBox="0 0 280 140" className="w-full h-auto">
      {/* Grade */}
      {[25, 50, 75, 100].map((v) => (
        <line key={v} x1={ox} y1={toY(v)} x2={ox + w} y2={toY(v)} stroke="rgba(255,255,255,0.06)" strokeWidth="0.5" />
      ))}
      {/* Eixo Y */}
      {[25, 50, 75].map((v) => (
        <text
          key={v}
          x={ox - 4}
          y={toY(v) + 2}
          textAnchor="end"
          fill="rgba(255,255,255,0.3)"
          fontSize="5"
          fontFamily="sans-serif"
        >
          {v}%
        </text>
      ))}
      {/* Eixo X */}
      {[20, 40, 60, 80].map((v) => (
        <text
          key={v}
          x={toX(v)}
          y={oy + h + 11}
          textAnchor="middle"
          fill="rgba(255,255,255,0.3)"
          fontSize="5"
          fontFamily="sans-serif"
        >
          {v}
        </text>
      ))}
      {/* Labels dos eixos */}
      <text
        x={ox + w / 2}
        y={oy + h + 22}
        textAnchor="middle"
        fill="rgba(255,255,255,0.35)"
        fontSize="5.5"
        fontFamily="sans-serif"
      >
        NPS
      </text>
      <text
        x={10}
        y={oy + h / 2}
        textAnchor="middle"
        fill="rgba(255,255,255,0.35)"
        fontSize="5.5"
        fontFamily="sans-serif"
        transform={`rotate(-90,10,${oy + h / 2})`}
      >
        Retencao
      </text>
      {/* Curva */}
      <path d={curveD} fill="none" stroke={P.solid} strokeWidth="1.5" strokeOpacity="0.6" />
      {/* Pontos */}
      {pts.map((p, i) => (
        <g key={i}>
          <circle cx={toX(p.nps)} cy={toY(p.ret)} r="3.5" fill={P.solid} opacity={0.4 + i * 0.13} />
          <text
            x={toX(p.nps)}
            y={toY(p.ret) - 6}
            textAnchor="middle"
            fill="rgba(255,255,255,0.7)"
            fontSize="5.5"
            fontWeight="600"
            fontFamily="sans-serif"
          >
            {p.ret}%
          </text>
        </g>
      ))}
      <text x={140} y={134} textAnchor="middle" fill={P.light} fontSize="6" fontWeight="600" fontFamily="sans-serif">
        NPS alto = retencao alta
      </text>
    </svg>
  );
};

/* 9. Margem por servico — Barras horizontais ranking */
export const ChartAgMargem = () => {
  const items = [
    { label: 'Consultoria', val: 55, op: 0.9 },
    { label: 'Gestao trafego', val: 35, op: 0.65 },
    { label: 'SEO', val: 28, op: 0.5 },
    { label: 'Social media', val: 22, op: 0.4 },
    { label: 'Design', val: 18, op: 0.3 },
  ];
  /* 5 rows * 22 = 110. Top at oy+4=18, last row bottom ~oy+4*22+4+13=109. +bottom text 132. */
  /* Content: 18 to 132 = 114. (140-114)/2=13. Start oy=14 */
  /* ox=75: labels "Gestao trafego" with fontSize 6.5, ~65px. x=75-4=71 anchor end. Right side: bar 180 + 5 + "55%" ~20 = ox+205=280. Tight but ok. */
  const ox = 75,
    oy = 14,
    maxW = 170,
    rowH = 22;

  return (
    <svg viewBox="0 0 280 140" className="w-full h-auto">
      {items.map((it, i) => {
        const y = oy + i * rowH + 4;
        const barW = (it.val / 55) * maxW;
        return (
          <g key={i}>
            <text
              x={ox - 4}
              y={y + 10}
              textAnchor="end"
              fill="rgba(255,255,255,0.5)"
              fontSize="6.5"
              fontFamily="sans-serif"
            >
              {it.label}
            </text>
            <rect x={ox} y={y + 2} width={barW} height={13} rx="2" fill={P.solid} opacity={it.op} />
            <text
              x={ox + barW + 5}
              y={y + 11}
              fill="rgba(255,255,255,0.8)"
              fontSize="6.5"
              fontWeight="700"
              fontFamily="sans-serif"
            >
              {it.val}%
            </text>
          </g>
        );
      })}
      <text x={140} y={134} textAnchor="middle" fill="rgba(255,255,255,0.35)" fontSize="6" fontFamily="sans-serif">
        Margem liquida por tipo de servico
      </text>
    </svg>
  );
};

/* 10. Sazonalidade — Area com 12 meses */
export const ChartAgSazonalidade = () => {
  const months = ['J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'];
  const values = [40, 35, 55, 60, 65, 62, 58, 63, 70, 78, 95, 100];
  /* ox=22, w=240 => rightmost x=262. OK. toX(10.5)=22+10.5*(240/11)=251. "Black Friday" centered there, ~40px wide = ~231-271. Tight but ok. */
  /* Top: toY(100)=12+88-(100-30)*(88/75)=12+88-81.6=18.4. Label at 18.4-6=12.4. */
  /* Bottom: oy+h+22=122. Content: 12 to 122 = 110. (140-110)/2=15. Start oy=12 is close to 15. Good enough. */
  const ox = 22,
    oy = 12,
    w = 238,
    h = 88;
  const minV = 30,
    maxV = 105;
  const scaleX = w / (values.length - 1);
  const scaleY = h / (maxV - minV);
  const toX = (i: number) => ox + i * scaleX;
  const toY = (v: number) => oy + h - (v - minV) * scaleY;
  const lineD = values.map((v, i) => `${i === 0 ? 'M' : 'L'}${toX(i)},${toY(v)}`).join(' ');
  const areaD = `${lineD} L${toX(11)},${oy + h} L${toX(0)},${oy + h} Z`;

  return (
    <svg viewBox="0 0 280 140" className="w-full h-auto">
      <defs>
        <linearGradient id="agSazonGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={P.solid} stopOpacity="0.3" />
          <stop offset="100%" stopColor={P.solid} stopOpacity="0.02" />
        </linearGradient>
      </defs>
      {/* Grade */}
      {[40, 60, 80, 100].map((v) => (
        <line key={v} x1={ox} y1={toY(v)} x2={ox + w} y2={toY(v)} stroke="rgba(255,255,255,0.06)" strokeWidth="0.5" />
      ))}
      {/* Area */}
      <path d={areaD} fill="url(#agSazonGrad)" />
      {/* Linha */}
      <path d={lineD} fill="none" stroke={P.solid} strokeWidth="1.8" strokeOpacity="0.8" strokeLinejoin="round" />
      {/* Meses */}
      {months.map((m, i) => (
        <text
          key={i}
          x={toX(i)}
          y={oy + h + 11}
          textAnchor="middle"
          fill="rgba(255,255,255,0.35)"
          fontSize="5.5"
          fontFamily="sans-serif"
        >
          {m}
        </text>
      ))}
      {/* Pico Nov-Dec */}
      <circle cx={toX(10)} cy={toY(95)} r="2.5" fill={P.solid} opacity="0.9" />
      <circle cx={toX(11)} cy={toY(100)} r="2.5" fill={P.solid} opacity="0.9" />
      <text
        x={toX(10.5)}
        y={toY(100) - 6}
        textAnchor="middle"
        fill="rgba(255,255,255,0.8)"
        fontSize="5.5"
        fontWeight="700"
        fontFamily="sans-serif"
      >
        Black Friday
      </text>
      {/* Vale Jan-Feb */}
      <text
        x={toX(0.5)}
        y={toY(35) + 12}
        textAnchor="middle"
        fill="rgba(255,255,255,0.4)"
        fontSize="5"
        fontFamily="sans-serif"
      >
        queda
      </text>
      <text
        x={140}
        y={oy + h + 24}
        textAnchor="middle"
        fill="rgba(255,255,255,0.35)"
        fontSize="6"
        fontFamily="sans-serif"
      >
        Pico no Q4 — queda no Q1
      </text>
    </svg>
  );
};

/* 11. Pareto — Concentracao de receita */
export const ChartAgPareto = () => {
  const items = [
    { label: 'Top 20%', receita: 65, op: 0.85 },
    { label: 'Medio 30%', receita: 25, op: 0.5 },
    { label: 'Cauda 50%', receita: 10, op: 0.25 },
  ];
  /* Title at y=14. 3 rows start at oy+10=24. rows: 24, 24+30=54, 24+60=84. Last bar bottom: 84+3+17=104. */
  /* Bottom text at 132. Content: 14 to 132 = 118. (140-118)/2=11. oy=14 => close to 11+2 */
  /* Right side: ox=80, maxW=170 => 80+170=250, +5+"65%"~25=280. OK just fits. */
  const ox = 80,
    oy = 14,
    maxW = 170,
    rowH = 30;

  return (
    <svg viewBox="0 0 280 140" className="w-full h-auto">
      <text
        x={140}
        y={14}
        textAnchor="middle"
        fill="rgba(255,255,255,0.5)"
        fontSize="7"
        fontWeight="600"
        fontFamily="sans-serif"
      >
        Concentracao de receita
      </text>
      {items.map((it, i) => {
        const y = oy + 10 + i * rowH;
        const barW = (it.receita / 65) * maxW;
        return (
          <g key={i}>
            <text
              x={ox - 4}
              y={y + 13}
              textAnchor="end"
              fill="rgba(255,255,255,0.5)"
              fontSize="6.5"
              fontFamily="sans-serif"
            >
              {it.label}
            </text>
            <rect x={ox} y={y + 3} width={barW} height={17} rx="2.5" fill={P.solid} opacity={it.op} />
            <text
              x={ox + barW + 5}
              y={y + 14}
              fill="rgba(255,255,255,0.85)"
              fontSize="7.5"
              fontWeight="700"
              fontFamily="sans-serif"
            >
              {it.receita}%
            </text>
          </g>
        );
      })}
      <text x={140} y={132} textAnchor="middle" fill={P.light} fontSize="6.5" fontWeight="700" fontFamily="sans-serif">
        Risco: 20% dos clientes = 65% da receita
      </text>
    </svg>
  );
};

/* 12. CAC — Cascata construindo custo */
export const ChartAgCac = () => {
  const channels = [
    { label: 'Google', val: 1.2, op: 0.8 },
    { label: 'LinkedIn', val: 0.8, op: 0.6 },
    { label: 'Evento', val: 2.0, op: 0.45 },
    { label: 'Indicacao', val: 0.2, op: 0.9 },
  ];
  /* 4 rows * 22 = 88. Separator at oy+88+6=104. CAC bar bottom at 104+4+16=124. */
  /* Bottom text at 134. Content: 12 to 134 = 122. (140-122)/2=9. oy=10 close. */
  /* Right side: ox+56+maxW+4+"R$2.0k"~30 = 10+56+180+34 = 280. Perfect. */
  const ox = 10,
    oy = 10,
    maxW = 180,
    rowH = 22;
  const maxVal = 2.0;

  return (
    <svg viewBox="0 0 280 140" className="w-full h-auto">
      {channels.map((ch, i) => {
        const y = oy + i * rowH + 2;
        const barW = (ch.val / maxVal) * maxW;
        return (
          <g key={i}>
            <text
              x={ox + 52}
              y={y + 11}
              textAnchor="end"
              fill="rgba(255,255,255,0.5)"
              fontSize="6.5"
              fontFamily="sans-serif"
            >
              {ch.label}
            </text>
            <rect x={ox + 56} y={y + 2} width={barW} height={13} rx="2" fill={P.solid} opacity={ch.op} />
            <text
              x={ox + 56 + barW + 4}
              y={y + 11}
              fill="rgba(255,255,255,0.8)"
              fontSize="6.5"
              fontWeight="600"
              fontFamily="sans-serif"
            >
              R${ch.val}k
            </text>
          </g>
        );
      })}
      {/* Linha separadora */}
      <line
        x1={ox + 10}
        y1={oy + 4 * rowH + 6}
        x2={260}
        y2={oy + 4 * rowH + 6}
        stroke="rgba(255,255,255,0.1)"
        strokeWidth="0.5"
        strokeDasharray="3,2"
      />
      {/* CAC medio */}
      <rect
        x={ox + 56}
        y={oy + 4 * rowH + 10}
        width={(1.1 / maxVal) * maxW}
        height={16}
        rx="3"
        fill={P.solid}
        opacity="0.9"
      />
      <text
        x={ox + 52}
        y={oy + 4 * rowH + 21}
        textAnchor="end"
        fill="rgba(255,255,255,0.7)"
        fontSize="7"
        fontWeight="600"
        fontFamily="sans-serif"
      >
        CAC medio
      </text>
      <text
        x={ox + 56 + (1.1 / maxVal) * maxW + 5}
        y={oy + 4 * rowH + 21}
        fill="rgba(255,255,255,0.95)"
        fontSize="8"
        fontWeight="800"
        fontFamily="sans-serif"
      >
        R$1.1k
      </text>
      <text x={140} y={134} textAnchor="middle" fill="rgba(255,255,255,0.35)" fontSize="6" fontFamily="sans-serif">
        Indicacao e o canal mais eficiente
      </text>
    </svg>
  );
};

/* 13. LTV — 3 pares de barras */
export const ChartAgLtv = () => {
  const segments = [
    { label: 'Startup', fee: 3, ltv: 18, op: 0.35 },
    { label: 'PME', fee: 8, ltv: 72, op: 0.55 },
    { label: 'Enterprise', fee: 25, ltv: 300, op: 0.9 },
  ];
  /* Legend at y=8. baseY=106. logScale(300)=78. Top LTV: 106-78=28. Text at 25. Highlight: 28-12=16. */
  /* Labels at 118. Bottom text at 132. Content: 8 to 132=124. (140-124)/2=8. Legend at 8. Good. */
  /* Right side: gx(2) = 20+2*86 = 192. Highlight: 192-3+64=253. Legend "LTV" at 233+20=253. OK. */
  const ox = 20,
    baseY = 106,
    maxH = 78;
  const groupW = 74,
    barW = 26,
    gap = 6;
  /* Escala logaritmica para caber 300 */
  const logScale = (v: number) => (Math.log10(v + 1) / Math.log10(301)) * maxH;

  return (
    <svg viewBox="0 0 280 140" className="w-full h-auto">
      {/* Legenda */}
      <rect x={170} y={5} width={10} height={6} rx="1" fill={P.solid} opacity="0.4" />
      <text x={183} y={10} fill="rgba(255,255,255,0.5)" fontSize="5.5" fontFamily="sans-serif">
        Fee mensal
      </text>
      <rect x={220} y={5} width={10} height={6} rx="1" fill={P.solid} opacity="0.85" />
      <text x={233} y={10} fill="rgba(255,255,255,0.5)" fontSize="5.5" fontFamily="sans-serif">
        LTV
      </text>
      {segments.map((seg, i) => {
        const gx = ox + i * (groupW + 12);
        const feeH = logScale(seg.fee);
        const ltvH = logScale(seg.ltv);
        return (
          <g key={i}>
            {/* Barra Fee */}
            <rect x={gx} y={baseY - feeH} width={barW} height={feeH} rx="2" fill={P.solid} opacity={seg.op * 0.5} />
            <text
              x={gx + barW / 2}
              y={baseY - feeH - 3}
              textAnchor="middle"
              fill="rgba(255,255,255,0.6)"
              fontSize="6"
              fontWeight="600"
              fontFamily="sans-serif"
            >
              R${seg.fee}k
            </text>
            {/* Barra LTV */}
            <rect
              x={gx + barW + gap}
              y={baseY - ltvH}
              width={barW}
              height={ltvH}
              rx="2"
              fill={P.solid}
              opacity={seg.op}
            />
            <text
              x={gx + barW + gap + barW / 2}
              y={baseY - ltvH - 3}
              textAnchor="middle"
              fill="rgba(255,255,255,0.9)"
              fontSize="6"
              fontWeight="700"
              fontFamily="sans-serif"
            >
              R${seg.ltv}k
            </text>
            {/* Label */}
            <text
              x={gx + barW + gap / 2}
              y={baseY + 12}
              textAnchor="middle"
              fill="rgba(255,255,255,0.45)"
              fontSize="6.5"
              fontFamily="sans-serif"
            >
              {seg.label}
            </text>
            {/* Destaque Enterprise */}
            {i === 2 && (
              <rect
                x={gx - 3}
                y={baseY - ltvH - 12}
                width={barW * 2 + gap + 6}
                height={ltvH + 24}
                rx="4"
                fill="none"
                stroke={P.solid}
                strokeWidth="0.8"
                strokeOpacity="0.3"
                strokeDasharray="3,2"
              />
            )}
          </g>
        );
      })}
      <text x={140} y={132} textAnchor="middle" fill={P.light} fontSize="6.5" fontWeight="700" fontFamily="sans-serif">
        Enterprise = 12x mais LTV
      </text>
    </svg>
  );
};

/* 14. Produtividade — Gauge duplo */
export const ChartAgProdutividade = () => {
  /* Arc top: cy-r = 62-42 = 20. "Sem automacao" text: cy+22 = 84. "2.3x" center: ~62. */
  /* Bottom text: 132. Content: 20 to 132 = 112. (140-112)/2=14. cy-r should be 14 => cy=56, but too tight. */
  /* Better: cy=62, r=40. Top=22. Labels at cy+20=82. Bottom=132. Content: 22-132=110. (140-110)/2=15. Close. */
  const cx1 = 75,
    cx2 = 205,
    cy = 62,
    r = 40;
  const sem = 12,
    com = 28,
    max = 35;
  const angStart = Math.PI;
  const valToAng = (v: number) => angStart - (v / max) * Math.PI;
  const arcPath = (cx: number, startVal: number, endVal: number) => {
    const a1 = valToAng(startVal);
    const a2 = valToAng(endVal);
    const x1 = cx + r * Math.cos(a1),
      y1 = cy + r * Math.sin(a1);
    const x2 = cx + r * Math.cos(a2),
      y2 = cy + r * Math.sin(a2);
    const largeArc = Math.abs(a1 - a2) > Math.PI ? 1 : 0;
    return `M${x1},${y1} A${r},${r} 0 ${largeArc},1 ${x2},${y2}`;
  };

  return (
    <svg viewBox="0 0 280 140" className="w-full h-auto">
      {/* Gauge esquerdo — Sem automacao */}
      <path
        d={arcPath(cx1, 0, max)}
        fill="none"
        stroke={P.solid}
        strokeWidth="6"
        strokeOpacity="0.1"
        strokeLinecap="round"
      />
      <path
        d={arcPath(cx1, 0, sem)}
        fill="none"
        stroke={P.solid}
        strokeWidth="6"
        strokeOpacity="0.4"
        strokeLinecap="round"
      />
      <text
        x={cx1}
        y={cy - 6}
        textAnchor="middle"
        fill="rgba(255,255,255,0.8)"
        fontSize="14"
        fontWeight="800"
        fontFamily="sans-serif"
      >
        12
      </text>
      <text x={cx1} y={cy + 6} textAnchor="middle" fill="rgba(255,255,255,0.4)" fontSize="5.5" fontFamily="sans-serif">
        clientes/analista
      </text>
      <text x={cx1} y={cy + 20} textAnchor="middle" fill="rgba(255,255,255,0.35)" fontSize="6" fontFamily="sans-serif">
        Sem automacao
      </text>

      {/* Gauge direito — Com automacao */}
      <path
        d={arcPath(cx2, 0, max)}
        fill="none"
        stroke={P.solid}
        strokeWidth="6"
        strokeOpacity="0.1"
        strokeLinecap="round"
      />
      <path
        d={arcPath(cx2, 0, com)}
        fill="none"
        stroke={P.solid}
        strokeWidth="6"
        strokeOpacity="0.85"
        strokeLinecap="round"
      />
      <text
        x={cx2}
        y={cy - 6}
        textAnchor="middle"
        fill="rgba(255,255,255,0.95)"
        fontSize="14"
        fontWeight="800"
        fontFamily="sans-serif"
      >
        28
      </text>
      <text x={cx2} y={cy + 6} textAnchor="middle" fill="rgba(255,255,255,0.5)" fontSize="5.5" fontFamily="sans-serif">
        clientes/analista
      </text>
      <text x={cx2} y={cy + 20} textAnchor="middle" fill="rgba(255,255,255,0.45)" fontSize="6" fontFamily="sans-serif">
        Com automacao
      </text>

      {/* Centro — Multiplicador */}
      <text
        x={140}
        y={cy - 2}
        textAnchor="middle"
        fill={P.light}
        fontSize="16"
        fontWeight="900"
        fontFamily="sans-serif"
      >
        2.3x
      </text>
      <text
        x={140}
        y={cy + 10}
        textAnchor="middle"
        fill="rgba(255,255,255,0.35)"
        fontSize="5.5"
        fontFamily="sans-serif"
      >
        mais produtivo
      </text>

      <text x={140} y={132} textAnchor="middle" fill="rgba(255,255,255,0.35)" fontSize="6" fontFamily="sans-serif">
        Automacao libera capacidade sem contratar
      </text>
    </svg>
  );
};
