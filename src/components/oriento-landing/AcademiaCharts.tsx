/* ============================================================
   Charts SVG para Academias (Gyms/Fitness)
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

/* 1. Waterfall — Anatomia da Mensalidade */
export const ChartAcadAnatomia = () => {
  const items = [
    { label: 'Mensalid.', val: 150, cum: 0, op: 0.9 },
    { label: 'Aluguel', val: -35, cum: 150, op: 0.7 },
    { label: 'Folha', val: -28, cum: 115, op: 0.6 },
    { label: 'Equip.', val: -15, cum: 87, op: 0.5 },
    { label: 'Energia', val: -12, cum: 72, op: 0.45 },
    { label: 'Mkt', val: -10, cum: 60, op: 0.4 },
    { label: 'Sistema', val: -8, cum: 50, op: 0.35 },
    { label: 'Limpeza', val: -7, cum: 42, op: 0.3 },
    { label: 'Sobra', val: 35, cum: 0, op: 0.95 },
  ];
  const ox = 6,
    oy = 11,
    w = 268,
    h = 92;
  const bw = w / items.length - 4;
  const scale = h / 150;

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
              y={barY - 2}
              textAnchor="middle"
              fill="rgba(255,255,255,0.85)"
              fontSize="6"
              fontWeight="600"
              fontFamily="sans-serif"
            >
              {isFirst ? 'R$150' : isLast ? 'R$35' : `-R$${Math.abs(it.val)}`}
            </text>
            <text
              x={x + bw / 2}
              y={oy + h + 9}
              textAnchor="middle"
              fill="rgba(255,255,255,0.4)"
              fontSize="5"
              fontFamily="sans-serif"
            >
              {it.label}
            </text>
          </g>
        );
      })}
      <text
        x={140}
        y={oy + h + 21}
        textAnchor="middle"
        fill={P.light}
        fontSize="7"
        fontWeight="700"
        fontFamily="sans-serif"
      >
        77% consumido — sobram R$35 (23%)
      </text>
    </svg>
  );
};

/* 2. Funil 4 etapas — Conversao academia */
export const ChartAcadFunil = () => {
  const stages = [
    { label: 'Visita', pct: '100%' },
    { label: 'Aula Exp.', pct: '55%' },
    { label: 'Matricula', pct: '22%' },
    { label: 'Ativo 3m', pct: '14%' },
  ];
  const ox = 20,
    oy = 10,
    w = 240,
    h = 110;
  const opacities = [0.9, 0.65, 0.45, 0.3];
  const widths = [1.0, 0.55, 0.22, 0.14];
  const rowH = h / stages.length - 4;

  return (
    <svg viewBox="0 0 280 140" className="w-full h-auto">
      {stages.map((s, i) => {
        const barW = w * widths[i];
        const x = ox + (w - barW) / 2;
        const y = oy + i * (rowH + 4);
        return (
          <g key={i}>
            <rect x={x} y={y} width={barW} height={rowH} rx="3" fill={P.solid} opacity={opacities[i]} />
            <text
              x={140}
              y={y + rowH / 2 + 1}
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
              x={x + barW + 5}
              y={y + rowH / 2 + 1}
              dominantBaseline="middle"
              fill="rgba(255,255,255,0.5)"
              fontSize="7"
              fontWeight="600"
              fontFamily="sans-serif"
            >
              {s.pct}
            </text>
          </g>
        );
      })}
      <text x={140} y={134} textAnchor="middle" fill={P.light} fontSize="7" fontWeight="700" fontFamily="sans-serif">
        86% perdem-se antes de 3 meses
      </text>
    </svg>
  );
};

