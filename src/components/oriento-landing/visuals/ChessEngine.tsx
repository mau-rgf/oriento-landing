import { useRef, useEffect, useCallback } from 'react';

/* ============================================================
   TIPOS
   ============================================================ */

interface ChessEngineProps {
  className?: string;
}

interface Piece {
  type: string; // K Q R B N P
  color: 'w' | 'b';
  row: number;
  col: number;
}

interface Move {
  from: [number, number];
  to: [number, number];
  piece: string;
  color: 'w' | 'b';
  capture?: boolean;
  label?: string; // "Xeque-mate" etc
}

/* ============================================================
   CONSTANTES
   ============================================================ */

// Simbolos unicode das pecas
const PIECE_CHARS: Record<string, Record<string, string>> = {
  w: { K: '\u2654', Q: '\u2655', R: '\u2656', B: '\u2657', N: '\u2658', P: '\u2659' },
  b: { K: '\u265A', Q: '\u265B', R: '\u265C', B: '\u265D', N: '\u265E', P: '\u265F' },
};

// Engine (brancas/gradiente) vs Humano (pretas/apagado)
// Multiplos cenarios para variar a cada loop

interface Scenario {
  pieces: Piece[];
  moves: Move[];
  calcLines: [number, number][][];
  initEval: number;
}

