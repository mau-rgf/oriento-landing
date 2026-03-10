import { useScroll, useTransform, motion, MotionValue } from 'framer-motion';

/* ============================================================
   TIPOS
   ============================================================ */

interface CardConfig {
  id: number;
  label: string;
  color: string;
  icon: React.ReactNode;
  /** Posicao caotica no viewport (px offsets relativos ao canto inferior direito) */
  chaotic: { x: number; y: number; rotate: number };
  /** Parametros de flutuacao continua */
  float: { amount: number; duration: number };
}

/* ============================================================
   ICONES SVG (simples, inline)
   ============================================================ */

const IconPlanilha = ({ color }: { color: string }) => (
  <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
    <rect x="2" y="2" width="18" height="18" rx="2" stroke={color} strokeWidth="1.5" fill="none" />
    <line x1="2" y1="8" x2="20" y2="8" stroke={color} strokeWidth="1.5" />
    <line x1="2" y1="14" x2="20" y2="14" stroke={color} strokeWidth="1.5" />
    <line x1="8" y1="2" x2="8" y2="20" stroke={color} strokeWidth="1.5" />
    <line x1="14" y1="2" x2="14" y2="20" stroke={color} strokeWidth="1.5" />
  </svg>
);

const IconCifrao = ({ color }: { color: string }) => (
  <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
    <text x="11" y="17" textAnchor="middle" fontSize="16" fontWeight="700" fill={color}>
      $
    </text>
  </svg>
);

const IconBarras = ({ color }: { color: string }) => (
  <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
    <rect x="3" y="12" width="4" height="8" rx="1" fill={color} opacity="0.7" />
    <rect x="9" y="6" width="4" height="14" rx="1" fill={color} opacity="0.85" />
    <rect x="15" y="2" width="4" height="18" rx="1" fill={color} />
  </svg>
);

const IconPorcentagem = ({ color }: { color: string }) => (
  <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
    <text x="11" y="17" textAnchor="middle" fontSize="16" fontWeight="700" fill={color}>
      %
    </text>
  </svg>
);