/* 3. Curva de decaimento — Churn de alunos */
export const ChartAcadChurn = () => {
  const points = [
    { m: 1, v: 100 },
    { m: 2, v: 78 },
    { m: 3, v: 62 },
    { m: 6, v: 40 },
    { m: 9, v: 28 },
    { m: 12, v: 18 },
  ];
  const ox = 28,
    oy = 15,
    w = 236,
    h = 90;
  const maxM = 12;
  const toX = (m: number) => ox + ((m - 1) / (maxM - 1)) * w;
  const toY = (v: number) => oy + h - (v / 100) * h;
  const pathD = points.map((p, i) => `${i === 0 ? 'M' : 'L'}${toX(p.m)},${toY(p.v)}`).join(' ');
  const areaD = pathD + ` L${toX(12)},${oy + h} L${toX(1)},${oy + h} Z`;
  const breakEvenY = toY(50);

  return (
    <svg viewBox="0 0 280 140" className="w-full h-auto">
      {/* Grade */}
      <line x1={ox} y1={oy + h} x2={ox + w} y2={oy + h} stroke="rgba(255,255,255,0.08)" strokeWidth="0.5" />
      <line x1={ox} y1={oy} x2={ox} y2={oy + h} stroke="rgba(255,255,255,0.08)" strokeWidth="0.5" />
      {/* Linha break-even */}
      <line
        x1={ox}
        y1={breakEvenY}
        x2={ox + w}
        y2={breakEvenY}
        stroke="rgba(255,255,255,0.2)"
        strokeWidth="0.5"
        strokeDasharray="3,2"
      />
      <text x={ox + w + 2} y={breakEvenY + 2} fill="rgba(255,255,255,0.35)" fontSize="5" fontFamily="sans-serif">
        50%
      </text>
      {/* Area */}
      <path d={areaD} fill={P.solid} opacity={0.15} />
      {/* Linha */}
      <path d={pathD} fill="none" stroke={P.solid} strokeWidth="1.5" opacity={0.8} />
      {/* Pontos e labels */}
      {points.map((p, i) => (
        <g key={i}>
          <circle cx={toX(p.m)} cy={toY(p.v)} r="2.5" fill={P.solid} opacity={0.9} />
          <text
            x={toX(p.m)}
            y={toY(p.v) - 6}
            textAnchor="middle"
            fill="rgba(255,255,255,0.7)"
            fontSize="6"
            fontWeight="600"
            fontFamily="sans-serif"
          >
            {p.v}%
          </text>
          <text
            x={toX(p.m)}
            y={oy + h + 9}
            textAnchor="middle"
            fill="rgba(255,255,255,0.35)"
            fontSize="5"
            fontFamily="sans-serif"
          >
            M{p.m}
          </text>
        </g>
      ))}
      <text
        x={140}
        y={oy + h + 21}
        textAnchor="middle"
        fill={P.light}
        fontSize="6.5"
        fontWeight="700"
        fontFamily="sans-serif"
      >
        82% de churn em 12 meses
      </text>
    </svg>
  );
};

/* 4. Heatmap de horarios — Ocupacao semanal */
export const ChartAcadHorario = () => {
  const dias = ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sab', 'Dom'];
  const horas = ['6h', '8h', '12h', '18h', '20h'];
  // Intensidade 0-1
  const data = [
    [0.15, 0.45, 0.5, 0.95, 0.7], // Seg
    [0.12, 0.4, 0.48, 0.92, 0.68], // Ter
    [0.1, 0.38, 0.45, 0.85, 0.65], // Qua
    [0.12, 0.42, 0.47, 0.88, 0.67], // Qui
    [0.1, 0.35, 0.4, 0.8, 0.55], // Sex
    [0.05, 0.55, 0.3, 0.4, 0.2], // Sab
    [0.03, 0.35, 0.15, 0.25, 0.1], // Dom
  ];
  /* 7 linhas: oy + 6*(cellH+gap) + cellH deve caber antes da legenda.
     cellH=13, gap=2 => 14 + 6*15 + 13 = 14+90+13 = 117. Legenda em ~130. OK */
  const ox = 26,
    oy = 14,
    cellW = 34,
    cellH = 13,
    gap = 2;

  return (
    <svg viewBox="0 0 280 140" className="w-full h-auto">
      {/* Labels de horario */}
      {horas.map((h, j) => (
        <text
          key={j}
          x={ox + j * (cellW + gap) + cellW / 2}
          y={oy - 2}
          textAnchor="middle"
          fill="rgba(255,255,255,0.4)"
          fontSize="5.5"
          fontFamily="sans-serif"
        >
          {h}
        </text>
      ))}
      {/* Labels de dia */}
      {dias.map((d, i) => (
        <text
          key={i}
          x={ox - 4}
          y={oy + i * (cellH + gap) + cellH / 2 + 1}
          textAnchor="end"
          dominantBaseline="middle"
          fill="rgba(255,255,255,0.4)"
          fontSize="5.5"
          fontFamily="sans-serif"
        >
          {d}
        </text>
      ))}
      {/* Celulas */}
      {data.map((row, i) =>
        row.map((val, j) => (
          <rect
            key={`${i}-${j}`}
            x={ox + j * (cellW + gap)}
            y={oy + i * (cellH + gap)}
            width={cellW}
            height={cellH}
            rx="2"
            fill={P.solid}
            opacity={val * 0.85 + 0.05}
          />
        )),
      )}
      {/* Label pico */}
      <text
        x={ox + 3 * (cellW + gap) + cellW / 2}
        y={oy + 0 * (cellH + gap) + cellH / 2 + 1}
        textAnchor="middle"
        dominantBaseline="middle"
        fill="rgba(255,255,255,0.9)"
        fontSize="5"
        fontWeight="700"
        fontFamily="sans-serif"
      >
        95%
      </text>
      <text x={140} y={132} textAnchor="middle" fill={P.light} fontSize="6.5" fontWeight="700" fontFamily="sans-serif">
        Pico: Seg-Ter 18h — Vazio: Dom manha
      </text>
    </svg>
  );
};

