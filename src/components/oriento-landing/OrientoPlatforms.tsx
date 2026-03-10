import { useMemo, useState, useRef, useEffect, useCallback } from 'react';
import AnimatedSection from './AnimatedSection';
import { useT } from '@/i18n/context';

/* ============================================================
   Dados das plataformas organizadas por anel orbital
   ============================================================ */

interface Platform {
  name: string;
  icon: React.ReactNode;
}

/* Icones SVG simplificados para cada plataforma - todos em preto */
const BK = '#1a1a1a';
const BK2 = '#333333';

const platformIcons: Record<string, React.ReactNode> = {
  Excel: (
    <svg viewBox="0 0 32 32" className="w-8 h-8">
      <rect x="4" y="4" width="24" height="24" rx="3" fill={BK} />
      <text x="16" y="22" textAnchor="middle" fill="white" fontSize="16" fontWeight="bold" fontFamily="Arial">
        X
      </text>
    </svg>
  ),
  'Google Sheets': (
    <svg viewBox="0 0 32 32" className="w-8 h-8">
      <rect x="6" y="3" width="20" height="26" rx="2" fill={BK} />
      <rect x="10" y="10" width="12" height="3" rx="0.5" fill="white" />
      <rect x="10" y="15" width="12" height="3" rx="0.5" fill="white" />
      <rect x="10" y="20" width="12" height="3" rx="0.5" fill="white" />
      <line x1="16" y1="10" x2="16" y2="23" stroke={BK} strokeWidth="1" />
    </svg>
  ),
  QuickBooks: (
    <svg viewBox="0 0 32 32" className="w-8 h-8">
      <circle cx="16" cy="16" r="13" fill={BK} />
      <text x="16" y="21" textAnchor="middle" fill="white" fontSize="14" fontWeight="bold" fontFamily="Arial">
        Q
      </text>
    </svg>
  ),
  SAP: (
    <svg viewBox="0 0 32 32" className="w-8 h-8">
      <rect x="3" y="8" width="26" height="16" rx="2" fill={BK} />
      <text x="16" y="20" textAnchor="middle" fill="white" fontSize="10" fontWeight="bold" fontFamily="Arial">
        SAP
      </text>
    </svg>
  ),
  Salesforce: (
    <svg viewBox="0 0 32 32" className="w-8 h-8">
      <path d="M8 18c0-4 3-7 6-7 2-3 5-4 8-2 2-1 4 0 5 2 2 1 3 3 2 5 1 2 0 5-3 5H10c-3 0-4-2-2-3z" fill={BK} />
    </svg>
  ),
  HubSpot: (
    <svg viewBox="0 0 32 32" className="w-8 h-8">
      <circle cx="16" cy="16" r="12" fill={BK} />
      <circle cx="16" cy="16" r="5" fill="white" />
      <circle cx="16" cy="16" r="2" fill={BK} />
      <rect x="20" y="9" width="2" height="6" rx="1" fill="white" transform="rotate(45 21 12)" />
    </svg>
  ),
  Shopify: (
    <svg viewBox="0 0 32 32" className="w-8 h-8">
      <path d="M20 5l2 1-8 22-6-2 1-3h4l4-14-3-1 1-3h5z" fill={BK} />
      <path d="M22 6l-2-1v-1l4 1-2 20-4-1 4-18z" fill={BK2} />
    </svg>
  ),
  Stripe: (
    <svg viewBox="0 0 32 32" className="w-8 h-8">
      <rect x="4" y="4" width="24" height="24" rx="4" fill={BK} />
      <text x="16" y="22" textAnchor="middle" fill="white" fontSize="18" fontWeight="bold" fontFamily="Arial">
        S
      </text>
    </svg>
  ),
  PostgreSQL: (
    <svg viewBox="0 0 32 32" className="w-8 h-8">
      <ellipse cx="16" cy="14" rx="10" ry="8" fill={BK} />
      <ellipse cx="16" cy="14" rx="7" ry="5" fill={BK2} />
      <path d="M20 18c1 4 3 8 1 10s-4 0-4-2" stroke={BK} strokeWidth="2" fill="none" />
    </svg>
  ),
  MySQL: (
    <svg viewBox="0 0 32 32" className="w-8 h-8">
      <circle cx="16" cy="15" r="11" fill={BK} />
      <path d="M10 20c2-4 5-8 12-6" stroke="white" strokeWidth="2" fill="none" />
      <circle cx="20" cy="12" r="2" fill="white" />
    </svg>
  ),
  MongoDB: (
    <svg viewBox="0 0 32 32" className="w-8 h-8">
      <path d="M16 3c-2 5-7 8-7 15 0 5 3 10 7 11 4-1 7-6 7-11 0-7-5-10-7-15z" fill={BK} />
      <path d="M15.5 14v12" stroke={BK2} strokeWidth="1.5" />
    </svg>
  ),
  'Google Analytics': (
    <svg viewBox="0 0 32 32" className="w-8 h-8">
      <rect x="6" y="18" width="5" height="10" rx="1" fill={BK2} />
      <rect x="13.5" y="12" width="5" height="16" rx="1" fill={BK} />
      <rect x="21" y="4" width="5" height="24" rx="1" fill={BK2} />
    </svg>
  ),
  'Meta Ads': (
    <svg viewBox="0 0 32 32" className="w-8 h-8">
      <rect x="4" y="4" width="24" height="24" rx="4" fill={BK} />
      <text x="16" y="23" textAnchor="middle" fill="white" fontSize="20" fontWeight="bold" fontFamily="Arial">
        f
      </text>
    </svg>
  ),
  'Google Ads': (
    <svg viewBox="0 0 32 32" className="w-8 h-8">
      <path d="M6 24l8-16 4 2-8 16z" fill={BK2} />
      <path d="M14 8l8-4 4 8-8 4z" fill={BK} />
      <circle cx="8" cy="24" r="4" fill={BK} />
    </svg>
  ),
  Slack: (
    <svg viewBox="0 0 32 32" className="w-8 h-8">
      <rect x="7" y="13" width="8" height="3" rx="1.5" fill={BK} />
      <rect x="17" y="13" width="8" height="3" rx="1.5" fill={BK2} />
      <rect x="13" y="7" width="3" height="8" rx="1.5" fill={BK2} />
      <rect x="13" y="17" width="3" height="8" rx="1.5" fill={BK} />
      <circle cx="11" cy="10" r="2" fill={BK} />
      <circle cx="21" cy="10" r="2" fill={BK2} />
      <circle cx="11" cy="22" r="2" fill={BK2} />
      <circle cx="21" cy="22" r="2" fill={BK} />
    </svg>
  ),
  Notion: (
    <svg viewBox="0 0 32 32" className="w-8 h-8">
      <rect x="6" y="4" width="20" height="24" rx="3" fill={BK} />
      <text x="16" y="22" textAnchor="middle" fill="white" fontSize="16" fontWeight="bold" fontFamily="serif">
        N
      </text>
    </svg>
  ),
  Airtable: (
    <svg viewBox="0 0 32 32" className="w-8 h-8">
      <path d="M16 4L28 10V18L16 28L4 18V10L16 4Z" fill={BK2} />
      <path d="M16 4L28 10V18L16 14V4Z" fill={BK} />
      <path d="M16 14L28 18L16 28V14Z" fill={BK2} />
      <path d="M16 14L4 18L16 28V14Z" fill={BK} />
    </svg>
  ),
  Zapier: (
    <svg viewBox="0 0 32 32" className="w-8 h-8">
      <rect x="4" y="4" width="24" height="24" rx="4" fill={BK} />
      <text x="16" y="22" textAnchor="middle" fill="white" fontSize="16" fontWeight="bold" fontFamily="Arial">
        Z
      </text>
    </svg>
  ),
  'Power BI': (
    <svg viewBox="0 0 32 32" className="w-8 h-8">
      <rect x="7" y="16" width="4" height="12" rx="1" fill={BK2} />
      <rect x="14" y="10" width="4" height="18" rx="1" fill={BK} />
      <rect x="21" y="4" width="4" height="24" rx="1" fill={BK2} />
    </svg>
  ),
  Tableau: (
    <svg viewBox="0 0 32 32" className="w-8 h-8">
      <line x1="16" y1="4" x2="16" y2="28" stroke={BK} strokeWidth="3" />
      <line x1="4" y1="16" x2="28" y2="16" stroke={BK2} strokeWidth="3" />
      <line x1="8" y1="8" x2="24" y2="24" stroke={BK} strokeWidth="2" opacity="0.5" />
      <line x1="24" y1="8" x2="8" y2="24" stroke={BK2} strokeWidth="2" opacity="0.5" />
    </svg>
  ),
  Mailchimp: (
    <svg viewBox="0 0 32 32" className="w-8 h-8">
      <rect x="4" y="4" width="24" height="24" rx="4" fill={BK} />
      <text x="16" y="22" textAnchor="middle" fill="white" fontSize="16" fontWeight="bold" fontFamily="Arial">
        M
      </text>
    </svg>
  ),
  Zendesk: (
    <svg viewBox="0 0 32 32" className="w-8 h-8">
      <circle cx="16" cy="16" r="13" fill={BK} />
      <path d="M10 12l12 0-6 8z" fill="white" />
    </svg>
  ),
  Jira: (
    <svg viewBox="0 0 32 32" className="w-8 h-8">
      <path d="M16 4l12 12-12 12L4 16 16 4z" fill={BK} />
      <path d="M16 10l6 6-6 6-6-6 6-6z" fill={BK2} />
    </svg>
  ),
  Asana: (
    <svg viewBox="0 0 32 32" className="w-8 h-8">
      <circle cx="16" cy="22" r="5" fill={BK} />
      <circle cx="9" cy="12" r="5" fill={BK2} />
      <circle cx="23" cy="12" r="5" fill={BK} />
    </svg>
  ),
  Xero: (
    <svg viewBox="0 0 32 32" className="w-8 h-8">
      <circle cx="16" cy="16" r="13" fill={BK} />
      <text x="16" y="22" textAnchor="middle" fill="white" fontSize="16" fontWeight="bold" fontFamily="Arial">
        X
      </text>
    </svg>
  ),
  /* Novas plataformas */
  'Monday.com': (
    <svg viewBox="0 0 32 32" className="w-8 h-8">
      <rect x="4" y="4" width="24" height="24" rx="4" fill={BK} />
      <circle cx="11" cy="20" r="3" fill="white" />
      <circle cx="21" cy="20" r="3" fill="white" />
      <circle cx="16" cy="12" r="3" fill="white" />
    </svg>
  ),
  Pipedrive: (
    <svg viewBox="0 0 32 32" className="w-8 h-8">
      <circle cx="16" cy="16" r="13" fill={BK} />
      <path d="M14 10c3-1 6 0 7 3s0 6-3 7-6 0-7-3 0-6 3-7z" fill="white" stroke="white" strokeWidth="1" />
      <line x1="14" y1="20" x2="14" y2="25" stroke="white" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  ),
  'RD Station': (
    <svg viewBox="0 0 32 32" className="w-8 h-8">
      <rect x="4" y="4" width="24" height="24" rx="4" fill={BK} />
      <text x="10" y="22" textAnchor="middle" fill="white" fontSize="12" fontWeight="bold" fontFamily="Arial">
        R
      </text>
      <text x="22" y="22" textAnchor="middle" fill="white" fontSize="12" fontWeight="bold" fontFamily="Arial">
        D
      </text>
    </svg>
  ),
  'Tiny ERP': (
    <svg viewBox="0 0 32 32" className="w-8 h-8">
      <rect x="4" y="4" width="24" height="24" rx="4" fill={BK} />
      <text x="16" y="22" textAnchor="middle" fill="white" fontSize="10" fontWeight="bold" fontFamily="Arial">
        tiny
      </text>
    </svg>
  ),
  Bling: (
    <svg viewBox="0 0 32 32" className="w-8 h-8">
      <rect x="4" y="4" width="24" height="24" rx="4" fill={BK} />
      <text x="16" y="22" textAnchor="middle" fill="white" fontSize="10" fontWeight="bold" fontFamily="Arial">
        bling
      </text>
    </svg>
  ),
  ContaAzul: (
    <svg viewBox="0 0 32 32" className="w-8 h-8">
      <circle cx="16" cy="16" r="13" fill={BK} />
      <text x="16" y="21" textAnchor="middle" fill="white" fontSize="10" fontWeight="bold" fontFamily="Arial">
        CA
      </text>
    </svg>
  ),
  Omie: (
    <svg viewBox="0 0 32 32" className="w-8 h-8">
      <rect x="4" y="4" width="24" height="24" rx="12" fill={BK} />
      <text x="16" y="21" textAnchor="middle" fill="white" fontSize="10" fontWeight="bold" fontFamily="Arial">
        omie
      </text>
    </svg>
  ),
  Nuvemshop: (
    <svg viewBox="0 0 32 32" className="w-8 h-8">
      <path d="M8 20c0-4 3-7 7-7 1-3 4-5 7-4 3 1 4 3 4 6 2 1 3 3 2 5-1 2-3 3-5 3H10c-2 0-3-1-2-3z" fill={BK} />
    </svg>
  ),
};