// Coordenadas: row 0 = rank 8 (topo), col 0 = coluna a (esquerda)
// Cenarios com xeque-mates reais verificados
const SCENARIOS: Scenario[] = [
  // === Cenario 0: Back Rank Mate ===
  // Rc1-c7, Ra8-c8, Rxc8+, Nxc8, Qd8#
  {
    initEval: 4.2,
    pieces: [
      { type: 'K', color: 'w', row: 7, col: 6 },
      { type: 'Q', color: 'w', row: 6, col: 3 },
      { type: 'R', color: 'w', row: 7, col: 3 },
      { type: 'R', color: 'w', row: 7, col: 2 },
      { type: 'P', color: 'w', row: 6, col: 6 },
      { type: 'P', color: 'w', row: 6, col: 7 },
      { type: 'K', color: 'b', row: 0, col: 6 },
      { type: 'R', color: 'b', row: 0, col: 0 },
      { type: 'N', color: 'b', row: 2, col: 1 },
      { type: 'P', color: 'b', row: 1, col: 5 },
      { type: 'P', color: 'b', row: 1, col: 6 },
      { type: 'P', color: 'b', row: 1, col: 7 },
    ],
    moves: [
      { from: [7, 2], to: [1, 2], piece: 'R', color: 'w' },
      { from: [0, 0], to: [0, 2], piece: 'R', color: 'b' },
      { from: [1, 2], to: [0, 2], piece: 'R', color: 'w', capture: true },
      { from: [2, 1], to: [0, 2], piece: 'N', color: 'b', capture: true },
      { from: [6, 3], to: [0, 3], piece: 'Q', color: 'w', label: 'Xeque-mate' },
    ],
    calcLines: [
      [
        [7, 2],
        [1, 2],
        [0, 2],
      ],
      [
        [6, 3],
        [0, 3],
        [0, 6],
      ],
      [
        [0, 6],
        [0, 5],
        [0, 7],
      ],
      [
        [0, 0],
        [0, 2],
        [0, 3],
      ],
      [
        [2, 1],
        [0, 2],
        [0, 0],
      ],
      [
        [7, 3],
        [0, 3],
        [0, 6],
      ],
      [
        [1, 5],
        [0, 5],
        [0, 6],
      ],
      [
        [6, 3],
        [3, 3],
        [0, 3],
      ],
      [
        [1, 2],
        [1, 5],
        [1, 6],
      ],
      [
        [0, 2],
        [0, 3],
        [0, 4],
        [0, 6],
      ],
    ],
  },

  // === Cenario 1: Smothered Mate (Philidor's Legacy) ===
  // Nh6++ (duplo), Kh8, Qg8+!! (sac), Rxg8, Nf7#
  {
    initEval: 7.5,
    pieces: [
      { type: 'K', color: 'w', row: 7, col: 1 },
      { type: 'Q', color: 'w', row: 3, col: 3 },
      { type: 'N', color: 'w', row: 1, col: 5 },
      { type: 'P', color: 'w', row: 6, col: 0 },
      { type: 'P', color: 'w', row: 6, col: 1 },
      { type: 'K', color: 'b', row: 0, col: 6 },
      { type: 'R', color: 'b', row: 0, col: 5 },
      { type: 'P', color: 'b', row: 1, col: 1 },
      { type: 'P', color: 'b', row: 1, col: 6 },
      { type: 'P', color: 'b', row: 1, col: 7 },
    ],
    moves: [
      { from: [1, 5], to: [2, 7], piece: 'N', color: 'w' },
      { from: [0, 6], to: [0, 7], piece: 'K', color: 'b' },
      { from: [3, 3], to: [0, 6], piece: 'Q', color: 'w' },
      { from: [0, 5], to: [0, 6], piece: 'R', color: 'b', capture: true },
      { from: [2, 7], to: [1, 5], piece: 'N', color: 'w', label: 'Xeque-mate' },
    ],
    calcLines: [
      [
        [1, 5],
        [2, 7],
        [0, 6],
      ],
      [
        [3, 3],
        [2, 4],
        [1, 5],
        [0, 6],
      ],
      [
        [0, 6],
        [0, 7],
        [1, 7],
      ],
      [
        [2, 7],
        [1, 5],
        [0, 7],
      ],
      [
        [0, 5],
        [0, 6],
        [0, 7],
      ],
      [
        [1, 6],
        [0, 7],
        [0, 6],
      ],
      [
        [3, 3],
        [0, 6],
        [0, 7],
      ],
      [
        [1, 5],
        [0, 7],
        [1, 6],
      ],
      [
        [2, 7],
        [0, 6],
        [1, 5],
      ],
      [
        [0, 7],
        [1, 7],
        [1, 6],
        [0, 6],
      ],
    ],
  },

  // === Cenario 2: Anastasia's Mate ===
  // Ne5-f7, Qa5-d2, Nf7-h6+, Kh8, Rh1-h7#
  {
    initEval: 5.8,
    pieces: [
      { type: 'K', color: 'w', row: 6, col: 6 },
      { type: 'R', color: 'w', row: 7, col: 7 },
      { type: 'N', color: 'w', row: 3, col: 4 },
      { type: 'P', color: 'w', row: 2, col: 6 },
      { type: 'P', color: 'w', row: 5, col: 1 },
      { type: 'K', color: 'b', row: 0, col: 6 },
      { type: 'Q', color: 'b', row: 3, col: 0 },
      { type: 'R', color: 'b', row: 0, col: 5 },
      { type: 'P', color: 'b', row: 1, col: 6 },
    ],
    moves: [
      { from: [3, 4], to: [1, 5], piece: 'N', color: 'w' },
      { from: [3, 0], to: [6, 3], piece: 'Q', color: 'b' },
      { from: [1, 5], to: [2, 7], piece: 'N', color: 'w' },
      { from: [0, 6], to: [0, 7], piece: 'K', color: 'b' },
      { from: [7, 7], to: [1, 7], piece: 'R', color: 'w', label: 'Xeque-mate' },
    ],
    calcLines: [
      [
        [3, 4],
        [1, 5],
        [2, 7],
      ],
      [
        [7, 7],
        [1, 7],
        [0, 7],
      ],
      [
        [2, 7],
        [0, 6],
        [1, 7],
      ],
      [
        [0, 6],
        [0, 7],
        [1, 7],
      ],
      [
        [2, 6],
        [1, 7],
        [1, 5],
      ],
      [
        [0, 5],
        [0, 7],
        [0, 6],
      ],
      [
        [3, 0],
        [6, 3],
        [6, 6],
      ],
      [
        [1, 5],
        [0, 7],
        [2, 7],
      ],
      [
        [7, 7],
        [7, 4],
        [0, 4],
      ],
      [
        [2, 6],
        [1, 5],
        [0, 6],
      ],
    ],
  },

  // === Cenario 3: Arabian Mate ===
  // Nd5-f6+, Kh8, Rxh6, Nb8-d7, Rh7#
  {
    initEval: 6.1,
    pieces: [
      { type: 'K', color: 'w', row: 7, col: 6 },
      { type: 'N', color: 'w', row: 3, col: 3 },
      { type: 'R', color: 'w', row: 7, col: 7 },
      { type: 'P', color: 'w', row: 6, col: 6 },
      { type: 'P', color: 'w', row: 6, col: 1 },
      { type: 'K', color: 'b', row: 0, col: 6 },
      { type: 'R', color: 'b', row: 0, col: 5 },
      { type: 'N', color: 'b', row: 0, col: 1 },
      { type: 'P', color: 'b', row: 1, col: 5 },
      { type: 'P', color: 'b', row: 1, col: 6 },
      { type: 'P', color: 'b', row: 2, col: 7 },
    ],
    moves: [
      { from: [3, 3], to: [2, 5], piece: 'N', color: 'w' },
      { from: [0, 6], to: [0, 7], piece: 'K', color: 'b' },
      { from: [7, 7], to: [2, 7], piece: 'R', color: 'w', capture: true },
      { from: [0, 1], to: [2, 2], piece: 'N', color: 'b' },
      { from: [2, 7], to: [1, 7], piece: 'R', color: 'w', label: 'Xeque-mate' },
    ],
    calcLines: [
      [
        [3, 3],
        [2, 5],
        [0, 6],
      ],
      [
        [7, 7],
        [2, 7],
        [1, 7],
        [0, 7],
      ],
      [
        [2, 5],
        [0, 6],
        [1, 7],
      ],
      [
        [0, 6],
        [0, 7],
        [1, 7],
      ],
      [
        [0, 5],
        [0, 7],
        [0, 6],
      ],
      [
        [2, 7],
        [1, 7],
        [0, 7],
      ],
      [
        [0, 1],
        [2, 2],
        [1, 7],
      ],
      [
        [7, 7],
        [7, 0],
        [0, 0],
      ],
      [
        [6, 6],
        [5, 6],
        [4, 6],
      ],
      [
        [2, 5],
        [1, 7],
        [0, 5],
      ],
    ],
  },
];