/* 5. Before/After — Upgrade de plano */
export const ChartAcadUpgrade = () => {
  const ox = 30,
    oy = 14,
    w = 220,
    h = 88;
  const barW = 55;
  const val1 = 99,
    val2 = 249;
  const maxVal = 280;
  const h1 = (val1 / maxVal) * h;
  const h2 = (val2 / maxVal) * h;
  const x1 = ox + w * 0.25 - barW / 2;
  const x2 = ox + w * 0.75 - barW / 2;

  return (
    <svg viewBox="0 0 280 140" className="w-full h-auto">
      <line x1={ox} y1={oy + h} x2={ox + w} y2={oy + h} stroke="rgba(255,255,255,0.08)" strokeWidth="0.5" />
      {/* Barra 1 — Basico */}
      <rect x={x1} y={oy + h - h1} width={barW} height={h1} rx="3" fill={P.solid} opacity={0.4} />
      <text
        x={x1 + barW / 2}
        y={oy + h - h1 - 5}
        textAnchor="middle"
        fill="rgba(255,255,255,0.7)"
        fontSize="9"
        fontWeight="700"
        fontFamily="sans-serif"
      >
        R$99
      </text>
      <text
        x={x1 + barW / 2}
        y={oy + h + 11}
        textAnchor="middle"
        fill="rgba(255,255,255,0.4)"
        fontSize="6.5"
        fontFamily="sans-serif"
      >
        Basico
      </text>
      {/* Barra 2 — Personal */}
      <rect x={x2} y={oy + h - h2} width={barW} height={h2} rx="3" fill={P.solid} opacity={0.85} />
      <text
        x={x2 + barW / 2}
        y={oy + h - h2 - 5}
        textAnchor="middle"
        fill="rgba(255,255,255,0.9)"
        fontSize="9"
        fontWeight="700"
        fontFamily="sans-serif"
      >
        R$249
      </text>
      <text
        x={x2 + barW / 2}
        y={oy + h + 11}
        textAnchor="middle"
        fill="rgba(255,255,255,0.4)"
        fontSize="6.5"
        fontFamily="sans-serif"
      >
        +Personal
      </text>
      {/* Seta de uplift */}
      <line
        x1={x1 + barW + 8}
        y1={oy + h - h1 / 2}
        x2={x2 - 8}
        y2={oy + h - h2 / 2}
        stroke={P.light}
        strokeWidth="1"
        strokeDasharray="3,2"
        opacity={0.5}
      />
      <text
        x={140}
        y={oy + h - (h1 + h2) / 4 + 2}
        textAnchor="middle"
        fill={P.lighter}
        fontSize="10"
        fontWeight="800"
        fontFamily="sans-serif"
      >
        +151%
      </text>
      <text
        x={140}
        y={oy + h + 23}
        textAnchor="middle"
        fill={P.light}
        fontSize="6.5"
        fontWeight="700"
        fontFamily="sans-serif"
      >
        Receita por aluno sobe 2.5x com personal
      </text>
    </svg>
  );
};