/* Distribuicao das plataformas nos 3 aneis orbitais (33 total, sem duplicatas) */
const innerRing: Platform[] = [
  { name: 'Excel', icon: platformIcons['Excel'] },
  { name: 'Google Sheets', icon: platformIcons['Google Sheets'] },
  { name: 'Stripe', icon: platformIcons['Stripe'] },
  { name: 'Salesforce', icon: platformIcons['Salesforce'] },
  { name: 'PostgreSQL', icon: platformIcons['PostgreSQL'] },
  { name: 'Slack', icon: platformIcons['Slack'] },
  { name: 'Notion', icon: platformIcons['Notion'] },
  { name: 'Zapier', icon: platformIcons['Zapier'] },
  { name: 'Pipedrive', icon: platformIcons['Pipedrive'] },
  { name: 'ContaAzul', icon: platformIcons['ContaAzul'] },
];

const middleRing: Platform[] = [
  { name: 'HubSpot', icon: platformIcons['HubSpot'] },
  { name: 'Shopify', icon: platformIcons['Shopify'] },
  { name: 'MySQL', icon: platformIcons['MySQL'] },
  { name: 'Google Analytics', icon: platformIcons['Google Analytics'] },
  { name: 'Meta Ads', icon: platformIcons['Meta Ads'] },
  { name: 'Google Ads', icon: platformIcons['Google Ads'] },
  { name: 'Airtable', icon: platformIcons['Airtable'] },
  { name: 'Power BI', icon: platformIcons['Power BI'] },
  { name: 'Mailchimp', icon: platformIcons['Mailchimp'] },
  { name: 'RD Station', icon: platformIcons['RD Station'] },
  { name: 'Monday.com', icon: platformIcons['Monday.com'] },
  { name: 'Omie', icon: platformIcons['Omie'] },
];

