import { useRef, useEffect, useCallback, useState } from 'react';

/* ============================================================
   TIPOS
   ============================================================ */

interface MazeAIProps {
  width?: number;
  height?: number;
  className?: string;
  portrait?: boolean;
}

interface Point {
  x: number;
  y: number;
}

/* ============================================================
   CONSTANTES
   ============================================================ */

const COLS = 31;
const ROWS = 31;
const START: Point = { x: 1, y: 1 };
const GOAL: Point = { x: COLS - 2, y: ROWS - 2 };

// Timing
const START_DELAY = 0.5;
const FADE_IN_TIME = 0.6;
const DFS_TARGET_TIME = 22;

// Ciclo AI: BFS explora com ramificacoes, depois desenha caminho
const AI_EXPLORE_SPEED = 220; // celulas BFS por segundo (ramificacoes visiveis)
const AI_PATH_PAUSE = 0.4; // pausa quando BFS encontra goal
const AI_PATH_DRAW_TIME = 1.2;
const AI_GLOW_PAUSE = 0.5;
const AI_FADE_TIME = 0.3;
const AI_PRE_DELAY = 0.2;

// Cores
const COLORS = {
  mazeWall: 'rgba(255,255,255,0.15)',
  divider: 'rgba(255,255,255,0.08)',
  // DFS (sem IA)
  noaiCore: '#FFB07A',
  noaiAlpha: 0.92,
  noaiGlow: 'rgba(255,176,122,0.25)',
  noaiDeadAlpha: 0.28,
  noaiDeadColor: 'rgba(255,176,122,0.3)',
  // AI path
  gradStops: [
    { pos: 0.0, color: '#F97171' },
    { pos: 0.5, color: '#C084FC' },
    { pos: 1.0, color: '#8B5CF6' },
  ] as const,
  lineGlow: 0.8,
  lineCore: 0.42,
  headCore: '#FFF',
  goalColor: 'rgba(255,255,255,0.5)',
  goalMaxAlpha: 0.55,
  xColor: 'rgba(255,255,255,0.18)',
  labelBg: 'rgba(0,0,0,0.7)',
};

// Zona do label no centro
const LABEL_ZONE_W = 11;
const LABEL_ZONE_H = 5;
const LZ_X1 = Math.floor((COLS - LABEL_ZONE_W) / 2);
const LZ_Y1 = Math.floor((ROWS - LABEL_ZONE_H) / 2);
const LZ_Y2 = LZ_Y1 + LABEL_ZONE_H;

/* ============================================================
   HELPERS
   ============================================================ */

const ptKey = (p: Point): string => `${p.x},${p.y}`;

function neighbors4(p: Point, g: number[][]): Point[] {
  const out: Point[] = [];
  for (const [dx, dy] of [
    [1, 0],
    [-1, 0],
    [0, 1],
    [0, -1],
  ]) {
    const nx = p.x + dx;
    const ny = p.y + dy;
    if (nx >= 0 && ny >= 0 && nx < COLS && ny < ROWS && g[ny][nx] === 1) {
      out.push({ x: nx, y: ny });
    }
  }
  return out;
}

function clearLabelZone(g: number[][]) {
  for (let y = LZ_Y1; y < LZ_Y2; y++) {
    for (let x = LZ_X1; x < LZ_X1 + LABEL_ZONE_W; x++) {
      g[y][x] = 0;
    }
  }
}

/** Verifica se START conecta ao GOAL */
function isConnected(grid: number[][]): boolean {
  const visited = new Set<string>([ptKey(START)]);
  const queue: Point[] = [{ ...START }];
  let qi = 0;
  while (qi < queue.length) {
    const cur = queue[qi++];
    if (cur.x === GOAL.x && cur.y === GOAL.y) return true;
    for (const nb of neighbors4(cur, grid)) {
      const k = ptKey(nb);
      if (!visited.has(k)) {
        visited.add(k);
        queue.push(nb);
      }
    }
  }
  return false;
}

function formatTime(secs: number): string {
  const m = Math.floor(secs / 60);
  const s = Math.floor(secs % 60);
  const ms = Math.floor((secs % 1) * 100);
  return (m > 0 ? m + ':' : '') + (m > 0 ? String(s).padStart(2, '0') : String(s)) + '.' + String(ms).padStart(2, '0');
}

function drawRoundRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.arcTo(x + w, y, x + w, y + r, r);
  ctx.lineTo(x + w, y + h - r);
  ctx.arcTo(x + w, y + h, x + w - r, y + h, r);
  ctx.lineTo(x + r, y + h);
  ctx.arcTo(x, y + h, x, y + h - r, r);
  ctx.lineTo(x, y + r);
  ctx.arcTo(x, y, x + r, y, r);
  ctx.closePath();
}

/* Easing suave */
function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

/* ============================================================
   GERACAO DE LABIRINTO
   ============================================================ */

function buildMaze(): number[][] {
  // Loop ate gerar maze conectado (label zone pode desconectar START do GOAL)
  for (let attempt = 0; attempt < 50; attempt++) {
    const grid = Array.from({ length: ROWS }, () => Array(COLS).fill(0) as number[]);
    const carve = (x: number, y: number) => {
      grid[y][x] = 1;
    };
    carve(START.x, START.y);
    const stk: Point[] = [{ ...START }];
    const dirs = [
      [2, 0],
      [-2, 0],
      [0, 2],
      [0, -2],
    ];
    const inB = (x: number, y: number) => x > 0 && y > 0 && x < COLS - 1 && y < ROWS - 1;

    while (stk.length) {
      const cur = stk[stk.length - 1];
      const shuffled = dirs.slice().sort(() => Math.random() - 0.5);
      let moved = false;
      for (const [dx, dy] of shuffled) {
        const nx = cur.x + dx;
        const ny = cur.y + dy;
        if (!inB(nx, ny) || grid[ny][nx] === 1) continue;
        carve(cur.x + dx / 2, cur.y + dy / 2);
        carve(nx, ny);
        stk.push({ x: nx, y: ny });
        moved = true;
        break;
      }
      if (!moved) stk.pop();
    }

    grid[GOAL.y][GOAL.x] = 1;
    if (grid[GOAL.y][GOAL.x - 1] === 0) grid[GOAL.y][GOAL.x - 1] = 1;

    // Braid menos agressivo para criar mais dead-ends (DFS erra mais)
    braidMaze(grid, 0.1 + Math.random() * 0.15);
    clearLabelZone(grid);

    // Verifica conectividade: START deve alcancar GOAL
    if (isConnected(grid)) return grid;
  }

  // Fallback: retorna ultimo maze mesmo sem conexao (raro)
  const grid = Array.from({ length: ROWS }, () => Array(COLS).fill(0) as number[]);
  grid[START.y][START.x] = 1;
  grid[GOAL.y][GOAL.x] = 1;
  return grid;
}