/* 6. Cohort — Retencao Sem app vs Com app */
export const ChartAcadRetencao = () => {
  const meses = [0, 3, 6, 12];
  const semApp = [0, 15, 22, 28];
  const comApp = [0, 28, 42, 55];
  const ox = 32,
    oy = 14,
    w = 220,
    h = 88;
  const toX = (i: number) => ox + (i / (meses.length - 1)) * w;
  const toY = (v: number) => oy + h - (v / 60) * h;

  const makePath = (vals: number[]) => vals.map((v, i) => `${i === 0 ? 'M' : 'L'}${toX(i)},${toY(v)}`).join(' ');

  return (
    <svg viewBox="0 0 280 140" className="w-full h-auto">
      <line x1={ox} y1={oy + h} x2={ox + w} y2={oy + h} stroke="rgba(255,255,255,0.08)" strokeWidth="0.5" />
      <line x1={ox} y1={oy} x2={ox} y2={oy + h} stroke="rgba(255,255,255,0.08)" strokeWidth="0.5" />
      {/* Sem app — linha mais fraca */}
      <path d={makePath(semApp)} fill="none" stroke={P.solid} strokeWidth="1.5" opacity={0.35} />
      {semApp.map((v, i) => (
        <g key={`s${i}`}>
          <circle cx={toX(i)} cy={toY(v)} r="2" fill={P.solid} opacity={0.4} />
          {i > 0 && (
            <text
              x={toX(i)}
              y={toY(v) + 10}
              textAnchor="middle"
              fill="rgba(255,255,255,0.4)"
              fontSize="6"
              fontFamily="sans-serif"
            >
              {v}%
            </text>
          )}
        </g>
      ))}
      {/* Com app — linha forte */}
      <path d={makePath(comApp)} fill="none" stroke={P.solid} strokeWidth="2" opacity={0.85} />
      {comApp.map((v, i) => (
        <g key={`c${i}`}>
          <circle cx={toX(i)} cy={toY(v)} r="2.5" fill={P.solid} opacity={0.9} />
          {i > 0 && (
            <text
              x={toX(i)}
              y={toY(v) - 6}
              textAnchor="middle"
              fill="rgba(255,255,255,0.8)"
              fontSize="6"
              fontWeight="600"
              fontFamily="sans-serif"
            >
              {v}%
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
          {m === 0 ? 'Inicio' : `${m}m`}
        </text>
      ))}
      {/* Legenda */}
      <line x1={58} y1={oy + h + 20} x2={72} y2={oy + h + 20} stroke={P.solid} strokeWidth="1.5" opacity={0.35} />
      <text x={75} y={oy + h + 22} fill="rgba(255,255,255,0.4)" fontSize="5.5" fontFamily="sans-serif">
        Sem app
      </text>
      <line x1={148} y1={oy + h + 20} x2={162} y2={oy + h + 20} stroke={P.solid} strokeWidth="2" opacity={0.85} />
      <text x={165} y={oy + h + 22} fill="rgba(255,255,255,0.7)" fontSize="5.5" fontFamily="sans-serif">
        Com app
      </text>
    </svg>
  );
};

/* 7. Barra empilhada horizontal — Mix de receita */
export const ChartAcadMix = () => {
  const items = [
    { label: 'Mensalidade', pct: 65, op: 0.9 },
    { label: 'Personal', pct: 18, op: 0.65 },
    { label: 'Loja', pct: 8, op: 0.45 },
    { label: 'Suplem.', pct: 5, op: 0.35 },
    { label: 'Outros', pct: 4, op: 0.25 },
  ];
  /* Centralizado: titulo ~36, barra em 48, labels 48+32+12=92, "5%+4%" 105, legenda 120.
     contentHeight ~96 (de 24 a 120). offset = (140-96)/2 = 22. Topo titulo em ~36 */
  const ox = 14,
    oy = 48,
    barH = 32,
    w = 252;

  let cumPct = 0;
  const segments = items.map((it) => {
    const x = ox + (cumPct / 100) * w;
    const segW = (it.pct / 100) * w;
    cumPct += it.pct;
    return { ...it, x, segW };
  });

  return (
    <svg viewBox="0 0 280 140" className="w-full h-auto">
      {/* Titulo */}
      <text
        x={140}
        y={36}
        textAnchor="middle"
        fill="rgba(255,255,255,0.5)"
        fontSize="7"
        fontWeight="600"
        fontFamily="sans-serif"
      >
        Mix de Receita da Academia
      </text>
      {/* Barra */}
      {segments.map((s, i) => (
        <g key={i}>
          <rect
            x={s.x}
            y={oy}
            width={s.segW}
            height={barH}
            rx={i === 0 ? 3 : i === segments.length - 1 ? 3 : 0}
            fill={P.solid}
            opacity={s.op}
          />
          {s.segW > 18 && (
            <text
              x={s.x + s.segW / 2}
              y={oy + barH / 2 + 1}
              textAnchor="middle"
              dominantBaseline="middle"
              fill="rgba(255,255,255,0.9)"
              fontSize="6"
              fontWeight="600"
              fontFamily="sans-serif"
            >
              {s.pct}%
            </text>
          )}
        </g>
      ))}
      {/* Labels abaixo */}
      {segments.map((s, i) => (
        <g key={`l${i}`}>
          {s.segW > 12 && (
            <text
              x={s.x + s.segW / 2}
              y={oy + barH + 12}
              textAnchor="middle"
              fill="rgba(255,255,255,0.45)"
              fontSize="5.5"
              fontFamily="sans-serif"
            >
              {s.label}
            </text>
          )}
        </g>
      ))}
      {/* Linha conectora para itens menores */}
      <text
        x={segments[3].x + segments[3].segW / 2 + 5}
        y={oy + barH + 25}
        textAnchor="middle"
        fill="rgba(255,255,255,0.35)"
        fontSize="5"
        fontFamily="sans-serif"
      >
        5% + 4%
      </text>
      <text
        x={140}
        y={oy + barH + 40}
        textAnchor="middle"
        fill={P.light}
        fontSize="6.5"
        fontWeight="700"
        fontFamily="sans-serif"
      >
        65% da receita vem de mensalidades recorrentes
      </text>
    </svg>
  );
};

/* 8. Curva de ocupacao diaria — Capacidade */
export const ChartAcadOcupacao = () => {
  // Horarios e ocupacao %
  const pontos = [
    { h: 6, v: 20 },
    { h: 7, v: 45 },
    { h: 8, v: 60 },
    { h: 9, v: 35 },
    { h: 10, v: 22 },
    { h: 11, v: 18 },
    { h: 12, v: 30 },
    { h: 13, v: 18 },
    { h: 14, v: 15 },
    { h: 15, v: 20 },
    { h: 16, v: 35 },
    { h: 17, v: 65 },
    { h: 18, v: 92 },
    { h: 19, v: 85 },
    { h: 20, v: 70 },
    { h: 21, v: 40 },
    { h: 22, v: 15 },
  ];
  const ox = 26,
    oy = 12,
    w = 240,
    h = 92;
  const toX = (hr: number) => ox + ((hr - 6) / 16) * w;
  const toY = (v: number) => oy + h - (v / 100) * h;

  const pathD = pontos.map((p, i) => `${i === 0 ? 'M' : 'L'}${toX(p.h)},${toY(p.v)}`).join(' ');
  const areaD = pathD + ` L${toX(22)},${oy + h} L${toX(6)},${oy + h} Z`;

  return (
    <svg viewBox="0 0 280 140" className="w-full h-auto">
      <line x1={ox} y1={oy + h} x2={ox + w} y2={oy + h} stroke="rgba(255,255,255,0.08)" strokeWidth="0.5" />
      {/* Linha capacidade 100% */}
      <line
        x1={ox}
        y1={toY(100)}
        x2={ox + w}
        y2={toY(100)}
        stroke="rgba(255,255,255,0.15)"
        strokeWidth="0.5"
        strokeDasharray="3,2"
      />
      <text x={ox + w + 2} y={toY(100) + 2} fill="rgba(255,255,255,0.3)" fontSize="5" fontFamily="sans-serif">
        100%
      </text>
      {/* Area */}
      <path d={areaD} fill={P.solid} opacity={0.12} />
      {/* Linha */}
      <path d={pathD} fill="none" stroke={P.solid} strokeWidth="1.5" opacity={0.75} />
      {/* Pico 18h */}
      <circle cx={toX(18)} cy={toY(92)} r="3" fill={P.solid} opacity={0.9} />
      <text
        x={toX(18)}
        y={toY(92) - 6}
        textAnchor="middle"
        fill="rgba(255,255,255,0.9)"
        fontSize="7"
        fontWeight="700"
        fontFamily="sans-serif"
      >
        92%
      </text>
      {/* Vale 14h */}
      <circle cx={toX(14)} cy={toY(15)} r="2" fill={P.solid} opacity={0.4} />
      <text
        x={toX(14)}
        y={toY(15) - 5}
        textAnchor="middle"
        fill="rgba(255,255,255,0.45)"
        fontSize="6"
        fontFamily="sans-serif"
      >
        15%
      </text>
      {/* Labels eixo X */}
      {[6, 10, 14, 18, 22].map((hr) => (
        <text
          key={hr}
          x={toX(hr)}
          y={oy + h + 10}
          textAnchor="middle"
          fill="rgba(255,255,255,0.3)"
          fontSize="5.5"
          fontFamily="sans-serif"
        >
          {hr}h
        </text>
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
        Pico 18h — 77% da capacidade ociosa as 14h
      </text>
    </svg>
  );
};

/* 9. Cascata custo por aluno */
export const ChartAcadCusto = () => {
  const custos = [
    { label: 'Espaco', val: 35, op: 0.85 },
    { label: 'Instrutor', val: 28, op: 0.7 },
    { label: 'Equip.', val: 15, op: 0.55 },
    { label: 'Energia', val: 12, op: 0.45 },
    { label: 'Sistema', val: 8, op: 0.35 },
  ];
  const total = custos.reduce((s, c) => s + c.val, 0); // 98
  const margem = 150 - total; // 52
  /* Aumentar scale para que barras ocupem mais espaco vertical.
     scale=h/110 faz total(98) usar ~80% da altura, margem(52) ~42%.
     Barra total: 98*(95/110)=84.6, topo=oy+h-84.6=14+95-84.6=24.4, label=20.4
     Legenda bottom: oy+h+21=14+95+21=130. contentHeight: 20 a 130=110. offset=(140-110)/2=15.
     Topo em ~20 vs ideal 15. Bom o suficiente. */
  const ox = 14,
    oy = 14,
    w = 252,
    h = 95;
  const bw = w / 7 - 4;
  const scale = h / 110;

  let cum = 0;

  return (
    <svg viewBox="0 0 280 140" className="w-full h-auto">
      <line x1={ox} y1={oy + h} x2={ox + w} y2={oy + h} stroke="rgba(255,255,255,0.08)" strokeWidth="0.5" />
      {/* Blocos empilhados */}
      {custos.map((c, i) => {
        const x = ox + i * (bw + 4) + 2;
        const barH = c.val * scale;
        const y = oy + h - cum * scale - barH;
        cum += c.val;
        return (
          <g key={i}>
            <rect x={x} y={y} width={bw} height={barH} rx="2" fill={P.solid} opacity={c.op} />
            <text
              x={x + bw / 2}
              y={y + barH / 2 + 1}
              textAnchor="middle"
              dominantBaseline="middle"
              fill="rgba(255,255,255,0.85)"
              fontSize="6"
              fontWeight="600"
              fontFamily="sans-serif"
            >
              R${c.val}
            </text>
            <text
              x={x + bw / 2}
              y={oy + h + 9}
              textAnchor="middle"
              fill="rgba(255,255,255,0.4)"
              fontSize="5"
              fontFamily="sans-serif"
            >
              {c.label}
            </text>
          </g>
        );
      })}
      {/* Total */}
      {(() => {
        const xT = ox + 5 * (bw + 4) + 2;
        const barH = total * scale;
        return (
          <g>
            <rect x={xT} y={oy + h - barH} width={bw} height={barH} rx="2" fill={P.solid} opacity={0.5} />
            <text
              x={xT + bw / 2}
              y={oy + h - barH - 4}
              textAnchor="middle"
              fill="rgba(255,255,255,0.7)"
              fontSize="6.5"
              fontWeight="700"
              fontFamily="sans-serif"
            >
              R${total}
            </text>
            <text
              x={xT + bw / 2}
              y={oy + h + 9}
              textAnchor="middle"
              fill="rgba(255,255,255,0.4)"
              fontSize="5"
              fontFamily="sans-serif"
            >
              Total
            </text>
          </g>
        );
      })()}
      {/* Margem */}
      {(() => {
        const xM = ox + 6 * (bw + 4) + 2;
        const barH = margem * scale;
        return (
          <g>
            <rect x={xM} y={oy + h - barH} width={bw} height={barH} rx="2" fill={P.light} opacity={0.7} />
            <text
              x={xM + bw / 2}
              y={oy + h - barH - 4}
              textAnchor="middle"
              fill={P.lighter}
              fontSize="6.5"
              fontWeight="700"
              fontFamily="sans-serif"
            >
              R${margem}
            </text>
            <text
              x={xM + bw / 2}
              y={oy + h + 9}
              textAnchor="middle"
              fill="rgba(255,255,255,0.5)"
              fontSize="5"
              fontFamily="sans-serif"
            >
              Margem
            </text>
          </g>
        );
      })()}
      <text
        x={140}
        y={oy + h + 21}
        textAnchor="middle"
        fill={P.light}
        fontSize="6.5"
        fontWeight="700"
        fontFamily="sans-serif"
      >
        Custo R$98/aluno — Margem R$52 (35%)
      </text>
    </svg>
  );
};

/* 10. Sazonalidade — Matriculas ao longo do ano */
export const ChartAcadSazonalidade = () => {
  const meses = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'];
  const valores = [95, 60, 30, 25, 35, 40, 42, 45, 40, 38, 55, 35];
  const ox = 18,
    oy = 12,
    w = 248,
    h = 90;
  const maxV = 100;
  const toX = (i: number) => ox + (i / (meses.length - 1)) * w;
  const toY = (v: number) => oy + h - (v / maxV) * h;

  const pathD = valores.map((v, i) => `${i === 0 ? 'M' : 'L'}${toX(i)},${toY(v)}`).join(' ');
  const areaD = pathD + ` L${toX(11)},${oy + h} L${toX(0)},${oy + h} Z`;

  return (
    <svg viewBox="0 0 280 140" className="w-full h-auto">
      <line x1={ox} y1={oy + h} x2={ox + w} y2={oy + h} stroke="rgba(255,255,255,0.08)" strokeWidth="0.5" />
      {/* Area */}
      <path d={areaD} fill={P.solid} opacity={0.12} />
      {/* Linha */}
      <path d={pathD} fill="none" stroke={P.solid} strokeWidth="1.5" opacity={0.7} />
      {/* Pico Janeiro */}
      <circle cx={toX(0)} cy={toY(95)} r="3" fill={P.solid} opacity={0.95} />
      <text
        x={toX(0) + 12}
        y={toY(95) + 1}
        fill="rgba(255,255,255,0.9)"
        fontSize="6.5"
        fontWeight="700"
        fontFamily="sans-serif"
      >
        Pico
      </text>
      {/* Vale marco-abril */}
      <circle cx={toX(3)} cy={toY(25)} r="2" fill={P.solid} opacity={0.4} />
      <text
        x={toX(3)}
        y={toY(25) + 10}
        textAnchor="middle"
        fill="rgba(255,255,255,0.4)"
        fontSize="5.5"
        fontFamily="sans-serif"
      >
        Vale
      </text>
      {/* Pico Nov */}
      <circle cx={toX(10)} cy={toY(55)} r="2" fill={P.solid} opacity={0.6} />
      {/* Labels eixo X */}
      {meses.map((m, i) => (
        <text
          key={i}
          x={toX(i)}
          y={oy + h + 9}
          textAnchor="middle"
          fill="rgba(255,255,255,0.3)"
          fontSize="4.5"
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
        fontWeight="700"
        fontFamily="sans-serif"
      >
        Janeiro concentra 3x mais matriculas
      </text>
    </svg>
  );
};

/* 11. Barras horizontais — Modalidades mais populares */
export const ChartAcadServicos = () => {
  const items = [
    { label: 'Musculacao', pct: 62, op: 0.9 },
    { label: 'Funcional', pct: 18, op: 0.65 },
    { label: 'Spinning', pct: 8, op: 0.5 },
    { label: 'Yoga', pct: 5, op: 0.38 },
    { label: 'Pilates', pct: 4, op: 0.3 },
    { label: 'Luta', pct: 3, op: 0.22 },
  ];
  const ox = 58,
    oy = 6,
    w = 170,
    maxPct = 65;
  const rowH = 17,
    gap = 3;

  return (
    <svg viewBox="0 0 280 140" className="w-full h-auto">
      {items.map((it, i) => {
        const y = oy + i * (rowH + gap);
        const barW = (it.pct / maxPct) * w;
        return (
          <g key={i}>
            <text
              x={ox - 4}
              y={y + rowH / 2 + 1}
              textAnchor="end"
              dominantBaseline="middle"
              fill="rgba(255,255,255,0.5)"
              fontSize="6"
              fontFamily="sans-serif"
            >
              {it.label}
            </text>
            <rect x={ox} y={y} width={barW} height={rowH} rx="2" fill={P.solid} opacity={it.op} />
            <text
              x={ox + barW + 5}
              y={y + rowH / 2 + 1}
              dominantBaseline="middle"
              fill="rgba(255,255,255,0.7)"
              fontSize="6.5"
              fontWeight="600"
              fontFamily="sans-serif"
            >
              {it.pct}%
            </text>
          </g>
        );
      })}
      <text x={140} y={134} textAnchor="middle" fill={P.light} fontSize="6.5" fontWeight="700" fontFamily="sans-serif">
        Musculacao domina com 62% dos alunos
      </text>
    </svg>
  );
};

/* 12. Dual gauge — CAC vs LTV */
export const ChartAcadCacLtv = () => {
  /* Centralizado: topo arco cy-r=62-38=24. Bottom legenda=132.
     contentHeight=108. offset=(140-108)/2=16. Topo em 24 vs ideal 16. Bom. */
  const cx1 = 80,
    cx2 = 200,
    cy = 62,
    r = 38;
  const cacVal = 180,
    ltvVal = 1680;
  const cacAngle = 0.35; // percentual do arco
  const ltvAngle = 0.85;

  const arc = (cx: number, pct: number, op: number) => {
    const startA = Math.PI;
    const endA = Math.PI + Math.PI * pct;
    const x1 = cx + r * Math.cos(startA);
    const y1 = cy + r * Math.sin(startA);
    const x2 = cx + r * Math.cos(endA);
    const y2 = cy + r * Math.sin(endA);
    /* O arco preenchido e sempre um sub-arco do semicirculo superior (max 180 graus).
       Para arcos <= 180 graus, large-arc-flag deve ser SEMPRE 0 (arco menor). */
    const large = 0;
    return (
      <g>
        {/* Fundo */}
        <path
          d={`M${cx - r},${cy} A${r},${r} 0 1,1 ${cx + r},${cy}`}
          fill="none"
          stroke={P.solid}
          strokeWidth="6"
          opacity={0.1}
        />
        {/* Preenchido */}
        <path
          d={`M${x1},${y1} A${r},${r} 0 ${large},1 ${x2},${y2}`}
          fill="none"
          stroke={P.solid}
          strokeWidth="6"
          opacity={op}
          strokeLinecap="round"
        />
      </g>
    );
  };

  return (
    <svg viewBox="0 0 280 140" className="w-full h-auto">
      {/* CAC */}
      {arc(cx1, cacAngle, 0.5)}
      <text x={cx1} y={cy - 8} textAnchor="middle" fill="rgba(255,255,255,0.5)" fontSize="6" fontFamily="sans-serif">
        CAC
      </text>
      <text
        x={cx1}
        y={cy + 4}
        textAnchor="middle"
        fill="rgba(255,255,255,0.8)"
        fontSize="10"
        fontWeight="700"
        fontFamily="sans-serif"
      >
        R$180
      </text>
      {/* LTV */}
      {arc(cx2, ltvAngle, 0.85)}
      <text x={cx2} y={cy - 8} textAnchor="middle" fill="rgba(255,255,255,0.5)" fontSize="6" fontFamily="sans-serif">
        LTV
      </text>
      <text
        x={cx2}
        y={cy + 4}
        textAnchor="middle"
        fill="rgba(255,255,255,0.9)"
        fontSize="10"
        fontWeight="700"
        fontFamily="sans-serif"
      >
        R$1.680
      </text>
      {/* ROAS central */}
      <text x={140} y={32} textAnchor="middle" fill={P.lighter} fontSize="13" fontWeight="800" fontFamily="sans-serif">
        9.3x
      </text>
      <text x={140} y={44} textAnchor="middle" fill="rgba(255,255,255,0.4)" fontSize="6" fontFamily="sans-serif">
        ROAS
      </text>
      {/* Legenda */}
      <text
        x={140}
        y={cy + 22}
        textAnchor="middle"
        fill="rgba(255,255,255,0.35)"
        fontSize="5.5"
        fontFamily="sans-serif"
      >
        Media 14 meses de permanencia
      </text>
      <text x={140} y={132} textAnchor="middle" fill={P.light} fontSize="6.5" fontWeight="700" fontFamily="sans-serif">
        Cada R$1 investido retorna R$9,30
      </text>
    </svg>
  );
};

/* 13. Barras verticais — Inadimplencia por atraso */
export const ChartAcadInadimplencia = () => {
  const items = [
    { label: '1 mes', pct: 45, op: 0.5 },
    { label: '2 meses', pct: 25, op: 0.65 },
    { label: '3 meses', pct: 15, op: 0.8 },
    { label: '4+ meses', pct: 15, op: 0.9 },
  ];
  const ox = 40,
    oy = 14,
    w = 200,
    h = 86;
  const bw = w / items.length - 10;
  const scale = h / 50;

  return (
    <svg viewBox="0 0 280 140" className="w-full h-auto">
      <line x1={ox} y1={oy + h} x2={ox + w} y2={oy + h} stroke="rgba(255,255,255,0.08)" strokeWidth="0.5" />
      {items.map((it, i) => {
        const x = ox + i * (bw + 10) + 5;
        const barH = it.pct * scale;
        const y = oy + h - barH;
        return (
          <g key={i}>
            <rect x={x} y={y} width={bw} height={barH} rx="3" fill={P.solid} opacity={it.op} />
            <text
              x={x + bw / 2}
              y={y - 5}
              textAnchor="middle"
              fill="rgba(255,255,255,0.85)"
              fontSize="8"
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
      {/* Acumulacao */}
      <text
        x={ox + w + 18}
        y={oy + h / 2}
        textAnchor="middle"
        fill="rgba(255,255,255,0.3)"
        fontSize="5.5"
        fontFamily="sans-serif"
      >
        Acum.
      </text>
      <text
        x={ox + w + 18}
        y={oy + h / 2 + 10}
        textAnchor="middle"
        fill="rgba(255,255,255,0.55)"
        fontSize="7"
        fontWeight="700"
        fontFamily="sans-serif"
      >
        100%
      </text>
      <text
        x={140}
        y={oy + h + 24}
        textAnchor="middle"
        fill={P.light}
        fontSize="6.5"
        fontWeight="700"
        fontFamily="sans-serif"
      >
        45% da inadimplencia e de apenas 1 mes
      </text>
    </svg>
  );
};

/* 14. Before/After — Captacao Tradicional vs Digital+IA */
export const ChartAcadDigital = () => {
  /* Centralizado: label trad em y1-3=17. Bottom legenda=132.
     contentHeight=115. offset=(140-115)/2=12.5. Topo em 17 vs ideal 12.5. Bom. */
  const ox = 20,
    oy = 12,
    w = 240,
    h = 80;
  const barH = 28;
  const val1 = 15,
    val2 = 42;
  const maxVal = 48;
  const w1 = (val1 / maxVal) * w;
  const w2 = (val2 / maxVal) * w;
  const y1 = oy + 8;
  const y2 = y1 + barH + 14;

  return (
    <svg viewBox="0 0 280 140" className="w-full h-auto">
      {/* Label antes */}
      <text x={ox} y={y1 - 3} fill="rgba(255,255,255,0.4)" fontSize="6" fontFamily="sans-serif">
        Tradicional
      </text>
      <rect x={ox} y={y1} width={w1} height={barH} rx="3" fill={P.solid} opacity={0.35} />
      <text
        x={ox + w1 / 2}
        y={y1 + barH / 2 + 1}
        textAnchor="middle"
        dominantBaseline="middle"
        fill="rgba(255,255,255,0.7)"
        fontSize="8"
        fontWeight="700"
        fontFamily="sans-serif"
      >
        15 matr/mes
      </text>
      {/* Label depois */}
      <text x={ox} y={y2 - 3} fill="rgba(255,255,255,0.5)" fontSize="6" fontFamily="sans-serif">
        Digital + IA
      </text>
      <rect x={ox} y={y2} width={w2} height={barH} rx="3" fill={P.solid} opacity={0.85} />
      <text
        x={ox + w2 / 2}
        y={y2 + barH / 2 + 1}
        textAnchor="middle"
        dominantBaseline="middle"
        fill="rgba(255,255,255,0.95)"
        fontSize="8"
        fontWeight="700"
        fontFamily="sans-serif"
      >
        42 matr/mes
      </text>
      {/* Uplift */}
      <text
        x={ox + w2 + 10}
        y={y2 + barH / 2 + 1}
        dominantBaseline="middle"
        fill={P.lighter}
        fontSize="12"
        fontWeight="800"
        fontFamily="sans-serif"
      >
        +180%
      </text>
      {/* Seta conectora */}
      <line
        x1={ox + w1 + 5}
        y1={y1 + barH}
        x2={ox + w2 / 2}
        y2={y2}
        stroke="rgba(255,255,255,0.15)"
        strokeWidth="0.8"
        strokeDasharray="3,2"
      />
      <text x={140} y={132} textAnchor="middle" fill={P.light} fontSize="6.5" fontWeight="700" fontFamily="sans-serif">
        IA qualifica leads e triplica matriculas
      </text>
    </svg>
  );
};