const outerRing: Platform[] = [
  { name: 'QuickBooks', icon: platformIcons['QuickBooks'] },
  { name: 'SAP', icon: platformIcons['SAP'] },
  { name: 'MongoDB', icon: platformIcons['MongoDB'] },
  { name: 'Tableau', icon: platformIcons['Tableau'] },
  { name: 'Zendesk', icon: platformIcons['Zendesk'] },
  { name: 'Jira', icon: platformIcons['Jira'] },
  { name: 'Asana', icon: platformIcons['Asana'] },
  { name: 'Xero', icon: platformIcons['Xero'] },
  { name: 'Tiny ERP', icon: platformIcons['Tiny ERP'] },
  { name: 'Bling', icon: platformIcons['Bling'] },
  { name: 'Nuvemshop', icon: platformIcons['Nuvemshop'] },
];

/* Todas as plataformas para o grid mobile (sem duplicatas) */
const allPlatforms: Platform[] = (() => {
  const seen = new Set<string>();
  const result: Platform[] = [];
  for (const p of [...innerRing, ...middleRing, ...outerRing]) {
    if (!seen.has(p.name)) {
      seen.add(p.name);
      result.push(p);
    }
  }
  return result;
})();

/* ============================================================
   Estilos CSS para animacoes orbitais
   ============================================================ */