const IconCalendario = ({ color }: { color: string }) => (
  <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
    <rect x="2" y="4" width="18" height="16" rx="2" stroke={color} strokeWidth="1.5" fill="none" />
    <line x1="2" y1="9" x2="20" y2="9" stroke={color} strokeWidth="1.5" />
    <line x1="7" y1="2" x2="7" y2="6" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
    <line x1="15" y1="2" x2="15" y2="6" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

const IconSetaUp = ({ color }: { color: string }) => (
  <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
    <path
      d="M11 18V4M11 4L5 10M11 4L17 10"
      stroke={color}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const IconSetaDown = ({ color }: { color: string }) => (
  <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
    <path
      d="M11 4V18M11 18L5 12M11 18L17 12"
      stroke={color}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const IconPessoa = ({ color }: { color: string }) => (
  <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
    <circle cx="11" cy="7" r="4" stroke={color} strokeWidth="1.5" fill="none" />
    <path
      d="M3 20C3 16 6.5 13 11 13C15.5 13 19 16 19 20"
      stroke={color}
      strokeWidth="1.5"
      strokeLinecap="round"
      fill="none"
    />
  </svg>
);

const IconEngrenagem = ({ color }: { color: string }) => (
  <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
    <circle cx="11" cy="11" r="3" stroke={color} strokeWidth="1.5" fill="none" />
    <path
      d="M11 2V4M11 18V20M2 11H4M18 11H20M4.9 4.9L6.3 6.3M15.7 15.7L17.1 17.1M17.1 4.9L15.7 6.3M6.3 15.7L4.9 17.1"
      stroke={color}
      strokeWidth="1.5"
      strokeLinecap="round"
    />
  </svg>
);

const IconPizza = ({ color }: { color: string }) => (
  <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
    <circle cx="11" cy="11" r="8" stroke={color} strokeWidth="1.5" fill="none" />
    <path d="M11 3V11L17.9 7" stroke={color} strokeWidth="1.5" strokeLinecap="round" fill="none" />
  </svg>
);

const IconDocumento = ({ color }: { color: string }) => (
  <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
    <path d="M5 2H14L18 6V20H5V2Z" stroke={color} strokeWidth="1.5" strokeLinejoin="round" fill="none" />
    <path d="M14 2V6H18" stroke={color} strokeWidth="1.5" strokeLinejoin="round" fill="none" />
    <line x1="8" y1="10" x2="15" y2="10" stroke={color} strokeWidth="1.2" strokeLinecap="round" />
    <line x1="8" y1="14" x2="13" y2="14" stroke={color} strokeWidth="1.2" strokeLinecap="round" />
  </svg>
);

const IconDatabase = ({ color }: { color: string }) => (
  <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
    <ellipse cx="11" cy="5" rx="8" ry="3" stroke={color} strokeWidth="1.5" fill="none" />
    <path d="M3 5V17C3 18.7 6.6 20 11 20C15.4 20 19 18.7 19 17V5" stroke={color} strokeWidth="1.5" fill="none" />
    <path d="M3 11C3 12.7 6.6 14 11 14C15.4 14 19 12.7 19 11" stroke={color} strokeWidth="1.5" fill="none" />
  </svg>
);

/* ============================================================
   DADOS DOS CARDS
   Posicoes caoticas: offsets em px relativos a uma ancora no
   canto inferior direito do viewport. Valores positivos de x
   vao para a ESQUERDA, valores positivos de y vao para CIMA.
   Assim no estado caotico ficam espalhados pela regiao direita
   da tela e no organizado convergem para o grid compacto.
   ============================================================ */

const CARDS: CardConfig[] = [
  {
    id: 1,
    label: 'Planilha',
    color: '#10b981',
    icon: <IconPlanilha color="#10b981" />,
    chaotic: { x: 380, y: 650, rotate: -15 },
    float: { amount: 5, duration: 4.2 },
  },
  {
    id: 2,
    label: 'Cifrao',
    color: '#533AFD',
    icon: <IconCifrao color="#533AFD" />,
    chaotic: { x: 50, y: 720, rotate: 20 },
    float: { amount: 4, duration: 3.8 },
  },
  {
    id: 3,
    label: 'Grafico Barras',
    color: '#0ea5e9',
    icon: <IconBarras color="#0ea5e9" />,
    chaotic: { x: 200, y: 120, rotate: -10 },
    float: { amount: 4, duration: 4.5 },
  },
  {
    id: 4,
    label: 'Porcentagem',
    color: '#ff6b35',
    icon: <IconPorcentagem color="#ff6b35" />,
    chaotic: { x: 420, y: 80, rotate: 25 },
    float: { amount: 5, duration: 3.6 },
  },
  {
    id: 5,
    label: 'Pessoa',
    color: '#533AFD',
    icon: <IconPessoa color="#533AFD" />,
    chaotic: { x: 120, y: 550, rotate: 8 },
    float: { amount: 4, duration: 3.9 },
  },
  {
    id: 6,
    label: 'Grafico Pizza',
    color: '#0ea5e9',
    icon: <IconPizza color="#0ea5e9" />,
    chaotic: { x: 180, y: 200, rotate: -12 },
    float: { amount: 4, duration: 4.1 },
  },
  {
    id: 7,
    label: 'Documento',
    color: '#ff6b35',
    icon: <IconDocumento color="#ff6b35" />,
    chaotic: { x: 80, y: 400, rotate: 15 },
    float: { amount: 3, duration: 4.3 },
  },
  {
    id: 8,
    label: 'Database',
    color: '#533AFD',
    icon: <IconDatabase color="#533AFD" />,
    chaotic: { x: 320, y: 500, rotate: -8 },
    float: { amount: 4, duration: 4.0 },
  },
];

/* ============================================================
   CALCULA POSICOES DO GRID ORGANIZADO (3 colunas x 4 linhas)
   Grid final no canto inferior direito: margem 32px
   ============================================================ */

const GRID_COLS = 2;
const CARD_SIZE = 48;
const GRID_GAP = 10;

/** Margem do grid em relacao ao canto inferior direito */
const GRID_MARGIN_RIGHT = 32;
const GRID_MARGIN_BOTTOM = 32;

/** Largura e altura totais do grid em px */
const GRID_WIDTH = GRID_COLS * CARD_SIZE + (GRID_COLS - 1) * GRID_GAP;
const GRID_ROWS_COUNT = Math.ceil(CARDS.length / GRID_COLS);
const GRID_HEIGHT = GRID_ROWS_COUNT * CARD_SIZE + (GRID_ROWS_COUNT - 1) * GRID_GAP;

/** Retorna posicao final (organizada) de cada card como offset
 *  relativo ao canto inferior direito do viewport */
function getGridPosition(index: number) {
  const col = index % GRID_COLS;
  const row = Math.floor(index / GRID_COLS);

  // Posicao do card dentro do grid (relativo ao canto superior esquerdo do grid)
  const cardX = col * (CARD_SIZE + GRID_GAP);
  const cardY = row * (CARD_SIZE + GRID_GAP);

  // Converter para offsets a partir do canto inferior direito do viewport
  // right = margem + (largura do grid - posicao X do card - tamanho do card)
  // bottom = margem + (altura do grid - posicao Y do card - tamanho do card)
  const right = GRID_MARGIN_RIGHT + (GRID_WIDTH - cardX - CARD_SIZE);
  const bottom = GRID_MARGIN_BOTTOM + (GRID_HEIGHT - cardY - CARD_SIZE);

  return { right, bottom };
}

/* ============================================================
   CARD INDIVIDUAL COM ANIMACAO BASEADA NO SCROLL DA WINDOW
   ============================================================ */

interface FloatingCardProps {
  card: CardConfig;
  index: number;
  scrollYProgress: MotionValue<number>;
}

const FloatingCard = ({ card, index, scrollYProgress }: FloatingCardProps) => {
  const grid = getGridPosition(index);

  // Posicao caotica: offset em px a partir do canto inferior direito
  const chaoticRight = card.chaotic.x;
  const chaoticBottom = card.chaotic.y;

  // Posicao organizada: grid compacto
  const gridRight = grid.right;
  const gridBottom = grid.bottom;

  // Transforms baseados no scroll da pagina inteira
  // 0% scroll = caotico, 50% = semi-organizado, 100% = totalmente organizado
  const right = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    [chaoticRight, gridRight * 0.6 + chaoticRight * 0.4, gridRight],
  );
  const bottom = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    [chaoticBottom, gridBottom * 0.6 + chaoticBottom * 0.4, gridBottom],
  );
  const rotate = useTransform(scrollYProgress, [0, 0.5, 1], [card.chaotic.rotate, card.chaotic.rotate * 0.3, 0]);
  // Opacity: 0.15 no topo -> 0.5 no meio -> 0.8 organizado
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0.15, 0.35, 0.6, 0.8]);

  return (
    <motion.div
      className="fixed pointer-events-none"
      style={{
        right,
        bottom,
        rotate,
        opacity,
        width: CARD_SIZE,
        height: CARD_SIZE,
        zIndex: 5,
      }}
    >
      {/* Flutuacao continua - leve "respiro" mesmo quando organizado */}
      <motion.div
        animate={{
          y: [0, -card.float.amount, 0],
        }}
        transition={{
          duration: card.float.duration,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="w-full h-full"
      >
        <div
          className="w-full h-full bg-white rounded-lg border border-gray-200 shadow-sm flex items-center justify-center"
          style={{
            boxShadow: '0 2px 8px rgba(0,0,0,0.06), 0 1px 3px rgba(0,0,0,0.04)',
          }}
        >
          {card.icon}
        </div>
      </motion.div>
    </motion.div>
  );
};

/* ============================================================
   BORDA DO GRID (aparece quando organizado, canto inferior dir)
   ============================================================ */

interface GridBorderProps {
  scrollYProgress: MotionValue<number>;
}

const GridBorder = ({ scrollYProgress }: GridBorderProps) => {
  const padding = 12;

  const borderOpacity = useTransform(scrollYProgress, [0.6, 0.85], [0, 0.6]);
  const borderScale = useTransform(scrollYProgress, [0.6, 0.85], [0.92, 1]);

  return (
    <motion.div
      className="fixed rounded-xl border border-[#e2e8f0] pointer-events-none"
      style={{
        right: GRID_MARGIN_RIGHT - padding,
        bottom: GRID_MARGIN_BOTTOM - padding,
        width: GRID_WIDTH + padding * 2,
        height: GRID_HEIGHT + padding * 2,
        opacity: borderOpacity,
        scale: borderScale,
        zIndex: 4,
      }}
    />
  );
};

/* ============================================================
   COMPONENTE PRINCIPAL
   Elemento fixed global - usa useScroll() sem target = window
   Escondido em mobile, visivel apenas em md+
   ============================================================ */

const FloatingDataBoxes = () => {
  // useScroll sem target = scroll da window inteira
  const { scrollYProgress } = useScroll();

  return (
    <div className="hidden md:block">
      {/* Borda do grid que aparece ao organizar */}
      <GridBorder scrollYProgress={scrollYProgress} />

      {/* Cards flutuantes com posicao fixed */}
      {CARDS.map((card, index) => (
        <FloatingCard key={card.id} card={card} index={index} scrollYProgress={scrollYProgress} />
      ))}
    </div>
  );
};

export default FloatingDataBoxes;