function braidMaze(grid: number[][], prob: number) {
  const isP = (x: number, y: number) => grid[y]?.[x] === 1;
  const dirs = [
    [1, 0],
    [-1, 0],
    [0, 1],
    [0, -1],
  ];
  for (let y = 1; y < ROWS - 1; y++) {
    for (let x = 1; x < COLS - 1; x++) {
      if (!isP(x, y)) continue;
      const nbs = dirs.filter(([dx, dy]) => isP(x + dx, y + dy));
      if (nbs.length !== 1 || Math.random() > prob) continue;
      const cands: { wx: number; wy: number }[] = [];
      for (const [dx, dy] of dirs) {
        const wx = x + dx,
          wy = y + dy,
          bx = x + 2 * dx,
          by = y + 2 * dy;
        if (wx <= 0 || wy <= 0 || wx >= COLS - 1 || wy >= ROWS - 1) continue;
        if (bx <= 0 || by <= 0 || bx >= COLS - 1 || by >= ROWS - 1) continue;
        if (grid[wy][wx] === 0 && grid[by][bx] === 1) cands.push({ wx, wy });
      }
      if (cands.length) {
        const pick = cands[Math.floor(Math.random() * cands.length)];
        grid[pick.wy][pick.wx] = 1;
      }
    }
  }
}

/* ============================================================
   BFS - calcula caminho otimo
   ============================================================ */

function findShortestPath(grid: number[][]): Point[] {
  const parent = new Map<string, string>();
  const visited = new Set<string>();
  visited.add(ptKey(START));
  const queue: Point[] = [{ ...START }];
  let qi = 0;

  while (qi < queue.length) {
    const cur = queue[qi++];
    if (cur.x === GOAL.x && cur.y === GOAL.y) break;
    for (const nb of neighbors4(cur, grid)) {
      const k = ptKey(nb);
      if (visited.has(k)) continue;
      visited.add(k);
      parent.set(k, ptKey(cur));
      queue.push(nb);
    }
  }

  // Reconstroi caminho
  const path: Point[] = [];
  let curK = ptKey(GOAL);
  // Se goal nao tem parent, tenta vizinho
  if (!parent.has(curK)) {
    for (const n of neighbors4(GOAL, grid)) {
      if (parent.has(ptKey(n))) {
        path.push({ ...GOAL });
        curK = ptKey(n);
        break;
      }
    }
  }
  path.push({ ...GOAL });
  while (curK !== ptKey(START) && parent.has(curK)) {
    const [x, y] = curK.split(',').map(Number);
    path.push({ x, y });
    curK = parent.get(curK)!;
  }
  path.push({ ...START });
  return path.reverse();
}

/* ============================================================
   BFS COM EXPLORACAO - retorna ordem de visita + caminho
   ============================================================ */

type BfsCell = { x: number; y: number; px: number; py: number };

function bfsExplore(grid: number[][]): { cells: BfsCell[]; path: Point[] } {
  const visited = new Set<string>([ptKey(START)]);
  const parentMap = new Map<string, Point>();
  const queue: Point[] = [{ ...START }];
  const cells: BfsCell[] = [{ x: START.x, y: START.y, px: -1, py: -1 }];
  let qi = 0;
  let goalFound = false;

  while (qi < queue.length) {
    const cur = queue[qi++];
    if (cur.x === GOAL.x && cur.y === GOAL.y) {
      goalFound = true;
      break;
    }
    for (const nb of neighbors4(cur, grid)) {
      const k = ptKey(nb);
      if (visited.has(k)) continue;
      visited.add(k);
      parentMap.set(k, { ...cur });
      queue.push(nb);
      cells.push({ x: nb.x, y: nb.y, px: cur.x, py: cur.y });
    }
  }

  // Reconstroi caminho
  const path: Point[] = [];
  if (goalFound || parentMap.has(ptKey(GOAL))) {
    let ck = ptKey(GOAL);
    path.push({ ...GOAL });
    while (parentMap.has(ck)) {
      const p = parentMap.get(ck)!;
      path.push(p);
      ck = ptKey(p);
    }
    path.reverse();
  } else {
    // Fallback: tenta vizinho do goal
    for (const n of neighbors4(GOAL, grid)) {
      if (parentMap.has(ptKey(n))) {
        path.push({ ...GOAL });
        let ck = ptKey(n);
        path.push(n);
        while (parentMap.has(ck)) {
          const p = parentMap.get(ck)!;
          path.push(p);
          ck = ptKey(p);
        }
        path.reverse();
        break;
      }
    }
  }

  return { cells, path };
}

/* ============================================================
   COMPONENTE PRINCIPAL
   ============================================================ */