const orbitStyles = `
@keyframes orbit {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}
@keyframes counter-orbit {
  from { transform: rotate(0deg); }
  to { transform: rotate(-360deg); }
}
@keyframes orbit-reverse {
  from { transform: rotate(0deg); }
  to { transform: rotate(-360deg); }
}
@keyframes counter-orbit-reverse {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}
@keyframes centerBreathe {
  0%, 100% { transform: scale(0.95); }
  50% { transform: scale(1.05); }
}
@keyframes dotPulse {
  0%, 100% { opacity: 0.4; transform: scale(0.8) translate(0, 0); }
  50% { opacity: 1; transform: scale(1.2) translate(var(--drift-x), var(--drift-y)); }
}
@keyframes gradientSpin {
  0% { background-position: 0% 50%; }
  25% { background-position: 100% 50%; }
  50% { background-position: 50% 0%; }
  75% { background-position: 50% 100%; }
  100% { background-position: 0% 50%; }
}
@keyframes oPulse {
  0%, 100% { transform: scale(0.92); }
  50% { transform: scale(1.1); }
}
@keyframes marquee-left {
  0% { transform: translateX(0); }
  100% { transform: translateX(-50%); }
}
@keyframes marquee-right {
  0% { transform: translateX(-50%); }
  100% { transform: translateX(0); }
}
`;

/* ============================================================
   Centro AI - Canvas com milhares de pontos orbitando (vortex)
   + pulsos solares vindo das conexoes para o centro
   ============================================================ */

const CANVAS_SIZE = 750;
const RING_BASE_INITIAL = 42; // raio fixo (tamanho nao muda)
const RING_BASE_MAX = 42; // mesmo valor - nao cresce em raio
const RING_HALF_INITIAL = 1.2; // fino no inicio mas visivel
const RING_HALF_MAX = 6; // fica grosso com dados
const INITIAL_DOT_COUNT = 50; // poucos no inicio
const DOTS_PER_PULSE = 14; // muitos dots por absorção
const MAX_DOTS = 2500;
const RING_GROWTH = 0; // raio nao cresce, so espessura
const SEGMENTS = 360;

// Fisica do anel
const SPRING_K = 6;
const DAMPING = 4;
const TENSION_K = 200;
const IMPACT_STRENGTH = -3;
const IMPACT_WIDTH = 15;

// Paleta de cores dos pulsos (R,G,B)
const PULSE_COLORS: [number, number, number][] = [
  [139, 92, 246], // #8B5CF6 (centro do gradiente)
  [110, 113, 249], // #6E71F9 (inicio do gradiente)
  [124, 58, 237], // #7C3AED (fim do gradiente)
  [99, 102, 241], // #6366F1 (indigo variacao)
  [129, 80, 243], // variacao intermediaria
  [147, 110, 250], // variacao clara
];
const BASE_COLOR: [number, number, number] = [110, 113, 249]; // #6E71F9 - inicio do gradiente
const COLOR_FADE_SPEED = 0.6; // velocidade de retorno ao roxo

interface CoreDot {
  angle: number;
  offset: number; // 0-1 normalizado (so para fora, nunca sobre o texto)
  size: number;
  phase: number;
  pulseSpeed: number;
  baseOpacity: number;
  driftX: number;
  driftY: number;
  driftSpeed: number;
}

interface SolarPulse {
  angle: number;
  startR: number;
  r: number;
  speed: number;
  size: number;
  color: [number, number, number]; // cor RGB do pulso
}