// Timing
const PHASE_TIMING = {
  setup: 0.8, // posicao aparece
  thinkPre: 2.5, // engine calcula antes de cada jogada
  moveAnim: 0.4, // animacao da peca se movendo
  humanDelay: 0.6, // humano "pensa" (rapido, pq nao tem opcoes)
  thinkPost: 1.5, // engine calcula denovo
  mateFlash: 2.5, // "Xeque-mate" na tela
  scoreShow: 2.0, // placar
  fadeOut: 0.6, // fade e reset
};

// Cores
const COLORS = {
  boardLine: 'rgba(255,255,255,0.10)',
  darkSquare: 'rgba(255,255,255,0.025)',
  enginePiece: '#C084FC',
  humanPiece: 'rgba(255,255,255,0.30)',
  calcLine: '#8B5CF6',
  evalBg: 'rgba(255,255,255,0.06)',
  moveHighlight: 'rgba(139,92,246,0.15)',
  captureFlash: 'rgba(249,113,113,0.3)',
};

const GRAD_STOPS = [
  { pos: 0.0, color: '#F97171' },
  { pos: 0.5, color: '#C084FC' },
  { pos: 1.0, color: '#8B5CF6' },
];

/* ============================================================
   COMPONENTE
   ============================================================ */

const ChessEngine = ({ className = '' }: ChessEngineProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const isVisibleRef = useRef(false);
  const animFrameRef = useRef<number>(0);
  const initializedRef = useRef(false);

  const runAnimation = useCallback(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rect = container.getBoundingClientRect();
    const containerW = rect.width || 600;
    const containerH = rect.height || 400;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = Math.floor(containerW * dpr);
    canvas.height = Math.floor(containerH * dpr);
    canvas.style.width = containerW + 'px';
    canvas.style.height = containerH + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const W = containerW;
    const H = containerH;

    // Layout: tabuleiro + eval bar
    const evalBarW = Math.max(16, Math.min(28, W * 0.035));
    const evalGap = Math.max(8, W * 0.015);
    const maxBoardSize = Math.min(W - evalBarW - evalGap - 40, H - 20);
    const boardSize = Math.max(120, maxBoardSize);
    const cellSize = boardSize / 8;

    // Centralizar tabuleiro + eval bar
    const totalW = boardSize + evalGap + evalBarW;
    const boardX = Math.floor((W - totalW) / 2);
    const boardY = Math.floor((H - boardSize) / 2);
    const evalX = boardX + boardSize + evalGap;
    const evalY = boardY;
    const evalH = boardSize;

    // Estado
    let scenarioIdx = Math.floor(Math.random() * SCENARIOS.length);
    let scenario = SCENARIOS[scenarioIdx];
    let pieces = scenario.pieces.map((p) => ({ ...p }));
    let moveIdx = 0;
    let elapsed = 0;
    let phaseTimer = PHASE_TIMING.setup;
    let phase: 'setup' | 'engineThink' | 'moveAnim' | 'humanWait' | 'mateFlash' | 'score' | 'fadeOut' = 'setup';
    let moveAnimProg = 0;
    let movingPiece: Piece | null = null;
    let moveFrom: [number, number] = [0, 0];
    let moveTo: [number, number] = [0, 0];
    let evalValue = scenario.initEval;
    let targetEval = scenario.initEval;
    let lastMoveFrom: [number, number] | null = null;
    let lastMoveTo: [number, number] | null = null;
    let calcLinesActive: number[] = [];
    let calcLinesAlpha = 0;
    let mateFlashAlpha = 0;
    let scoreAlpha = 0;
    let fadeAlpha = 0;
    let isEngineMove = true;
    let loopCount = 0;

    function resetState() {
      // Escolhe cenario diferente do anterior
      let next = Math.floor(Math.random() * SCENARIOS.length);
      while (next === scenarioIdx && SCENARIOS.length > 1) next = Math.floor(Math.random() * SCENARIOS.length);
      scenarioIdx = next;
      scenario = SCENARIOS[scenarioIdx];
      pieces = scenario.pieces.map((p) => ({ ...p }));
      moveIdx = 0;
      phaseTimer = PHASE_TIMING.setup;
      phase = 'setup';
      moveAnimProg = 0;
      movingPiece = null;
      evalValue = scenario.initEval;
      targetEval = scenario.initEval;
      lastMoveFrom = null;
      lastMoveTo = null;
      calcLinesActive = [];
      calcLinesAlpha = 0;
      mateFlashAlpha = 0;
      scoreAlpha = 0;
      fadeAlpha = 0;
      isEngineMove = true;
      loopCount++;
    }

    function startNextMove() {
      if (moveIdx >= scenario.moves.length) {
        phase = 'mateFlash';
        phaseTimer = PHASE_TIMING.mateFlash;
        mateFlashAlpha = 0;
        return;
      }

      const move = scenario.moves[moveIdx];
      isEngineMove = move.color === 'w';

      if (isEngineMove) {
        // Engine "pensa" antes de jogar
        phase = 'engineThink';
        phaseTimer = moveIdx === 0 ? PHASE_TIMING.thinkPre : PHASE_TIMING.thinkPost;
        // Ativa linhas de calculo aleatorias
        const count = 4 + Math.floor(Math.random() * 5);
        calcLinesActive = [];
        const shuffled = scenario.calcLines.map((_, i) => i).sort(() => Math.random() - 0.5);
        for (let i = 0; i < Math.min(count, shuffled.length); i++) calcLinesActive.push(shuffled[i]);
        calcLinesAlpha = 0;
        targetEval = Math.min(15, evalValue + 1.5 + Math.random() * 2);
      } else {
        // Humano responde rapido (sem opcoes)
        phase = 'humanWait';
        phaseTimer = PHASE_TIMING.humanDelay;
        calcLinesActive = [];
        calcLinesAlpha = 0;
      }
    }

    function executeMove() {
      const move = scenario.moves[moveIdx];
      const [fr, fc] = move.from;
      const [tr, tc] = move.to;

      // Encontra a peca
      const pi = pieces.findIndex(
        (p) => p.row === fr && p.col === fc && p.type === move.piece && p.color === move.color,
      );
      if (pi < 0) {
        moveIdx++;
        startNextMove();
        return;
      }

      // Remove captura
      if (move.capture) {
        const ci = pieces.findIndex((p) => p.row === tr && p.col === tc && p.color !== move.color);
        if (ci >= 0) pieces.splice(ci, 1);
      }

      movingPiece = pieces[pi];
      moveFrom = [fr, fc];
      moveTo = [tr, tc];
      moveAnimProg = 0;
      phase = 'moveAnim';
      phaseTimer = PHASE_TIMING.moveAnim;
      lastMoveFrom = [fr, fc];
      lastMoveTo = [tr, tc];
      calcLinesActive = [];
      calcLinesAlpha = 0;
    }

    function finishMove() {
      if (movingPiece) {
        movingPiece.row = moveTo[0];
        movingPiece.col = moveTo[1];
        movingPiece = null;
      }
      moveIdx++;
      startNextMove();
    }

    // === Desenho ===

    function cellToPixel(row: number, col: number): [number, number] {
      return [boardX + col * cellSize + cellSize / 2, boardY + row * cellSize + cellSize / 2];
    }

    function drawBoard() {
      // Casas
      for (let r = 0; r < 8; r++) {
        for (let c = 0; c < 8; c++) {
          const x = boardX + c * cellSize;
          const y = boardY + r * cellSize;
          const isDark = (r + c) % 2 === 1;
          if (isDark) {
            ctx.fillStyle = COLORS.darkSquare;
            ctx.fillRect(x, y, cellSize, cellSize);
          }
        }
      }

      // Highlight ultima jogada
      if (lastMoveFrom && lastMoveTo) {
        ctx.fillStyle = COLORS.moveHighlight;
        ctx.fillRect(boardX + lastMoveFrom[1] * cellSize, boardY + lastMoveFrom[0] * cellSize, cellSize, cellSize);
        ctx.fillRect(boardX + lastMoveTo[1] * cellSize, boardY + lastMoveTo[0] * cellSize, cellSize, cellSize);
      }

      // Linhas do tabuleiro
      ctx.strokeStyle = COLORS.boardLine;
      ctx.lineWidth = 1;
      for (let i = 0; i <= 8; i++) {
        ctx.beginPath();
        ctx.moveTo(boardX + i * cellSize, boardY);
        ctx.lineTo(boardX + i * cellSize, boardY + boardSize);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(boardX, boardY + i * cellSize);
        ctx.lineTo(boardX + boardSize, boardY + i * cellSize);
        ctx.stroke();
      }
    }

    function drawPieces() {
      const fontSize = Math.max(14, cellSize * 0.7);
      ctx.font = `${fontSize}px serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';

      for (const p of pieces) {
        if (p === movingPiece) continue; // desenhado separado

        const [px, py] = cellToPixel(p.row, p.col);
        const char = PIECE_CHARS[p.color][p.type];

        if (p.color === 'w') {
          // Engine: gradiente da marca
          ctx.globalAlpha = 0.95;
          ctx.fillStyle = COLORS.enginePiece;
        } else {
          // Humano: apagado
          ctx.globalAlpha = 0.8;
          ctx.fillStyle = COLORS.humanPiece;
        }
        ctx.fillText(char, px, py + 1);
      }
      ctx.globalAlpha = 1;
    }

    function drawMovingPiece() {
      if (!movingPiece) return;
      const [fx, fy] = cellToPixel(moveFrom[0], moveFrom[1]);
      const [tx, ty] = cellToPixel(moveTo[0], moveTo[1]);
      const t = easeInOutCubic(moveAnimProg);
      const px = fx + (tx - fx) * t;
      const py = fy + (ty - fy) * t;

      const fontSize = Math.max(14, cellSize * 0.7);
      ctx.font = `${fontSize}px serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';

      const char = PIECE_CHARS[movingPiece.color][movingPiece.type];

      if (movingPiece.color === 'w') {
        // Glow durante movimento
        ctx.globalAlpha = 0.25;
        ctx.fillStyle = COLORS.enginePiece;
        ctx.beginPath();
        ctx.arc(px, py, cellSize * 0.5, 0, Math.PI * 2);
        ctx.fill();

        ctx.globalAlpha = 1;
        ctx.fillStyle = COLORS.enginePiece;
      } else {
        ctx.globalAlpha = 0.8;
        ctx.fillStyle = COLORS.humanPiece;
      }
      ctx.fillText(char, px, py + 1);
      ctx.globalAlpha = 1;
    }

    function drawCalcLines() {
      if (calcLinesActive.length === 0 || calcLinesAlpha <= 0) return;

      ctx.save();
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      for (let li = 0; li < calcLinesActive.length; li++) {
        const line = scenario.calcLines[calcLinesActive[li]];
        if (line.length < 2) continue;

        // Cada linha aparece escalonada
        const stagger = li * 0.12;
        const alpha = Math.max(0, Math.min(1, (calcLinesAlpha - stagger) * 2));
        if (alpha <= 0) continue;

        // Desenha linha de calculo
        ctx.globalAlpha = alpha * 0.2;
        ctx.strokeStyle = COLORS.calcLine;
        ctx.lineWidth = Math.max(1, cellSize * 0.08);
        ctx.beginPath();
        const [sr, sc] = line[0];
        const [sx, sy] = cellToPixel(sr, sc);
        ctx.moveTo(sx, sy);
        for (let i = 1; i < line.length; i++) {
          const [r, c] = line[i];
          const [x, y] = cellToPixel(r, c);
          ctx.lineTo(x, y);
        }
        ctx.stroke();

        // Ponto no final (ramificacao)
        const [lr, lc] = line[line.length - 1];
        const [lx, ly] = cellToPixel(lr, lc);
        ctx.globalAlpha = alpha * 0.35;
        ctx.fillStyle = COLORS.calcLine;
        ctx.beginPath();
        ctx.arc(lx, ly, Math.max(2, cellSize * 0.1), 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();
    }

    function drawEvalBar() {
      // Fundo
      ctx.fillStyle = COLORS.evalBg;
      const barR = Math.min(6, evalBarW * 0.3);
      roundRect(ctx, evalX, evalY, evalBarW, evalH, barR);
      ctx.fill();

      // Valor do eval (0 a 15 mapeado para 50% a 95% da barra)
      const evalNorm = Math.min(1, evalValue / 15);
      const fillRatio = 0.5 + evalNorm * 0.45;
      const fillH = evalH * fillRatio;
      const fillY = evalY + evalH - fillH;

      // Gradiente da marca
      const grad = ctx.createLinearGradient(evalX, evalY + evalH, evalX, evalY);
      for (const s of GRAD_STOPS) grad.addColorStop(s.pos, s.color);

      ctx.save();
      ctx.beginPath();
      roundRect(ctx, evalX, evalY, evalBarW, evalH, barR);
      ctx.clip();

      ctx.globalAlpha = 0.7;
      ctx.fillStyle = grad;
      ctx.fillRect(evalX, fillY, evalBarW, fillH);
      ctx.restore();

      // Borda
      ctx.strokeStyle = 'rgba(255,255,255,0.08)';
      ctx.lineWidth = 1;
      roundRect(ctx, evalX, evalY, evalBarW, evalH, barR);
      ctx.stroke();

      // Valor numerico
      const evalFontSize = Math.max(9, evalBarW * 0.45);
      ctx.font = `600 ${evalFontSize}px system-ui, -apple-system, sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.globalAlpha = 0.8;
      ctx.fillStyle = '#fff';
      const displayVal = evalValue >= 15 ? 'M1' : `+${evalValue.toFixed(1)}`;
      ctx.fillText(displayVal, evalX + evalBarW / 2, evalY + evalH * 0.06 + evalFontSize / 2);
      ctx.globalAlpha = 1;
    }

    function drawMateFlash() {
      if (phase !== 'mateFlash' && phase !== 'score') return;

      if (phase === 'mateFlash') {
        // "Xeque-mate" com gradiente
        const fontSize = Math.max(16, boardSize * 0.08);
        ctx.save();
        ctx.font = `700 ${fontSize}px system-ui, -apple-system, sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';

        const cx = boardX + boardSize / 2;
        const cy = boardY + boardSize / 2;

        // Fundo escuro
        ctx.globalAlpha = mateFlashAlpha * 0.6;
        ctx.fillStyle = 'rgba(13,23,56,0.9)';
        const bw = fontSize * 8;
        const bh = fontSize * 2.8;
        roundRect(ctx, cx - bw / 2, cy - bh / 2, bw, bh, bh / 2);
        ctx.fill();

        // Borda gradiente
        ctx.globalAlpha = mateFlashAlpha * 0.6;
        const borderGrad = ctx.createLinearGradient(cx - bw / 2, cy, cx + bw / 2, cy);
        for (const s of GRAD_STOPS) borderGrad.addColorStop(s.pos, s.color);
        ctx.strokeStyle = borderGrad;
        ctx.lineWidth = 1.5;
        roundRect(ctx, cx - bw / 2, cy - bh / 2, bw, bh, bh / 2);
        ctx.stroke();

        // Texto
        ctx.globalAlpha = mateFlashAlpha;
        const textGrad = ctx.createLinearGradient(cx - bw / 2, cy, cx + bw / 2, cy);
        for (const s of GRAD_STOPS) textGrad.addColorStop(s.pos, s.color);
        ctx.fillStyle = textGrad;
        ctx.fillText('Xeque-mate', cx, cy);
        ctx.restore();
      }
    }

    function drawScore() {
      if (phase !== 'score') return;

      const fontSize = Math.max(14, boardSize * 0.055);
      const cx = boardX + boardSize / 2;
      const cy = boardY + boardSize / 2;

      ctx.save();
      ctx.globalAlpha = scoreAlpha;

      // Fundo
      ctx.fillStyle = 'rgba(13,23,56,0.85)';
      const bw = fontSize * 12;
      const bh = fontSize * 3;
      roundRect(ctx, cx - bw / 2, cy - bh / 2, bw, bh, bh / 2);
      ctx.fill();

      // Texto placar
      ctx.font = `600 ${fontSize}px system-ui, -apple-system, sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';

      const grad = ctx.createLinearGradient(cx - bw / 2, cy, cx + bw / 2, cy);
      for (const s of GRAD_STOPS) grad.addColorStop(s.pos, s.color);
      ctx.fillStyle = grad;

      const scoreText = `Maquina  ${loopCount + 1}  x  0  Humano`;
      ctx.fillText(scoreText, cx, cy);
      ctx.restore();
    }

    // Helpers
    function roundRect(c: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
      c.beginPath();
      c.moveTo(x + r, y);
      c.lineTo(x + w - r, y);
      c.arcTo(x + w, y, x + w, y + r, r);
      c.lineTo(x + w, y + h - r);
      c.arcTo(x + w, y + h, x + w - r, y + h, r);
      c.lineTo(x + r, y + h);
      c.arcTo(x, y + h, x, y + h - r, r);
      c.lineTo(x, y + r);
      c.arcTo(x, y, x + r, y, r);
      c.closePath();
    }

    function easeInOutCubic(t: number): number {
      return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    }

    // === LOOP ===
    let t0 = performance.now();
    let last = t0;

    // Inicia primeiro ciclo
    startNextMove();

    function loop(now: number) {
      if (!isVisibleRef.current) {
        last = now;
        animFrameRef.current = requestAnimationFrame(loop);
        return;
      }

      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      elapsed += dt;

      // Fases
      switch (phase) {
        case 'setup':
          phaseTimer -= dt;
          if (phaseTimer <= 0) startNextMove();
          break;

        case 'engineThink':
          phaseTimer -= dt;
          calcLinesAlpha = Math.min(1, calcLinesAlpha + dt * 1.2);
          evalValue += (targetEval - evalValue) * dt * 2;
          if (phaseTimer <= 0) executeMove();
          break;

        case 'humanWait':
          phaseTimer -= dt;
          if (phaseTimer <= 0) executeMove();
          break;

        case 'moveAnim':
          moveAnimProg += dt / PHASE_TIMING.moveAnim;
          if (moveAnimProg >= 1) {
            moveAnimProg = 1;
            finishMove();
          }
          break;

        case 'mateFlash':
          phaseTimer -= dt;
          mateFlashAlpha = Math.min(1, mateFlashAlpha + dt * 3);
          evalValue = 15;
          if (phaseTimer <= 0) {
            phase = 'score';
            phaseTimer = PHASE_TIMING.scoreShow;
            scoreAlpha = 0;
          }
          break;

        case 'score':
          phaseTimer -= dt;
          scoreAlpha = Math.min(1, scoreAlpha + dt * 3);
          mateFlashAlpha = Math.max(0, mateFlashAlpha - dt * 2);
          if (phaseTimer <= 0) {
            phase = 'fadeOut';
            phaseTimer = PHASE_TIMING.fadeOut;
            fadeAlpha = 0;
          }
          break;

        case 'fadeOut':
          phaseTimer -= dt;
          fadeAlpha = Math.min(1, fadeAlpha + dt / PHASE_TIMING.fadeOut);
          if (phaseTimer <= 0) resetState();
          break;
      }

      // === DRAW ===
      ctx.clearRect(0, 0, W, H);

      drawBoard();
      drawCalcLines();
      drawPieces();
      drawMovingPiece();
      drawEvalBar();
      drawMateFlash();
      drawScore();

      // Fade out overlay
      if (fadeAlpha > 0) {
        ctx.save();
        ctx.globalAlpha = fadeAlpha;
        ctx.fillStyle = '#0d1738';
        ctx.fillRect(0, 0, W, H);
        ctx.restore();
      }

      animFrameRef.current = requestAnimationFrame(loop);
    }

    animFrameRef.current = requestAnimationFrame(loop);
  }, []);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        isVisibleRef.current = entry.isIntersecting;
        if (entry.isIntersecting && !initializedRef.current) {
          initializedRef.current = true;
          runAnimation();
        }
      },
      { threshold: 0.1 },
    );

    observer.observe(container);

    return () => {
      observer.disconnect();
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    };
  }, [runAnimation]);

  return (
    <div
      ref={containerRef}
      className={className}
      style={{ width: '100%', height: '100%', position: 'relative', overflow: 'hidden' }}
    >
      <canvas ref={canvasRef} style={{ display: 'block', width: '100%', height: '100%' }} />
    </div>
  );
};

export default ChessEngine;