const MazeAI = ({ width, height, className = '', portrait }: MazeAIProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const isVisibleRef = useRef(false);
  const animFrameRef = useRef<number>(0);
  const initializedRef = useRef(false);
  const stoppedRef = useRef(false);
  const [status, setStatus] = useState<'running' | 'stopped' | 'done'>('running');

  const runAnimation = useCallback(() => {
    stoppedRef.current = false;
    setStatus('running');
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rect = container.getBoundingClientRect();
    // Se container ainda nao tem dimensoes (lazy load), retry no proximo frame
    if (!width && !height && (rect.width < 10 || rect.height < 10)) {
      requestAnimationFrame(() => runAnimation());
      return;
    }
    const containerW = width || rect.width || 600;
    const containerH = height || rect.height || 400;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = Math.floor(containerW * dpr);
    canvas.height = Math.floor(containerH * dpr);
    canvas.style.width = containerW + 'px';
    canvas.style.height = containerH + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const W = containerW;
    const H = containerH;

    // Layout - retrato (mobile empilhado) vs paisagem (lado a lado)
    const isPortrait = portrait !== undefined ? portrait : H > W * 1.1;
    const gap = Math.max(12, isPortrait ? H * 0.02 : W * 0.03);
    const scoreH = 42;

    let cell: number, mazeW: number, mazeH: number;
    let leftX: number, rightX: number, leftOy: number, rightOy: number;

    if (isPortrait) {
      // Empilhado: 1 maze por linha, ocupa quase toda a largura
      const mcw = Math.floor((W - 8) / COLS);
      const mch = Math.floor((H - 2 * scoreH - gap - 8) / (2 * ROWS));
      cell = Math.max(3, Math.min(12, Math.min(mcw, mch)));
      mazeW = COLS * cell;
      mazeH = ROWS * cell;
      leftX = Math.floor((W - mazeW) / 2);
      rightX = leftX;
      const totalH = 2 * mazeH + 2 * scoreH + gap;
      leftOy = Math.floor((H - totalH) / 2);
      rightOy = leftOy + mazeH + scoreH + gap;
    } else {
      // Lado a lado (original)
      const usableW = W - gap - 24;
      const mcw = Math.floor(usableW / (2 * COLS));
      const mch = Math.floor((H - scoreH - 20) / ROWS);
      cell = Math.max(3, Math.min(12, Math.min(mcw, mch)));
      mazeW = COLS * cell;
      mazeH = ROWS * cell;
      leftX = Math.floor((W - 2 * mazeW - gap) / 2);
      rightX = leftX + mazeW + gap;
      const totalH = mazeH + scoreH;
      leftOy = Math.floor((H - totalH) / 2);
      rightOy = leftOy;
    }

    const cellCenter = (p: Point) => ({
      x: p.x * cell + cell / 2,
      y: p.y * cell + cell / 2,
    });

    // ===== Render maze walls offscreen =====
    function renderMazeImage(g: number[][]): HTMLCanvasElement {
      const off = document.createElement('canvas');
      off.width = Math.floor(mazeW * dpr);
      off.height = Math.floor(mazeH * dpr);
      const o = off.getContext('2d')!;
      o.setTransform(dpr, 0, 0, dpr, 0, 0);
      o.clearRect(0, 0, mazeW, mazeH);
      o.strokeStyle = COLORS.mazeWall;
      o.lineWidth = 1;
      for (let y = 0; y < ROWS; y++) {
        for (let x = 0; x < COLS; x++) {
          if (g[y][x] !== 1) continue;
          const x0 = x * cell,
            y0 = y * cell,
            x1 = x0 + cell,
            y1 = y0 + cell;
          if (y === 0 || g[y - 1][x] === 0) {
            o.beginPath();
            o.moveTo(x0, y0);
            o.lineTo(x1, y0);
            o.stroke();
          }
          if (y === ROWS - 1 || g[y + 1]?.[x] === 0) {
            o.beginPath();
            o.moveTo(x0, y1);
            o.lineTo(x1, y1);
            o.stroke();
          }
          if (x === 0 || g[y][x - 1] === 0) {
            o.beginPath();
            o.moveTo(x0, y0);
            o.lineTo(x0, y1);
            o.stroke();
          }
          if (x === COLS - 1 || g[y][x + 1] === 0) {
            o.beginPath();
            o.moveTo(x1, y0);
            o.lineTo(x1, y1);
            o.stroke();
          }
        }
      }
      return off;
    }

    function createOffscreen(): [HTMLCanvasElement, CanvasRenderingContext2D] {
      const c = document.createElement('canvas');
      c.width = Math.floor(mazeW * dpr);
      c.height = Math.floor(mazeH * dpr);
      const cx = c.getContext('2d')!;
      cx.setTransform(dpr, 0, 0, dpr, 0, 0);
      return [c, cx];
    }

    // ===== Mazes =====
    const gridL = buildMaze();
    let gridR = buildMaze();
    const mazeImgL = renderMazeImage(gridL);
    let mazeImgR = renderMazeImage(gridR);

    // DFS offscreen
    const [L_deadCvs, L_deadCtx] = createOffscreen();
    // BFS exploration offscreen
    const [R_exploreCvs, R_exploreCtx] = createOffscreen();

    // ===== Pre-simula DFS para replay =====
    // Bias: nos primeiros passos, prefere vizinhos LONGE do goal (mais erros)
    function preSimulateDFS(): number[] {
      const stack: Point[] = [{ ...START }];
      const visited = new Set([ptKey(START)]);
      const choices: number[] = [];
      let stepCount = 0;
      const BIAS_STEPS = 60; // nos primeiros 60 passos, evita ir direto ao goal

      while (stack.length > 0) {
        const cur = stack[stack.length - 1];
        if (cur.x === GOAL.x && cur.y === GOAL.y) break;
        const nbs = neighbors4(cur, gridL).filter((n) => !visited.has(ptKey(n)));
        if (nbs.length) {
          let idx: number;
          if (stepCount < BIAS_STEPS && nbs.length > 1) {
            // Ordena por distancia ao goal (mais longe primeiro)
            const scored = nbs.map((n, i) => ({
              i,
              dist: Math.abs(n.x - GOAL.x) + Math.abs(n.y - GOAL.y),
            }));
            scored.sort((a, b) => b.dist - a.dist);
            // 70% chance de ir para o mais longe, 30% aleatorio
            if (Math.random() < 0.7) {
              idx = scored[0].i;
            } else {
              idx = Math.floor(Math.random() * nbs.length);
            }
          } else {
            idx = Math.floor(Math.random() * nbs.length);
          }
          choices.push(idx);
          visited.add(ptKey(nbs[idx]));
          stack.push({ ...nbs[idx] });
          stepCount++;
        } else {
          choices.push(-1);
          stack.pop();
        }
      }
      return choices;
    }

    const L_randomChoices = preSimulateDFS();

    // ===== BFS exploracao + caminho R =====
    let R_bfs = bfsExplore(gridR);
    let R_pathCoords: Point[] = R_bfs.path.map((p) => cellCenter(p));

    // ===== Calibra velocidade DFS =====
    const dfsTime = DFS_TARGET_TIME - START_DELAY - 1;
    const NO_AI_SPEED = L_randomChoices.length / Math.max(3, dfsTime);

    // ===== Estado da animacao =====
    let t0 = 0;
    let last = 0;
    let fadeInAlpha = 0;

    // --- DFS (esquerda) ---
    let L_timer = 0;
    let L_timerStopped = false;
    let L_choiceIdx = 0;
    let L_stack: Point[] = [{ ...START }];
    let L_visited = new Set([ptKey(START)]);
    let L_reachedGoal = false;
    let L_animFrom: Point = { ...START };
    let L_animTo: Point = { ...START };
    let L_animProg = 1;
    let L_isForward = true;

    // --- AI (direita) - BFS explora, depois desenha caminho ---
    // Fases: 'waiting' -> 'exploring' -> 'pathPause' -> 'tracing' -> 'glowing' -> 'fading'
    let R_phase: 'waiting' | 'exploring' | 'pathPause' | 'tracing' | 'glowing' | 'fading' = 'waiting';
    let R_phaseTimer = AI_PRE_DELAY;
    let R_exploreCount = 0; // quantas celulas BFS ja reveladas
    let R_lastExploreDrawn = 0; // quantas ja desenhadas no offscreen
    let R_drawProgress = 0;
    let R_fadeAlpha = 1;
    let R_mazesCompleted = 0;
    let R_counterFlash = 0;
    let allDone = false;

    // ===== Reset R para novo maze =====
    function resetRightSide() {
      gridR = buildMaze();
      mazeImgR = renderMazeImage(gridR);
      R_bfs = bfsExplore(gridR);
      R_pathCoords = R_bfs.path.map((p) => cellCenter(p));
      R_phase = 'waiting';
      R_phaseTimer = AI_PRE_DELAY;
      R_exploreCount = 0;
      R_lastExploreDrawn = 0;
      R_drawProgress = 0;
      R_fadeAlpha = 1;
      R_exploreCtx.clearRect(0, 0, mazeW, mazeH);
    }

    // ===== DFS step =====
    function dfsStep() {
      if (L_reachedGoal) return;
      if (L_choiceIdx >= L_randomChoices.length) {
        L_reachedGoal = true;
        L_timerStopped = true;
        return;
      }
      const cur = L_stack[L_stack.length - 1];
      if (cur.x === GOAL.x && cur.y === GOAL.y) {
        L_reachedGoal = true;
        L_timerStopped = true;
        return;
      }

      const choice = L_randomChoices[L_choiceIdx++];
      const nbs = neighbors4(cur, gridL).filter((n) => !L_visited.has(ptKey(n)));

      if (choice >= 0 && nbs.length) {
        const n = nbs[Math.min(choice, nbs.length - 1)];
        L_visited.add(ptKey(n));
        L_animFrom = { ...cur };
        L_animTo = { ...n };
        L_animProg = 0;
        L_isForward = true;
        L_stack.push(n);
      } else {
        // Backtrack
        if (L_stack.length >= 2) {
          const prev = L_stack[L_stack.length - 2];
          const a = cellCenter(cur);
          const b = cellCenter(prev);
          L_deadCtx.save();
          L_deadCtx.globalAlpha = COLORS.noaiDeadAlpha;
          L_deadCtx.strokeStyle = COLORS.noaiDeadColor;
          L_deadCtx.lineWidth = Math.max(1.5, cell * COLORS.lineCore);
          L_deadCtx.lineCap = 'round';
          L_deadCtx.beginPath();
          L_deadCtx.moveTo(a.x, a.y);
          L_deadCtx.lineTo(b.x, b.y);
          L_deadCtx.stroke();
          L_deadCtx.restore();
        }
        // X no dead end
        const cc = cellCenter(cur);
        const s = Math.max(2.5, cell * 0.18);
        L_deadCtx.save();
        L_deadCtx.globalAlpha = 0.25;
        L_deadCtx.strokeStyle = COLORS.xColor;
        L_deadCtx.lineWidth = Math.max(0.9, cell * 0.12);
        L_deadCtx.lineCap = 'round';
        L_deadCtx.beginPath();
        L_deadCtx.moveTo(cc.x - s, cc.y - s);
        L_deadCtx.lineTo(cc.x + s, cc.y + s);
        L_deadCtx.moveTo(cc.x + s, cc.y - s);
        L_deadCtx.lineTo(cc.x - s, cc.y + s);
        L_deadCtx.stroke();
        L_deadCtx.restore();

        L_stack.pop();
        if (!L_stack.length) {
          L_stack = [{ ...START }];
          L_animProg = 1;
          return;
        }
        L_animFrom = { ...cur };
        L_animTo = { ...L_stack[L_stack.length - 1] };
        L_animProg = 0;
        L_isForward = false;
      }
    }

    function stepLeft(dt: number) {
      if (L_reachedGoal) return;
      let budget = dt * NO_AI_SPEED;
      while (budget > 0 && !L_reachedGoal) {
        const needed = 1 - L_animProg;
        if (budget >= needed) {
          budget -= needed;
          L_animProg = 1;
          dfsStep();
        } else {
          L_animProg += budget;
          budget = 0;
        }
      }
    }

    // ===== Head =====
    function drawHead(x: number, y: number, color: string) {
      const r = Math.max(2.5, cell * 0.35);
      ctx.save();
      ctx.globalAlpha = 0.35;
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(x, y, r * 1.8, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
      ctx.save();
      ctx.globalAlpha = 0.95;
      ctx.fillStyle = COLORS.headCore;
      ctx.beginPath();
      ctx.arc(x, y, r * 0.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // ===== Desenho DFS (esquerda) =====
    function drawLeft() {
      ctx.save();
      ctx.translate(leftX, leftOy);
      ctx.drawImage(L_deadCvs, 0, 0, mazeW, mazeH);

      const pathLen = L_isForward && L_animProg < 1 ? L_stack.length - 1 : L_stack.length;
      const glowW = Math.max(2.6, cell * COLORS.lineGlow);
      const coreW = Math.max(1.25, cell * COLORS.lineCore);

      if (pathLen >= 2) {
        // Glow
        ctx.globalAlpha = 0.25;
        ctx.strokeStyle = COLORS.noaiGlow;
        ctx.lineWidth = glowW;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.beginPath();
        let p = cellCenter(L_stack[0]);
        ctx.moveTo(p.x, p.y);
        for (let i = 1; i < pathLen; i++) {
          p = cellCenter(L_stack[i]);
          ctx.lineTo(p.x, p.y);
        }
        ctx.stroke();

        // Core
        ctx.globalAlpha = COLORS.noaiAlpha;
        ctx.strokeStyle = COLORS.noaiCore;
        ctx.lineWidth = coreW;
        ctx.beginPath();
        p = cellCenter(L_stack[0]);
        ctx.moveTo(p.x, p.y);
        for (let i = 1; i < pathLen; i++) {
          p = cellCenter(L_stack[i]);
          ctx.lineTo(p.x, p.y);
        }
        ctx.stroke();
      }

      // Segmento animado
      if (L_isForward && L_animProg > 0 && L_animProg < 1) {
        const a = cellCenter(L_animFrom);
        const b = cellCenter(L_animTo);
        const mx = a.x + (b.x - a.x) * L_animProg;
        const my = a.y + (b.y - a.y) * L_animProg;
        ctx.globalAlpha = 0.25;
        ctx.strokeStyle = COLORS.noaiGlow;
        ctx.lineWidth = glowW;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(mx, my);
        ctx.stroke();
        ctx.globalAlpha = COLORS.noaiAlpha;
        ctx.strokeStyle = COLORS.noaiCore;
        ctx.lineWidth = coreW;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(mx, my);
        ctx.stroke();
      }

      // Head
      if (!L_reachedGoal) {
        let hx: number, hy: number;
        if (L_animProg < 1) {
          const a = cellCenter(L_animFrom);
          const b = cellCenter(L_animTo);
          hx = a.x + (b.x - a.x) * L_animProg;
          hy = a.y + (b.y - a.y) * L_animProg;
        } else {
          const p = cellCenter(L_stack[L_stack.length - 1]);
          hx = p.x;
          hy = p.y;
        }
        drawHead(hx, hy, COLORS.noaiCore);
      }
      ctx.restore();
    }

    // ===== Step AI (direita) - BFS explora, depois traça caminho =====
    function stepRight(dt: number) {
      if (allDone) return;

      switch (R_phase) {
        case 'waiting':
          R_phaseTimer -= dt;
          if (R_phaseTimer <= 0) {
            R_phase = 'exploring';
            R_exploreCount = 0;
          }
          break;

        case 'exploring': {
          R_exploreCount += dt * AI_EXPLORE_SPEED;
          // Desenha novas celulas no offscreen incrementalmente
          const count = Math.min(Math.floor(R_exploreCount), R_bfs.cells.length);
          const lineW = Math.max(1, cell * 0.3);
          while (R_lastExploreDrawn < count) {
            const c = R_bfs.cells[R_lastExploreDrawn];
            if (c.px >= 0) {
              const from = cellCenter({ x: c.px, y: c.py });
              const to = cellCenter({ x: c.x, y: c.y });
              R_exploreCtx.globalAlpha = 0.18;
              R_exploreCtx.strokeStyle = '#8B5CF6';
              R_exploreCtx.lineWidth = lineW;
              R_exploreCtx.lineCap = 'round';
              R_exploreCtx.beginPath();
              R_exploreCtx.moveTo(from.x, from.y);
              R_exploreCtx.lineTo(to.x, to.y);
              R_exploreCtx.stroke();
            }
            R_lastExploreDrawn++;
          }
          if (R_exploreCount >= R_bfs.cells.length) {
            R_exploreCount = R_bfs.cells.length;
            R_phase = 'pathPause';
            R_phaseTimer = AI_PATH_PAUSE;
          }
          break;
        }

        case 'pathPause':
          R_phaseTimer -= dt;
          if (R_phaseTimer <= 0) {
            R_phase = 'tracing';
            R_drawProgress = 0;
          }
          break;

        case 'tracing':
          R_drawProgress += dt / AI_PATH_DRAW_TIME;
          if (R_drawProgress >= 1) {
            R_drawProgress = 1;
            R_phase = 'glowing';
            R_phaseTimer = AI_GLOW_PAUSE;
            R_mazesCompleted++;
            R_counterFlash = 1.0;
          }
          break;

        case 'glowing':
          R_phaseTimer -= dt;
          if (R_phaseTimer <= 0) {
            R_phase = 'fading';
            R_fadeAlpha = 1;
          }
          break;

        case 'fading':
          R_fadeAlpha -= dt / AI_FADE_TIME;
          if (R_fadeAlpha <= 0) {
            R_fadeAlpha = 0;
            resetRightSide();
          }
          break;
      }

      R_counterFlash = Math.max(0, R_counterFlash - dt * 2.5);
    }

    // ===== Desenho AI (direita): BFS exploração + caminho =====
    function drawRight() {
      ctx.save();
      ctx.translate(rightX, rightOy);

      const alpha = R_phase === 'fading' ? R_fadeAlpha : 1;

      // 1) Desenha exploração BFS (offscreen canvas com ramificações)
      if (R_lastExploreDrawn > 0) {
        ctx.globalAlpha = alpha;
        ctx.drawImage(R_exploreCvs, 0, 0, mazeW, mazeH);
      }

      // 2) Fronteira brilhante (ultimas celulas exploradas)
      if (R_phase === 'exploring') {
        const count = Math.min(Math.floor(R_exploreCount), R_bfs.cells.length);
        const frontierStart = Math.max(0, count - 12);
        const lineW = Math.max(1.2, cell * 0.35);
        for (let i = frontierStart; i < count; i++) {
          const c = R_bfs.cells[i];
          if (c.px < 0) continue;
          const from = cellCenter({ x: c.px, y: c.py });
          const to = cellCenter({ x: c.x, y: c.y });
          const fade = (i - frontierStart) / 12;
          ctx.globalAlpha = (0.15 + 0.35 * fade) * alpha;
          ctx.strokeStyle = '#C084FC';
          ctx.lineWidth = lineW;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(from.x, from.y);
          ctx.lineTo(to.x, to.y);
          ctx.stroke();
        }
        // Head na fronteira
        if (count > 0) {
          const tip = R_bfs.cells[count - 1];
          const tc = cellCenter({ x: tip.x, y: tip.y });
          ctx.globalAlpha = alpha;
          drawHead(tc.x, tc.y, '#C084FC');
        }
      }

      // 3) Caminho otimo (fases tracing/glowing/fading)
      if ((R_phase === 'tracing' || R_phase === 'glowing' || R_phase === 'fading') && R_pathCoords.length >= 2) {
        const easedProgress = easeInOutCubic(R_drawProgress);
        const totalLen = R_pathCoords.length;
        const showCount = Math.floor(easedProgress * totalLen);
        const frac = easedProgress * totalLen - showCount;

        if (showCount >= 1) {
          const s = R_pathCoords[0];
          const e = R_pathCoords[R_pathCoords.length - 1];
          const grad = ctx.createLinearGradient(s.x, s.y, e.x, e.y);
          for (const stop of COLORS.gradStops) grad.addColorStop(stop.pos, stop.color);

          const glowW = Math.max(3.0, cell * COLORS.lineGlow);
          const coreW = Math.max(1.5, cell * COLORS.lineCore * 1.2);

          // Glow
          ctx.globalAlpha = 0.3 * alpha;
          ctx.strokeStyle = grad;
          ctx.lineWidth = glowW * 1.5;
          ctx.lineCap = 'round';
          ctx.lineJoin = 'round';
          ctx.beginPath();
          ctx.moveTo(R_pathCoords[0].x, R_pathCoords[0].y);
          for (let i = 1; i < showCount && i < totalLen; i++) ctx.lineTo(R_pathCoords[i].x, R_pathCoords[i].y);
          if (showCount < totalLen && frac > 0) {
            const from = R_pathCoords[showCount - 1],
              to = R_pathCoords[showCount];
            ctx.lineTo(from.x + (to.x - from.x) * frac, from.y + (to.y - from.y) * frac);
          }
          ctx.stroke();

          // Core
          ctx.globalAlpha = 0.95 * alpha;
          ctx.strokeStyle = grad;
          ctx.lineWidth = coreW;
          ctx.beginPath();
          ctx.moveTo(R_pathCoords[0].x, R_pathCoords[0].y);
          for (let i = 1; i < showCount && i < totalLen; i++) ctx.lineTo(R_pathCoords[i].x, R_pathCoords[i].y);
          if (showCount < totalLen && frac > 0) {
            const from = R_pathCoords[showCount - 1],
              to = R_pathCoords[showCount];
            ctx.lineTo(from.x + (to.x - from.x) * frac, from.y + (to.y - from.y) * frac);
          }
          ctx.stroke();

          // Head
          if (R_phase === 'tracing' && showCount >= 1) {
            let hx: number, hy: number;
            if (showCount < totalLen && frac > 0) {
              const from = R_pathCoords[showCount - 1],
                to = R_pathCoords[showCount];
              hx = from.x + (to.x - from.x) * frac;
              hy = from.y + (to.y - from.y) * frac;
            } else {
              const last = R_pathCoords[Math.min(showCount - 1, totalLen - 1)];
              hx = last.x;
              hy = last.y;
            }
            const t = showCount / totalLen;
            const tipColor = t < 0.33 ? '#F97171' : t < 0.66 ? '#C084FC' : '#8B5CF6';
            ctx.globalAlpha = alpha;
            drawHead(hx, hy, tipColor);
          }
        }
      }

      ctx.restore();
    }

    // ===== Goal pulsante =====
    function drawGoalPulse(elapsed: number) {
      const pulse = 0.4 + 0.6 * Math.abs(Math.sin(elapsed * 1.8));
      const alpha = COLORS.goalMaxAlpha * pulse;
      const r = Math.max(2.5, cell * 0.32) * (0.8 + 0.4 * pulse);
      const gc = cellCenter(GOAL);

      for (const [ox, oy] of [
        [leftX, leftOy],
        [rightX, rightOy],
      ] as const) {
        ctx.save();
        ctx.translate(ox, oy);
        ctx.globalAlpha = alpha * 0.3;
        ctx.fillStyle = COLORS.goalColor;
        ctx.beginPath();
        ctx.arc(gc.x, gc.y, r * 2, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = alpha;
        ctx.beginPath();
        ctx.arc(gc.x, gc.y, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }

    // ===== Labels =====
    // Sem fundo escuro - as paredes do maze na label zone ficam visiveis
    function drawLabels(elapsed: number) {
      const zonePixelH = LABEL_ZONE_H * cell;
      const zonePixelW = LABEL_ZONE_W * cell;

      // --- "sem ia" (discreto, pill sutil) ---
      const leftLabelY = leftOy + LZ_Y1 * cell + zonePixelH / 2;
      const fontSizeL = Math.max(11, Math.min(16, cell * 2.0));
      ctx.save();
      ctx.font = `500 ${fontSizeL}px system-ui, -apple-system, sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      const lx = leftX + LZ_X1 * cell;
      const lCenterX = lx + zonePixelW / 2;

      ctx.globalAlpha = 0.7;
      ctx.fillStyle = '#9CA3AF';
      ctx.fillText('sem ia', lCenterX, leftLabelY);
      ctx.restore();

      // --- "com ia" (pill gradient com glow, sem fundo escuro) ---
      const rightLabelY = rightOy + LZ_Y1 * cell + zonePixelH / 2;
      const fontSizeR = Math.max(13, Math.min(20, cell * 2.6));
      ctx.save();
      const rx = rightX + LZ_X1 * cell;
      const rCenterX = rx + zonePixelW / 2;

      // Pill
      const pillW = Math.min(zonePixelW * 0.75, fontSizeR * 5.5);
      const pillH = fontSizeR * 2.0;
      const pillX = rCenterX - pillW / 2;
      const pillY = rightLabelY - pillH / 2;
      const pillR = pillH / 2;

      // Glow pulsante
      const glowPulse = 0.6 + 0.4 * Math.sin(elapsed * 2.0);
      ctx.globalAlpha = 0.25 * glowPulse;
      ctx.fillStyle = '#8B5CF6';
      drawRoundRect(ctx, pillX - 4, pillY - 4, pillW + 8, pillH + 8, pillR + 4);
      ctx.fill();

      // Pill gradient bg
      ctx.globalAlpha = 0.35;
      const pillGrad = ctx.createLinearGradient(pillX, pillY, pillX + pillW, pillY);
      pillGrad.addColorStop(0, '#F97171');
      pillGrad.addColorStop(0.5, '#C084FC');
      pillGrad.addColorStop(1, '#8B5CF6');
      ctx.fillStyle = pillGrad;
      drawRoundRect(ctx, pillX, pillY, pillW, pillH, pillR);
      ctx.fill();

      // Pill border
      ctx.globalAlpha = 0.6;
      ctx.strokeStyle = '#8B5CF6';
      ctx.lineWidth = 1.5;
      drawRoundRect(ctx, pillX, pillY, pillW, pillH, pillR);
      ctx.stroke();

      // Texto
      ctx.font = `700 ${fontSizeR}px system-ui, -apple-system, sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.globalAlpha = 1.0;
      ctx.fillStyle = '#FFFFFF';
      ctx.fillText('com ia', rCenterX, rightLabelY);
      ctx.restore();
    }

    // ===== Scores =====
    function drawScores() {
      const fontSize = Math.max(14, Math.min(22, cell * 2.8));
      const lx = leftX + mazeW / 2;
      const rx = rightX + mazeW / 2;
      const tyL = leftOy + mazeH + fontSize + 10;
      const tyR = rightOy + mazeH + fontSize + 10;

      ctx.textAlign = 'center';

      // Esquerda: timer
      ctx.font = `400 ${fontSize}px monospace`;
      ctx.globalAlpha = 0.85;
      ctx.fillStyle = COLORS.noaiCore;
      ctx.fillText(formatTime(L_timer), lx, tyL);

      // Direita: contador
      if (R_mazesCompleted > 0) {
        const text = `${R_mazesCompleted} ${R_mazesCompleted > 1 ? 'resoluções' : 'resolução'}`;
        const flashBoost = R_counterFlash * 0.3;
        ctx.globalAlpha = 0.95 + flashBoost;

        const grad = ctx.createLinearGradient(rx - 60, tyR, rx + 60, tyR);
        grad.addColorStop(0, '#F97171');
        grad.addColorStop(0.5, '#C084FC');
        grad.addColorStop(1, '#8B5CF6');

        ctx.font = `600 ${fontSize}px system-ui, -apple-system, sans-serif`;
        ctx.fillStyle = grad;
        ctx.fillText(text, rx, tyR);
      } else {
        // Primeiro maze: mostra label sutil
        ctx.font = `400 ${Math.max(11, fontSize * 0.7)}px system-ui, -apple-system, sans-serif`;
        ctx.globalAlpha = 0.4;
        ctx.fillStyle = '#8B5CF6';
        ctx.fillText('resolvendo...', rx, tyR);
      }
    }

    // ===== Comparacao final =====
    function drawFinalBadge() {
      if (!allDone || R_mazesCompleted < 2) return;

      const fontSize = Math.max(13, Math.min(18, cell * 2.2));
      const badge = `${R_mazesCompleted}x mais rapido`;
      const bx = W / 2;
      const by = rightOy + mazeH + scoreH + 4;

      ctx.save();
      ctx.font = `700 ${fontSize}px system-ui, -apple-system, sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'top';

      const bw = ctx.measureText(badge).width + 28;
      const bh = fontSize * 2.0;

      // Pill bg
      ctx.globalAlpha = 0.2;
      const grad = ctx.createLinearGradient(bx - bw / 2, by, bx + bw / 2, by);
      grad.addColorStop(0, '#F97171');
      grad.addColorStop(0.5, '#C084FC');
      grad.addColorStop(1, '#8B5CF6');
      ctx.fillStyle = grad;
      drawRoundRect(ctx, bx - bw / 2, by, bw, bh, bh / 2);
      ctx.fill();

      // Text
      ctx.globalAlpha = 0.95;
      const textGrad = ctx.createLinearGradient(bx - bw / 2, by, bx + bw / 2, by);
      textGrad.addColorStop(0, '#F97171');
      textGrad.addColorStop(0.5, '#C084FC');
      textGrad.addColorStop(1, '#8B5CF6');
      ctx.fillStyle = textGrad;
      ctx.fillText(badge, bx, by + (bh - fontSize) / 2);
      ctx.restore();
    }

    // ===== Loop principal =====
    function startLoop() {
      t0 = performance.now();
      last = t0;

      function loop(now: number) {
        // Stop check
        if (stoppedRef.current) {
          setStatus('stopped');
          return;
        }

        if (!isVisibleRef.current) {
          last = now;
          animFrameRef.current = requestAnimationFrame(loop);
          return;
        }

        const dt = Math.min(0.05, (now - last) / 1000);
        last = now;
        const elapsed = (now - t0) / 1000;
        const active = elapsed > START_DELAY;

        // Timer esquerda
        if (active && !L_timerStopped) L_timer += dt;

        // DFS
        if (active && !L_reachedGoal) stepLeft(dt);

        // AI cycling
        if (active && !allDone) stepRight(dt);

        // Verifica se L terminou -> para tudo apos R completar ciclo atual
        if (L_reachedGoal && !allDone) {
          if (R_phase === 'waiting' || R_phase === 'glowing' || R_phase === 'fading' || R_phase === 'pathPause') {
            allDone = true;
          }
        }

        // Fade in
        if (fadeInAlpha > 0) fadeInAlpha = Math.max(0, fadeInAlpha - dt / FADE_IN_TIME);

        // === CLEAR ===
        ctx.clearRect(0, 0, W, H);

        // Divider
        ctx.fillStyle = COLORS.divider;
        if (isPortrait) {
          // Horizontal entre os mazes empilhados
          const divY = leftOy + mazeH + scoreH + gap / 2;
          ctx.fillRect(leftX, divY - 0.5, mazeW, 1);
        } else {
          ctx.fillRect(W / 2 - 0.5, leftOy, 1, mazeH);
        }

        // Maze walls
        ctx.drawImage(mazeImgL, leftX, leftOy, mazeW, mazeH);
        ctx.drawImage(mazeImgR, rightX, rightOy, mazeW, mazeH);

        // Goal
        drawGoalPulse(elapsed);

        // Desenhos
        drawLeft();
        drawRight();
        drawLabels(elapsed);
        drawScores();
        drawFinalBadge();

        // Fade-in
        if (fadeInAlpha > 0) {
          ctx.save();
          ctx.globalAlpha = fadeInAlpha;
          ctx.fillStyle = '#0a0a0a';
          ctx.fillRect(0, 0, W, H);
          ctx.restore();
        }

        // Se ambos terminaram, emite 'done'
        if (allDone) {
          setStatus('done');
          return; // para o loop
        }

        animFrameRef.current = requestAnimationFrame(loop);
      }

      animFrameRef.current = requestAnimationFrame(loop);
    }

    startLoop();
  }, [width, height, portrait]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // IntersectionObserver para pausar/iniciar quando visivel
    const io = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        isVisibleRef.current = entry.isIntersecting;
        if (entry.isIntersecting && !initializedRef.current) {
          // So inicializa se container ja tem dimensoes reais
          const r = container.getBoundingClientRect();
          if (r.width > 10 && r.height > 10) {
            initializedRef.current = true;
            runAnimation();
          }
        }
      },
      { threshold: 0.1 },
    );

    // ResizeObserver para inicializar quando container ganha dimensoes
    const ro = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (
        !initializedRef.current &&
        entry.contentRect.width > 10 &&
        entry.contentRect.height > 10 &&
        isVisibleRef.current
      ) {
        initializedRef.current = true;
        runAnimation();
      }
    });

    io.observe(container);
    ro.observe(container);

    return () => {
      io.disconnect();
      ro.disconnect();
      if (animFrameRef.current) {
        cancelAnimationFrame(animFrameRef.current);
      }
    };
  }, [runAnimation]);

  const handleStop = useCallback(() => {
    stoppedRef.current = true;
  }, []);

  const handlePlay = useCallback(() => {
    if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    initializedRef.current = true;
    runAnimation();
  }, [runAnimation]);

  return (
    <div
      ref={containerRef}
      className={className}
      style={{
        width: width ? `${width}px` : '100%',
        height: height ? `${height}px` : '100%',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <canvas
        ref={canvasRef}
        style={{
          display: 'block',
          width: '100%',
          height: '100%',
        }}
      />
      {/* Controles: stop durante execucao, play quando parado/finalizado */}
      <div style={{ position: 'absolute', bottom: 12, right: 16, display: 'flex', gap: 8 }}>
        {status === 'running' && (
          <button
            onClick={handleStop}
            style={{
              width: 36,
              height: 36,
              borderRadius: '50%',
              background: 'rgba(255,255,255,0.08)',
              border: '1px solid rgba(255,255,255,0.15)',
              color: 'rgba(255,255,255,0.6)',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 14,
              transition: 'all 0.2s',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = 'rgba(255,255,255,0.15)';
              e.currentTarget.style.color = 'rgba(255,255,255,0.9)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'rgba(255,255,255,0.08)';
              e.currentTarget.style.color = 'rgba(255,255,255,0.6)';
            }}
            title="Parar"
          >
            ■
          </button>
        )}
        {(status === 'stopped' || status === 'done') && (
          <button
            onClick={handlePlay}
            style={{
              width: 36,
              height: 36,
              borderRadius: '50%',
              background: 'rgba(139,92,246,0.15)',
              border: '1px solid rgba(139,92,246,0.4)',
              color: 'rgba(139,92,246,0.9)',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 14,
              transition: 'all 0.2s',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = 'rgba(139,92,246,0.3)';
              e.currentTarget.style.color = '#fff';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'rgba(139,92,246,0.15)';
              e.currentTarget.style.color = 'rgba(139,92,246,0.9)';
            }}
            title="Jogar novamente"
          >
            ▶
          </button>
        )}
      </div>
    </div>
  );
};

export default MazeAI;