const AICenterCanvas = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const isVisibleRef = useRef(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const dpr = window.devicePixelRatio || 1;
    canvas.width = CANVAS_SIZE * dpr;
    canvas.height = CANVAS_SIZE * dpr;
    const ctx = canvas.getContext('2d')!;
    ctx.scale(dpr, dpr);

    const cx = CANVAS_SIZE / 2;
    const cy = CANVAS_SIZE / 2;

    // Estado mutavel - cresce com dados absorvidos
    let ringBase = RING_BASE_INITIAL;
    let ringHalf = RING_HALF_INITIAL;
    let totalAbsorbed = 0; // contador de pulsos absorvidos

    // Funcao para criar um dot aleatorio (offset normalizado 0-1)
    const makeDot = (): CoreDot => ({
      angle: Math.random() * Math.PI * 2,
      offset: Math.random(), // 0-1, multiplicado por ringHalf*2 no render
      size: 0.5 + Math.random() * 1.8,
      phase: Math.random() * Math.PI * 2,
      pulseSpeed: 0.8 + Math.random() * 3.5,
      baseOpacity: 0.3 + Math.random() * 0.7,
      driftX: (Math.random() - 0.5) * 2.5,
      driftY: (Math.random() - 0.5) * 2.5,
      driftSpeed: 1 + Math.random() * 2,
    });

    // Pontos no anel - circulo perfeito por padrao, deformado por impactos
    const coreDots: CoreDot[] = Array.from({ length: INITIAL_DOT_COUNT }, makeDot);

    // Campo de deformacao do anel (por segmento angular)
    const displacement = new Float32Array(SEGMENTS);
    const velocity = new Float32Array(SEGMENTS);

    // Cor por segmento (RGB) - comeca roxo, muda com impactos
    const segR = new Float32Array(SEGMENTS).fill(BASE_COLOR[0]);
    const segG = new Float32Array(SEGMENTS).fill(BASE_COLOR[1]);
    const segB = new Float32Array(SEGMENTS).fill(BASE_COLOR[2]);

    // Flashes de absorcao (feedback visual de crescimento)
    interface AbsorptionFlash {
      angle: number;
      time: number;
      strength: number;
      color: [number, number, number];
    }
    const flashes: AbsorptionFlash[] = [];

    // Pulsos solares
    const ringTargets = [155, 260, 355];
    const pulses: SolarPulse[] = [];
    let spawnTimer = 0;
    let prevTime = 0;

    // Observer de visibilidade
    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisibleRef.current = entry.isIntersecting;
      },
      { threshold: 0.1 },
    );
    observer.observe(canvas);

    let animId: number;
    const animate = (time: number) => {
      animId = requestAnimationFrame(animate);
      if (!isVisibleRef.current) {
        prevTime = time;
        return;
      }

      const dt = Math.min((time - prevTime) / 1000, 0.1);
      prevTime = time;
      const t = time / 1000;

      ctx.clearRect(0, 0, CANVAS_SIZE, CANVAS_SIZE);

      // Evolucao baseada na espessura (quanto engrossou)
      const evolution = Math.min(1, (ringHalf - RING_HALF_INITIAL) / (RING_HALF_MAX - RING_HALF_INITIAL));

      // Fisica do anel - spring-damper com propagacao de onda
      const clampedDt = Math.min(dt, 0.02);
      for (let i = 0; i < SEGMENTS; i++) {
        const prev = displacement[(i - 1 + SEGMENTS) % SEGMENTS];
        const next = displacement[(i + 1) % SEGMENTS];
        const tension = (prev + next - 2 * displacement[i]) * TENSION_K;
        const spring = -SPRING_K * displacement[i];
        const damp = -DAMPING * velocity[i];
        velocity[i] += (spring + damp + tension) * clampedDt;
        displacement[i] += velocity[i] * clampedDt;
        // Cores voltam gradualmente ao roxo base
        segR[i] += (BASE_COLOR[0] - segR[i]) * COLOR_FADE_SPEED * clampedDt;
        segG[i] += (BASE_COLOR[1] - segG[i]) * COLOR_FADE_SPEED * clampedDt;
        segB[i] += (BASE_COLOR[2] - segB[i]) * COLOR_FADE_SPEED * clampedDt;
      }

      // Pontos do anel - crescem PARA FORA (nunca sobre o texto)
      const dotBrightBoost = 1 + evolution * 0.5;
      for (const dot of coreDots) {
        const pulse = Math.sin(t * dot.pulseSpeed + dot.phase);
        const norm = (pulse + 1) / 2;

        const dx = Math.sin(t * dot.driftSpeed + dot.phase) * dot.driftX;
        const dy = Math.cos(t * dot.driftSpeed + dot.phase * 1.3) * dot.driftY;

        // Ler deformacao e cor do campo (interpolacao entre segmentos)
        const segFloat = (dot.angle / (Math.PI * 2)) * SEGMENTS;
        const segIdx = Math.floor(segFloat) % SEGMENTS;
        const segNext = (segIdx + 1) % SEGMENTS;
        const frac = segFloat - Math.floor(segFloat);
        const disp = displacement[segIdx] * (1 - frac) + displacement[segNext] * frac;
        const dotR = segR[segIdx] * (1 - frac) + segR[segNext] * frac;
        const dotG = segG[segIdx] * (1 - frac) + segG[segNext] * frac;
        const dotB = segB[segIdx] * (1 - frac) + segB[segNext] * frac;

        // Raio = borda interna fixa (ringBase) + offset para fora + deformacao
        const r = ringBase + dot.offset * 2 * ringHalf + disp;
        const x = cx + Math.cos(dot.angle) * r + dx;
        const y = cy + Math.sin(dot.angle) * r + dy;

        let opacity = dot.baseOpacity * (0.05 + 0.95 * norm) * dotBrightBoost;
        let size = dot.size * (0.3 + 0.9 * norm);

        const impactGlow = Math.min(1, Math.abs(disp) / 4);
        opacity = Math.min(1, opacity + impactGlow * 0.4);
        size += impactGlow * 0.8;

        ctx.beginPath();
        ctx.arc(x, y, size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${Math.round(dotR)},${Math.round(dotG)},${Math.round(dotB)},${Math.min(1, opacity)})`;
        ctx.fill();
      }

      // Flashes de absorcao com cor do pulso
      for (let i = flashes.length - 1; i >= 0; i--) {
        const f = flashes[i];
        const age = t - f.time;
        if (age > 0.6) {
          flashes.splice(i, 1);
          continue;
        }
        const progress = age / 0.6;
        const flashR = ringBase + ringHalf * 2 + progress * 20;
        const flashOpacity = f.strength * (1 - progress) * 0.5;
        const fx = cx + Math.cos(f.angle) * (ringBase + ringHalf);
        const fy = cy + Math.sin(f.angle) * (ringBase + ringHalf);
        const [cr, cg, cb] = f.color;
        const flashGrad = ctx.createRadialGradient(fx, fy, 0, fx, fy, flashR * 0.5);
        flashGrad.addColorStop(0, `rgba(${cr},${cg},${cb},${flashOpacity})`);
        flashGrad.addColorStop(0.4, `rgba(${cr},${cg},${cb},${flashOpacity * 0.3})`);
        flashGrad.addColorStop(1, 'transparent');
        ctx.fillStyle = flashGrad;
        ctx.beginPath();
        ctx.arc(fx, fy, flashR * 0.5, 0, Math.PI * 2);
        ctx.fill();
      }

      // Spawn pulsos solares com cores variadas
      spawnTimer += dt;
      if (spawnTimer > 0.2 && pulses.length < 50) {
        spawnTimer = 0;
        const ringR = ringTargets[Math.floor(Math.random() * 3)];
        const color = PULSE_COLORS[Math.floor(Math.random() * PULSE_COLORS.length)];
        pulses.push({
          angle: Math.random() * Math.PI * 2,
          startR: ringR,
          r: ringR,
          speed: 80 + Math.random() * 130,
          size: 2 + Math.random() * 2.5,
          color,
        });
      }

      // Atualizar e desenhar pulsos solares (viajam PARA DENTRO)
      for (let i = pulses.length - 1; i >= 0; i--) {
        const p = pulses[i];
        p.r -= p.speed * dt;

        // Chegou no anel - deforma + pinta cor + cresce
        if (p.r <= ringBase + ringHalf * 2) {
          const hitSeg = Math.round((p.angle / (Math.PI * 2)) * SEGMENTS) % SEGMENTS;
          for (let j = -IMPACT_WIDTH; j <= IMPACT_WIDTH; j++) {
            const idx = (hitSeg + j + SEGMENTS) % SEGMENTS;
            const falloff = Math.cos((j / IMPACT_WIDTH) * Math.PI * 0.5);
            displacement[idx] += IMPACT_STRENGTH * falloff;
            velocity[idx] += IMPACT_STRENGTH * falloff * 0.8;
            // Pintar segmentos com a cor do pulso
            segR[idx] = segR[idx] + (p.color[0] - segR[idx]) * falloff;
            segG[idx] = segG[idx] + (p.color[1] - segG[idx]) * falloff;
            segB[idx] = segB[idx] + (p.color[2] - segB[idx]) * falloff;
          }
          // Crescimento: espessura aumenta, novos dots
          totalAbsorbed++;
          ringHalf = Math.min(
            RING_HALF_MAX,
            RING_HALF_INITIAL + (RING_HALF_MAX - RING_HALF_INITIAL) * (totalAbsorbed / 150),
          );
          if (coreDots.length < MAX_DOTS) {
            for (let d = 0; d < DOTS_PER_PULSE; d++) {
              coreDots.push(makeDot());
            }
          }
          // Flash colorido no ponto de impacto
          flashes.push({
            angle: p.angle,
            time: t,
            strength: 0.6 + Math.min(0.4, totalAbsorbed * 0.005),
            color: p.color,
          });
          pulses.splice(i, 1);
          continue;
        }

        const totalDist = p.startR - (ringBase + ringHalf * 2);
        const traveled = p.startR - p.r;
        const progress = Math.max(0, traveled / Math.max(1, totalDist));
        const opacity = 0.85 * (1 - progress * 0.3);
        const x = cx + Math.cos(p.angle) * p.r;
        const y = cy + Math.sin(p.angle) * p.r;
        const [pr, pg, pb] = p.color;

        // Trail com cor do pulso
        const trailLen = 30 + p.size * 4;
        const tx = cx + Math.cos(p.angle) * Math.min(p.r + trailLen, p.startR);
        const ty = cy + Math.sin(p.angle) * Math.min(p.r + trailLen, p.startR);
        const trailGrad = ctx.createLinearGradient(x, y, tx, ty);
        trailGrad.addColorStop(0, `rgba(${pr},${pg},${pb},${opacity * 0.5})`);
        trailGrad.addColorStop(0.4, `rgba(${pr},${pg},${pb},${opacity * 0.2})`);
        trailGrad.addColorStop(1, 'transparent');
        ctx.strokeStyle = trailGrad;
        ctx.lineWidth = p.size * 0.8;
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(tx, ty);
        ctx.stroke();

        // Glow externo com cor
        ctx.beginPath();
        ctx.arc(x, y, p.size * 4, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${pr},${pg},${pb},${opacity * 0.1})`;
        ctx.fill();

        // Halo medio
        ctx.beginPath();
        ctx.arc(x, y, p.size * 2, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${pr},${pg},${pb},${opacity * 0.25})`;
        ctx.fill();

        // Nucleo brilhante (clareia a cor do pulso)
        const lr = Math.min(255, pr + 80);
        const lg = Math.min(255, pg + 80);
        const lb = Math.min(255, pb + 80);
        ctx.beginPath();
        ctx.arc(x, y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${lr},${lg},${lb},${opacity})`;
        ctx.fill();
      }
    };

    prevTime = performance.now();
    animId = requestAnimationFrame(animate);
    return () => {
      cancelAnimationFrame(animId);
      observer.disconnect();
    };
  }, []);

  return (
    <>
      <canvas
        ref={canvasRef}
        className="absolute top-0 left-0 pointer-events-none"
        style={{ width: CANVAS_SIZE, height: CANVAS_SIZE }}
      />
      {/* "O" vazado do oriento com gradiente animado */}
      <div
        className="absolute top-1/2 left-1/2 z-10 flex items-center justify-center pointer-events-none"
        style={{
          width: 60,
          height: 60,
          marginLeft: -30,
          marginTop: -30,
        }}
      >
        <span
          className="font-aldrich text-[38px] text-transparent bg-clip-text"
          style={{
            backgroundImage: 'linear-gradient(90deg, #6E71F9, #8B5CF6, #7C3AED, #6E71F9)',
            backgroundSize: '300% 100%',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            display: 'inline-block',
            animation: 'gradientSpin 4s ease-in-out infinite, oPulse 3s ease-in-out infinite',
          }}
        >
          O
        </span>
      </div>
    </>
  );
};

/* Versao mobile do centro AI (CSS puro para performance) */
const AICenterCircleMobile = () => {
  const mobileSize = 80;
  const mobileRadius = 30;
  const mobileDotCount = 16;

  const dots = useMemo(
    () =>
      Array.from({ length: mobileDotCount }, (_, i) => {
        const angle = (2 * Math.PI * i) / mobileDotCount;
        const baseX = Math.cos(angle) * mobileRadius;
        const baseY = Math.sin(angle) * mobileRadius;
        const driftX = Math.cos(angle) * (3 + Math.random() * 4);
        const driftY = Math.sin(angle) * (3 + Math.random() * 4);
        const duration = 2 + Math.random() * 3;
        const delay = Math.random() * 4;
        return { index: i, baseX, baseY, driftX, driftY, duration, delay };
      }),
    [],
  );

  return (
    <div
      className="relative mx-auto mb-8"
      style={{
        width: mobileSize,
        height: mobileSize,
        animation: 'centerBreathe 5s ease-in-out infinite',
        transform: 'translate(0, 0)',
      }}
    >
      <div
        className="absolute inset-0 rounded-full"
        style={{
          background: 'radial-gradient(circle, rgba(139,92,246,0.15) 0%, rgba(139,92,246,0.05) 50%, transparent 70%)',
        }}
      />
      <div className="absolute inset-0">
        {dots.map((dot) => (
          <div
            key={dot.index}
            className="absolute rounded-full"
            style={
              {
                width: 3,
                height: 3,
                backgroundColor: '#8B5CF6',
                left: mobileSize / 2 + dot.baseX - 1.5,
                top: mobileSize / 2 + dot.baseY - 1.5,
                boxShadow: '0 0 3px 1px rgba(139,92,246,0.4)',
                '--drift-x': `${dot.driftX}px`,
                '--drift-y': `${dot.driftY}px`,
                animation: `dotPulse ${dot.duration}s ease-in-out ${dot.delay}s infinite`,
              } as React.CSSProperties
            }
          />
        ))}
      </div>
      <div className="absolute inset-0 flex items-center justify-center">
        <span
          className="font-aldrich text-[28px] text-transparent bg-clip-text"
          style={{
            backgroundImage: 'linear-gradient(90deg, #6E71F9, #8B5CF6, #7C3AED, #6E71F9)',
            backgroundSize: '300% 100%',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            display: 'inline-block',
            animation: 'gradientSpin 4s ease-in-out infinite, oPulse 3s ease-in-out infinite',
          }}
        >
          O
        </span>
      </div>
    </div>
  );
};

/* ============================================================
   Card de plataforma individual
   Altura flexivel para acomodar nomes longos em 2 linhas
   ============================================================ */

const PlatformCard = ({ platform }: { platform: Platform }) => (
  <div className="flex flex-col items-center justify-center bg-white rounded-xl shadow-sm border border-gray-100 px-1 py-1.5 w-[60px] sm:w-16 h-[62px] sm:h-[70px]">
    <div className="w-7 h-7 sm:w-8 sm:h-8 flex items-center justify-center flex-shrink-0">{platform.icon}</div>
    <span className="text-[8px] sm:text-[9px] text-[#586a80] w-full text-center leading-[1.2] mt-0.5">
      {platform.name}
    </span>
  </div>
);

/* ============================================================
   Anel orbital - hover individual por orbita
   Apenas a orbita com mouse pausa, as outras continuam
   ============================================================ */

interface OrbitRingProps {
  platforms: Platform[];
  radius: number;
  duration: number;
  reverse?: boolean;
}

const OrbitRing = ({ platforms, radius, duration, reverse = false }: OrbitRingProps) => {
  const [hovered, setHovered] = useState(false);
  const hoverCountRef = useRef(0);

  const handleCardEnter = useCallback(() => {
    hoverCountRef.current++;
    setHovered(true);
  }, []);

  const handleCardLeave = useCallback(() => {
    hoverCountRef.current--;
    setTimeout(() => {
      if (hoverCountRef.current <= 0) {
        hoverCountRef.current = 0;
        setHovered(false);
      }
    }, 100);
  }, []);

  const angleStep = 360 / platforms.length;
  const animName = reverse ? 'orbit-reverse' : 'orbit';
  const counterAnimName = reverse ? 'counter-orbit-reverse' : 'counter-orbit';
  // play-state dentro do shorthand para garantir que nao seja sobrescrito
  const playState = hovered ? 'paused' : 'running';

  return (
    <>
      {/* Anel com gradiente roxo animado */}
      <svg
        className="absolute top-1/2 left-1/2 pointer-events-none"
        style={{
          width: radius * 2 + 4,
          height: radius * 2 + 4,
          marginLeft: -(radius + 2),
          marginTop: -(radius + 2),
          animation: `orbit ${duration * 2}s linear infinite`,
        }}
      >
        <defs>
          <linearGradient id={`orbitGrad-${radius}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#6E71F9" stopOpacity="0.5" />
            <stop offset="40%" stopColor="#8B5CF6" stopOpacity="0.15" />
            <stop offset="70%" stopColor="#7C3AED" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#6E71F9" stopOpacity="0.1" />
          </linearGradient>
        </defs>
        <circle
          cx={radius + 2}
          cy={radius + 2}
          r={radius}
          fill="none"
          stroke={`url(#orbitGrad-${radius})`}
          strokeWidth="1.5"
          strokeDasharray="8 6"
        />
      </svg>

      {/* Container que gira - pointer-events none para nao bloquear outros aneis */}
      <div
        className="absolute top-1/2 left-1/2"
        style={{
          width: radius * 2,
          height: radius * 2,
          marginLeft: -radius,
          marginTop: -radius,
          animation: `${animName} ${duration}s linear infinite ${playState}`,
          pointerEvents: 'none',
        }}
      >
        {platforms.map((platform, i) => {
          const angle = angleStep * i * (Math.PI / 180);

          return (
            <div
              key={`${platform.name}-${i}`}
              className="absolute"
              style={{
                left: radius + radius * Math.sin(angle),
                top: radius - radius * Math.cos(angle),
                transform: 'translate(-50%, -50%)',
                pointerEvents: 'auto',
              }}
              onMouseEnter={handleCardEnter}
              onMouseLeave={handleCardLeave}
            >
              {/* Counter-rotate para manter o card na horizontal */}
              <div
                style={{
                  animation: `${counterAnimName} ${duration}s linear infinite ${playState}`,
                }}
              >
                <PlatformCard platform={platform} />
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
};

/* ============================================================
   Orbitas responsivas - escala de 750px para caber na tela
   ============================================================ */

const ORBIT_SIZE = 750;

const ResponsiveOrbits = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => {
      const w = entry.contentRect.width;
      setScale(Math.min(1, w / ORBIT_SIZE));
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <div ref={containerRef} className="w-full overflow-hidden">
      <div
        className="relative"
        style={{
          width: ORBIT_SIZE,
          height: ORBIT_SIZE,
          left: '50%',
          marginLeft: -(ORBIT_SIZE / 2),
          transform: `scale(${scale})`,
          transformOrigin: 'top center',
          marginBottom: -(ORBIT_SIZE * (1 - scale)),
        }}
      >
        {/* Centro - Canvas com vortex de pontos + pulsos solares */}
        <AICenterCanvas />

        {/* Anel interno - 10 plataformas */}
        <OrbitRing platforms={innerRing} radius={155} duration={22} />

        {/* Anel medio - 12 plataformas, direcao oposta */}
        <OrbitRing platforms={middleRing} radius={260} duration={32} reverse />

        {/* Anel externo - 11 plataformas */}
        <OrbitRing platforms={outerRing} radius={355} duration={42} />
      </div>
    </div>
  );
};

/* ============================================================
   Componente principal - Plataformas Conectaveis
   ============================================================ */

const OrientoPlatforms = () => {
  const { t } = useT('platforms');
  return (
    <>
      <style>{orbitStyles}</style>
      <section id="plataformas" className="bg-white py-20 md:py-28 overflow-hidden">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <AnimatedSection>
            <div className="text-center mb-16 max-w-[640px] mx-auto">
              <h2
                className="font-aldrich leading-[1.2] tracking-[-0.64px] mb-4"
                style={{ fontSize: 'clamp(26px, 4vw, 32px)', fontWeight: 300 }}
              >
                <span className="text-[#061b31]">{t('header')}</span>
              </h2>
              <p className="text-[16px] text-[#7d8a9a]">{t('subtitle')}</p>
            </div>
          </AnimatedSection>

          {/* Orbitas responsivas - escala automaticamente */}
          <AnimatedSection>
            <ResponsiveOrbits />
          </AnimatedSection>
        </div>
      </section>
    </>
  );
};

export default OrientoPlatforms;
