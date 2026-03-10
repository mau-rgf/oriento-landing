import { useState, useRef, useMemo, ReactNode } from 'react';
import { motion, useScroll, useMotionValueEvent } from 'framer-motion';
import { ChevronDown, RotateCcw } from 'lucide-react';
import { useT } from '@/i18n/context';

/* ============================================================
   TIPOS
   ============================================================ */

interface ChartData {
  type: 'bar' | 'line';
  items: { label: string; value: number; color?: string }[];
}

interface Mensagem {
  id: string;
  texto: string;
  isUser: boolean;
  hora: string;
  chart?: ChartData;
}

/* ============================================================
   MINI CHARTS
   ============================================================ */

const MiniBarChart = ({ items }: { items: ChartData['items'] }) => {
  const max = Math.max(...items.map((d) => d.value));
  return (
    <div className="mt-2 space-y-1.5 bg-gray-50/80 rounded-lg p-2.5">
      {items.map((d, i) => (
        <div key={i} className="flex items-center gap-2">
          <span className="text-[9px] text-gray-500 w-[52px] truncate text-right shrink-0">{d.label}</span>
          <div className="flex-1 h-[14px] bg-gray-200/60 rounded-sm overflow-hidden">
            <div
              className="h-full rounded-sm transition-all duration-700 ease-out"
              style={{
                width: `${(d.value / max) * 100}%`,
                backgroundColor: d.color || '#8B5CF6',
                transitionDelay: `${i * 80}ms`,
              }}
            />
          </div>
          <span className="text-[9px] font-medium text-gray-600 w-[36px] shrink-0">
            {d.value >= 1000 ? `${(d.value / 1000).toFixed(0)}k` : d.value}
          </span>
        </div>
      ))}
    </div>
  );
};

const MiniLineChart = ({ items }: { items: ChartData['items'] }) => {
  const max = Math.max(...items.map((d) => d.value));
  const min = Math.min(...items.map((d) => d.value));
  const range = max - min || 1;
  const w = 200,
    h = 50,
    pad = 4;
  const pts = items.map((d, i) => ({
    x: pad + (i / (items.length - 1)) * (w - pad * 2),
    y: pad + (1 - (d.value - min) / range) * (h - pad * 2),
  }));
  const line = pts.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');
  const area = `${line} L ${pts[pts.length - 1].x} ${h} L ${pts[0].x} ${h} Z`;

  return (
    <div className="mt-2 bg-gray-50/80 rounded-lg p-2.5">
      <div className="flex justify-between mb-1">
        {items
          .filter((_, i) => i % 2 === 0 || i === items.length - 1)
          .map((d, i) => (
            <span key={i} className="text-[8px] text-gray-400">
              {d.label}
            </span>
          ))}
      </div>
      <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-[50px]">
        <defs>
          <linearGradient id="slg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.25" />
            <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0.02" />
          </linearGradient>
        </defs>
        <path d={area} fill="url(#slg)" opacity="0.8" />
        <path d={line} fill="none" stroke="#8B5CF6" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        {pts.map((p, i) => (
          <circle key={i} cx={p.x} cy={p.y} r="2" fill="#8B5CF6" />
        ))}
      </svg>
    </div>
  );
};

const RenderChart = ({ chart }: { chart: ChartData }) =>
  chart.type === 'bar' ? <MiniBarChart items={chart.items} /> : <MiniLineChart items={chart.items} />;

/* ============================================================
   WHATSAPP MARKDOWN
   ============================================================ */

const renderWhatsAppText = (text: string): ReactNode[] =>
  text.split(/(\*\*.*?\*\*)/g).map((part, i) =>
    part.startsWith('**') && part.endsWith('**') ? (
      <strong key={i} className="font-semibold">
        {part.slice(2, -2)}
      </strong>
    ) : (
      <span key={i}>{part}</span>
    ),
  );

/* ============================================================
   RAMOS + CONVERSAS POR INDUSTRIA
   ============================================================ */

/* Dados estaticos dos ramos (icones nao traduzidos) */
const RAMO_KEYS = [
  'odonto',
  'advocacia',
  'agencia',
  'ecommerce',
  'restaurante',
  'contabilidade',
  'imobiliaria',
  'academia',
  'saas',
] as const;
const RAMO_ICONS: Record<string, string> = {
  odonto: '\u{1F9B7}',
  advocacia: '\u{2696}\uFE0F',
  agencia: '\u{1F4E3}',
  ecommerce: '\u{1F6D2}',
  restaurante: '\u{1F37D}\uFE0F',
  contabilidade: '\u{1F4CA}',
  imobiliaria: '\u{1F3E0}',
  academia: '\u{1F4AA}',
  saas: '\u{1F4BB}',
};

type RamoKey = (typeof RAMO_KEYS)[number];

/* Monta array de ramos traduzidos */
function buildRamos(t: (key: string) => string) {
  return RAMO_KEYS.map((key) => ({
    key,
    label: t(`ramo_${key}`),
    icon: RAMO_ICONS[key],
  }));
}

/* Dados estaticos de cada conversa: horas e charts (nao traduzidos) */
interface MsgStatic {
  hora: string;
  chart?: ChartData;
}
const CONVERSA_STATIC: Record<RamoKey, MsgStatic[]> = {
  odonto: [
    { hora: '14:32' },
    {
      hora: '14:32',
      chart: {
        type: 'bar',
        items: [
          { label: 'Set', value: 620 },
          { label: 'Out', value: 695 },
          { label: 'Nov', value: 710 },
          { label: 'Dez', value: 680 },
          { label: 'Jan', value: 756 },
          { label: 'Fev', value: 847, color: '#8B5CF6' },
        ],
      },
    },
    { hora: '14:33' },
    { hora: '14:33' },
    { hora: '14:34' },
    {
      hora: '14:34',
      chart: {
        type: 'bar',
        items: [
          { label: 'Google Ads', value: 420, color: '#10b981' },
          { label: 'Instagram', value: 280, color: '#8B5CF6' },
          { label: 'Facebook', value: 190, color: '#3b82f6' },
          { label: 'TikTok', value: 120, color: '#94a3b8' },
        ],
      },
    },
    { hora: '14:35' },
    {
      hora: '14:35',
      chart: {
        type: 'line',
        items: [
          { label: 'Set', value: 8.1 },
          { label: 'Out', value: 7.2 },
          { label: 'Nov', value: 6.8 },
          { label: 'Dez', value: 7.5 },
          { label: 'Jan', value: 6.9 },
          { label: 'Fev', value: 6.3, color: '#8B5CF6' },
        ],
      },
    },
    { hora: '14:36' },
    {
      hora: '14:36',
      chart: {
        type: 'bar',
        items: [
          { label: 'Dr. Marcos', value: 298, color: '#10b981' },
          { label: 'Dra. Julia', value: 245, color: '#8B5CF6' },
          { label: 'Dr. Rafael', value: 187, color: '#3b82f6' },
          { label: 'Dr. Ana', value: 117, color: '#94a3b8' },
        ],
      },
    },
  ],
  advocacia: [
    { hora: '10:15' },
    {
      hora: '10:15',
      chart: {
        type: 'bar',
        items: [
          { label: 'Set', value: 185 },
          { label: 'Out', value: 198 },
          { label: 'Nov', value: 205 },
          { label: 'Dez', value: 195 },
          { label: 'Jan', value: 217 },
          { label: 'Fev', value: 234, color: '#8B5CF6' },
        ],
      },
    },
    { hora: '10:16' },
    { hora: '10:16' },
    { hora: '10:17' },
    {
      hora: '10:17',
      chart: {
        type: 'bar',
        items: [
          { label: 'Indicacao', value: 410, color: '#10b981' },
          { label: 'Google Ads', value: 310, color: '#8B5CF6' },
          { label: 'LinkedIn', value: 180, color: '#3b82f6' },
          { label: 'Site', value: 100, color: '#94a3b8' },
        ],
      },
    },
    { hora: '10:18' },
    {
      hora: '10:18',
      chart: {
        type: 'line',
        items: [
          { label: 'Set', value: 82 },
          { label: 'Out', value: 75 },
          { label: 'Nov', value: 71 },
          { label: 'Dez', value: 84 },
          { label: 'Jan', value: 73 },
          { label: 'Fev', value: 67, color: '#8B5CF6' },
        ],
      },
    },
    { hora: '10:19' },
    {
      hora: '10:19',
      chart: {
        type: 'bar',
        items: [
          { label: 'Dr. Ferreira', value: 142, color: '#10b981' },
          { label: 'Dra. Santos', value: 128, color: '#8B5CF6' },
          { label: 'Dr. Lima', value: 87, color: '#ef4444' },
          { label: 'Meta', value: 120, color: '#94a3b8' },
        ],
      },
    },
  ],
  agencia: [
    { hora: '09:20' },
    {
      hora: '09:20',
      chart: {
        type: 'bar',
        items: [
          { label: 'Set', value: 128 },
          { label: 'Out', value: 139 },
          { label: 'Nov', value: 148 },
          { label: 'Dez', value: 135 },
          { label: 'Jan', value: 163 },
          { label: 'Fev', value: 187, color: '#8B5CF6' },
        ],
      },
    },
    { hora: '09:21' },
    { hora: '09:21' },
    { hora: '09:22' },
    {
      hora: '09:22',
      chart: {
        type: 'bar',
        items: [
          { label: 'Alpha', value: 420, color: '#10b981' },
          { label: 'Beta', value: 280, color: '#8B5CF6' },
          { label: 'Gamma', value: 210, color: '#3b82f6' },
          { label: 'Omega', value: 85, color: '#ef4444' },
        ],
      },
    },
    { hora: '09:23' },
    {
      hora: '09:23',
      chart: {
        type: 'bar',
        items: [
          { label: 'Acima', value: 8, color: '#10b981' },
          { label: 'Na meta', value: 3, color: '#8B5CF6' },
          { label: 'Abaixo', value: 1, color: '#ef4444' },
        ],
      },
    },
    { hora: '09:24' },
    {
      hora: '09:24',
      chart: {
        type: 'line',
        items: [
          { label: 'Set', value: 14 },
          { label: 'Out', value: 13 },
          { label: 'Nov', value: 12 },
          { label: 'Dez', value: 13 },
          { label: 'Jan', value: 12 },
          { label: 'Fev', value: 12, color: '#8B5CF6' },
        ],
      },
    },
  ],
  ecommerce: [
    { hora: '11:05' },
    {
      hora: '11:05',
      chart: {
        type: 'bar',
        items: [
          { label: 'Set', value: 285 },
          { label: 'Out', value: 310 },
          { label: 'Nov', value: 368 },
          { label: 'Dez', value: 425 },
          { label: 'Jan', value: 338 },
          { label: 'Fev', value: 412, color: '#8B5CF6' },
        ],
      },
    },
    { hora: '11:06' },
    { hora: '11:06' },
    { hora: '11:07' },
    {
      hora: '11:07',
      chart: {
        type: 'bar',
        items: [
          { label: 'Google', value: 28, color: '#10b981' },
          { label: 'Instagram', value: 51, color: '#8B5CF6' },
          { label: 'Influencer', value: 67, color: '#f59e0b' },
          { label: 'TikTok', value: 38, color: '#3b82f6' },
        ],
      },
    },
    { hora: '11:08' },
    {
      hora: '11:08',
      chart: {
        type: 'line',
        items: [
          { label: 'Set', value: 4.2 },
          { label: 'Out', value: 3.9 },
          { label: 'Nov', value: 4.5 },
          { label: 'Dez', value: 5.1 },
          { label: 'Jan', value: 4.0 },
          { label: 'Fev', value: 3.8, color: '#8B5CF6' },
        ],
      },
    },
    { hora: '11:09' },
    {
      hora: '11:09',
      chart: {
        type: 'line',
        items: [
          { label: 'Jan', value: 338 },
          { label: 'Fev', value: 412 },
          { label: 'Mar', value: 395 },
          { label: 'Abr', value: 430 },
          { label: 'Mai', value: 520, color: '#8B5CF6' },
        ],
      },
    },
  ],
  restaurante: [
    { hora: '16:40' },
    {
      hora: '16:40',
      chart: {
        type: 'bar',
        items: [
          { label: 'Set', value: 142 },
          { label: 'Out', value: 151 },
          { label: 'Nov', value: 158 },
          { label: 'Dez', value: 175 },
          { label: 'Jan', value: 164 },
          { label: 'Fev', value: 179, color: '#8B5CF6' },
        ],
      },
    },
    { hora: '16:41' },
    { hora: '16:41' },
    { hora: '16:42' },
    {
      hora: '16:42',
      chart: {
        type: 'line',
        items: [
          { label: 'Set', value: 31.2 },
          { label: 'Out', value: 30.8 },
          { label: 'Nov', value: 31.5 },
          { label: 'Dez', value: 33.1 },
          { label: 'Jan', value: 32.0 },
          { label: 'Fev', value: 32.4, color: '#8B5CF6' },
        ],
      },
    },
    { hora: '16:43' },
    {
      hora: '16:43',
      chart: {
        type: 'bar',
        items: [
          { label: 'iFood', value: 32, color: '#ef4444' },
          { label: 'App proprio', value: 16, color: '#10b981' },
        ],
      },
    },
    { hora: '16:44' },
    {
      hora: '16:44',
      chart: {
        type: 'bar',
        items: [
          { label: 'Seg', value: 18, color: '#94a3b8' },
          { label: 'Ter', value: 16, color: '#94a3b8' },
          { label: 'Qua', value: 17, color: '#94a3b8' },
          { label: 'Qui', value: 24, color: '#3b82f6' },
          { label: 'Sex', value: 38, color: '#8B5CF6' },
          { label: 'Sab', value: 42, color: '#10b981' },
        ],
      },
    },
  ],
  contabilidade: [
    { hora: '08:30' },
    {
      hora: '08:30',
      chart: {
        type: 'bar',
        items: [
          { label: 'Set', value: 78 },
          { label: 'Out', value: 81 },
          { label: 'Nov', value: 83 },
          { label: 'Dez', value: 85 },
          { label: 'Jan', value: 85 },
          { label: 'Fev', value: 89, color: '#8B5CF6' },
        ],
      },
    },
    { hora: '08:31' },
    { hora: '08:31' },
    { hora: '08:32' },
    {
      hora: '08:32',
      chart: {
        type: 'bar',
        items: [
          { label: 'DARF vencido', value: 3, color: '#ef4444' },
          { label: 'Limite MEI', value: 1, color: '#f59e0b' },
          { label: 'Diverg. SPED', value: 2, color: '#8B5CF6' },
          { label: 'Regular', value: 38, color: '#10b981' },
        ],
      },
    },
    { hora: '08:33' },
    {
      hora: '08:33',
      chart: {
        type: 'line',
        items: [
          { label: 'Set', value: 96 },
          { label: 'Out', value: 96 },
          { label: 'Nov', value: 95 },
          { label: 'Dez', value: 95 },
          { label: 'Jan', value: 94 },
          { label: 'Fev', value: 94, color: '#8B5CF6' },
        ],
      },
    },
    { hora: '08:34' },
    {
      hora: '08:34',
      chart: {
        type: 'bar',
        items: [
          { label: 'Indicacao', value: 2, color: '#10b981' },
          { label: '+ Google Ads', value: 4, color: '#8B5CF6' },
          { label: '+ LinkedIn', value: 5, color: '#3b82f6' },
        ],
      },
    },
  ],
  imobiliaria: [
    { hora: '13:10' },
    {
      hora: '13:10',
      chart: {
        type: 'bar',
        items: [
          { label: 'Set', value: 1800 },
          { label: 'Out', value: 2100 },
          { label: 'Nov', value: 1950 },
          { label: 'Dez', value: 1600 },
          { label: 'Jan', value: 2400 },
          { label: 'Fev', value: 2840, color: '#8B5CF6' },
        ],
      },
    },
    { hora: '13:11' },
    {
      hora: '13:11',
      chart: {
        type: 'bar',
        items: [
          { label: 'Ricardo', value: 1400, color: '#10b981' },
          { label: 'Fernanda', value: 890, color: '#8B5CF6' },
          { label: 'Carlos', value: 550, color: '#3b82f6' },
          { label: 'Julia', value: 0, color: '#94a3b8' },
        ],
      },
    },
    { hora: '13:12' },
    { hora: '13:12' },
    { hora: '13:13' },
    {
      hora: '13:13',
      chart: {
        type: 'bar',
        items: [
          { label: 'Ate 500k', value: 32, color: '#10b981' },
          { label: '500k-1M', value: 51, color: '#8B5CF6' },
          { label: 'Acima 1M', value: 78, color: '#f59e0b' },
        ],
      },
    },
    { hora: '13:14' },
    {
      hora: '13:14',
      chart: {
        type: 'bar',
        items: [
          { label: 'Vila Nova', value: 68, color: '#10b981' },
          { label: 'Res. Parque', value: 45, color: '#f59e0b' },
          { label: 'Com. Centro', value: 85, color: '#8B5CF6' },
        ],
      },
    },
  ],
  academia: [
    { hora: '07:15' },
    {
      hora: '07:15',
      chart: {
        type: 'line',
        items: [
          { label: 'Set', value: 780 },
          { label: 'Out', value: 795 },
          { label: 'Nov', value: 810 },
          { label: 'Dez', value: 788 },
          { label: 'Jan', value: 803 },
          { label: 'Fev', value: 842, color: '#8B5CF6' },
        ],
      },
    },
    { hora: '07:16' },
    { hora: '07:16' },
    { hora: '07:17' },
    {
      hora: '07:17',
      chart: {
        type: 'bar',
        items: [
          { label: '6h-8h', value: 92, color: '#f59e0b' },
          { label: '8h-10h', value: 58, color: '#3b82f6' },
          { label: '10h-16h', value: 34, color: '#94a3b8' },
          { label: '16h-18h', value: 71, color: '#3b82f6' },
          { label: '18h-20h', value: 97, color: '#ef4444' },
          { label: '20h-22h', value: 45, color: '#94a3b8' },
        ],
      },
    },
    { hora: '07:18' },
    {
      hora: '07:18',
      chart: {
        type: 'bar',
        items: [
          { label: 'Professores', value: 24, color: '#8B5CF6' },
          { label: 'Recepcao', value: 6.2, color: '#3b82f6' },
          { label: 'Limpeza', value: 4.8, color: '#94a3b8' },
          { label: 'Admin', value: 3.2, color: '#94a3b8' },
        ],
      },
    },
    { hora: '07:19' },
    {
      hora: '07:19',
      chart: {
        type: 'bar',
        items: [
          { label: 'Custo', value: 2400, color: '#ef4444' },
          { label: 'Receita', value: 5800, color: '#10b981' },
          { label: 'Lucro', value: 3400, color: '#8B5CF6' },
        ],
      },
    },
  ],
  saas: [
    { hora: '10:00' },
    {
      hora: '10:00',
      chart: {
        type: 'line',
        items: [
          { label: 'Set', value: 198 },
          { label: 'Out', value: 218 },
          { label: 'Nov', value: 234 },
          { label: 'Dez', value: 245 },
          { label: 'Jan', value: 259 },
          { label: 'Fev', value: 287, color: '#8B5CF6' },
        ],
      },
    },
    { hora: '10:01' },
    { hora: '10:01' },
    { hora: '10:02' },
    {
      hora: '10:02',
      chart: {
        type: 'bar',
        items: [
          { label: 'SEO', value: 380, color: '#10b981' },
          { label: 'Google', value: 1450, color: '#8B5CF6' },
          { label: 'LinkedIn', value: 2100, color: '#3b82f6' },
          { label: 'Indicacao', value: 620, color: '#f59e0b' },
        ],
      },
    },
    { hora: '10:03' },
    {
      hora: '10:03',
      chart: {
        type: 'bar',
        items: [
          { label: 'Com onboard.', value: 42, color: '#10b981' },
          { label: 'Sem onboard.', value: 11, color: '#ef4444' },
        ],
      },
    },
    { hora: '10:04' },
    {
      hora: '10:04',
      chart: {
        type: 'line',
        items: [
          { label: 'Fev', value: 3450 },
          { label: 'Abr', value: 4100 },
          { label: 'Jun', value: 4800 },
          { label: 'Ago', value: 5900 },
          { label: 'Out', value: 7200 },
          { label: 'Dez', value: 10400, color: '#8B5CF6' },
        ],
      },
    },
  ],
};

/* Monta conversas traduzidas: pares u0/a0, u1/a1, ..., u4/a4 */
function buildConversas(t: (key: string) => string): Record<RamoKey, Mensagem[]> {
  const result = {} as Record<RamoKey, Mensagem[]>;
  for (const ramo of RAMO_KEYS) {
    const statics = CONVERSA_STATIC[ramo];
    const msgs: Mensagem[] = [];
    for (let i = 0; i < 5; i++) {
      const uIdx = i * 2;
      const aIdx = i * 2 + 1;
      msgs.push({
        id: `u${i + 1}`,
        texto: t(`${ramo}_u${i}`),
        isUser: true,
        hora: statics[uIdx].hora,
      });
      msgs.push({
        id: `a${i + 1}`,
        texto: t(`${ramo}_a${i}`),
        isUser: false,
        hora: statics[aIdx].hora,
        chart: statics[aIdx].chart,
      });
    }
    result[ramo] = msgs;
  }
  return result;
}

const THRESHOLDS = [0.06, 0.14, 0.24, 0.34, 0.44, 0.54, 0.64, 0.74, 0.84, 0.92];

/* ============================================================
   BOLHA
   ============================================================ */

const Bolha = ({ msg }: { msg: Mensagem }) => (
  <div className={`flex ${msg.isUser ? 'justify-end' : 'justify-start'}`}>
    <div
      className={`${msg.isUser ? 'bg-[#dcf8c6] rounded-xl rounded-tr-sm' : 'bg-white rounded-xl rounded-tl-sm'} px-3 py-2 max-w-[92%] shadow-sm`}
    >
      <p className="text-[13px] text-black leading-[1.5] whitespace-pre-line">{renderWhatsAppText(msg.texto)}</p>
      {msg.chart && <RenderChart chart={msg.chart} />}
      <span className="block text-[10px] text-gray-500 text-right mt-1">{msg.hora}</span>
    </div>
  </div>
);

/* ============================================================
   COMPONENTE PRINCIPAL
   ============================================================ */

const OrientoWhatsAppScroll = () => {
  const { t } = useT('whatsapp');
  const RAMOS = useMemo(() => buildRamos(t), [t]);
  const CONVERSAS = useMemo(() => buildConversas(t), [t]);

  const containerRef = useRef<HTMLDivElement>(null);
  const chatRef = useRef<HTMLDivElement>(null);

  const [selectedRamo, setSelectedRamo] = useState<RamoKey | null>(null);
  const selectedRamoRef = useRef<RamoKey | null>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  const [visibleCount, setVisibleCount] = useState(0);
  const prevRef = useRef(0);

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    if (!selectedRamoRef.current) return;
    let count = 0;
    for (const t of THRESHOLDS) {
      if (latest >= t) count++;
    }
    if (count !== prevRef.current) {
      prevRef.current = count;
      setVisibleCount(count);
      requestAnimationFrame(() => {
        if (chatRef.current) chatRef.current.scrollTop = chatRef.current.scrollHeight;
      });
    }
  });

  const handleSelectRamo = (ramo: RamoKey) => {
    setSelectedRamo(ramo);
    selectedRamoRef.current = ramo;
    setVisibleCount(0);
    prevRef.current = 0;
  };

  const handleReset = () => {
    setSelectedRamo(null);
    selectedRamoRef.current = null;
    setVisibleCount(0);
    prevRef.current = 0;
    if (chatRef.current) chatRef.current.scrollTop = 0;
  };

  const mensagens = selectedRamo ? CONVERSAS[selectedRamo] : [];
  const isComplete = selectedRamo !== null && visibleCount >= mensagens.length;

  return (
    <section ref={containerRef} id="ai" className="relative bg-[#0a0a0a]" style={{ height: '500vh' }}>
      <div className="sticky top-0 h-screen flex flex-col items-center justify-center z-10">
        {/* Titulo */}
        <div className="text-center mb-4 lg:mb-6 px-4">
          <h2 className="font-aldrich text-[24px] sm:text-[28px] md:text-[36px] leading-[1.15] tracking-[-0.5px]">
            <span className="text-white">{t('header_primary')}</span>
            <br />
            <span className="text-[#7d8a9a]">{t('header_secondary')}</span>
          </h2>
        </div>

        {/* iPhone Pro Max */}
        <div className="relative w-[90vw] max-w-[430px] select-none">
          <div
            className="absolute inset-0 rounded-[3.2rem]"
            style={{ boxShadow: '0 0 80px rgba(139,92,246,0.3), 0 0 160px rgba(139,92,246,0.12)' }}
          />

          <div className="relative rounded-[3.2rem] p-[7px] bg-[#1a1a2e] shadow-2xl">
            <div className="rounded-[2.6rem] overflow-hidden bg-[#e5ddd5]">
              {/* Status bar */}
              <div className="bg-[#075e54] pt-3">
                <div className="flex items-center justify-between px-8 pb-1.5">
                  <span className="text-white text-[13px] font-medium">9:41</span>
                  <div className="w-[130px] h-[36px] bg-black rounded-full" />
                  <div className="flex items-center gap-1">
                    <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M1 9l2 2c4.97-4.97 13.03-4.97 18 0l2-2C16.93 2.93 7.08 2.93 1 9zm8 8l3 3 3-3c-1.65-1.66-4.34-1.66-6 0zm-4-4l2 2c2.76-2.76 7.24-2.76 10 0l2-2C15.14 9.14 8.87 9.14 5 13z" />
                    </svg>
                    <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M15.67 4H14V2h-4v2H8.33C7.6 4 7 4.6 7 5.33v15.33C7 21.4 7.6 22 8.33 22h7.33c.74 0 1.34-.6 1.34-1.33V5.33C17 4.6 16.4 4 15.67 4z" />
                    </svg>
                  </div>
                </div>
              </div>

              {/* Header WhatsApp */}
              <div className="bg-[#075e54] px-4 py-3 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#8B5CF6] flex items-center justify-center shrink-0">
                  <span className="text-white text-[13px] font-bold font-aldrich">O</span>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-white text-[16px] font-medium leading-tight">{t('whatsapp_header_name')}</div>
                  <div className="flex items-center gap-1.5">
                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                    <span className="text-[12px] text-emerald-200">{t('whatsapp_status')}</span>
                  </div>
                </div>
              </div>

              {/* Chat */}
              <div
                ref={chatRef}
                className="px-3 py-4 space-y-3 overflow-hidden"
                style={{ height: 'clamp(400px, 52vh, 560px)' }}
              >
                {/* Pergunta do ramo - sempre visivel */}
                <div className="flex justify-start">
                  <div className="bg-white rounded-xl rounded-tl-sm px-3 py-2 max-w-[92%] shadow-sm">
                    <p className="text-[13px] text-black leading-[1.5]">
                      {renderWhatsAppText(t('choose_business_prompt'))}
                    </p>
                    <span className="block text-[10px] text-gray-500 text-right mt-1">14:30</span>
                  </div>
                </div>

                {/* Chips de selecao OU resposta do usuario */}
                {!selectedRamo ? (
                  <div className="grid grid-cols-3 gap-1.5 py-1 px-1">
                    {RAMOS.map((ramo) => (
                      <button
                        key={ramo.key}
                        onClick={() => handleSelectRamo(ramo.key)}
                        className="flex flex-col items-center gap-0.5 py-2.5 px-1 rounded-xl bg-white border border-gray-200 hover:border-[#075e54] hover:bg-[#075e54]/5 transition-all duration-200 cursor-pointer shadow-sm active:scale-95"
                      >
                        <span className="text-[18px] leading-none">{ramo.icon}</span>
                        <span className="text-[10px] text-gray-700 font-medium leading-tight">{ramo.label}</span>
                      </button>
                    ))}
                  </div>
                ) : (
                  <motion.div
                    initial={{ opacity: 0, x: 12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
                    className="flex justify-end"
                  >
                    <div className="bg-[#dcf8c6] rounded-xl rounded-tr-sm px-3 py-2 shadow-sm">
                      <p className="text-[13px] text-black font-medium">
                        {RAMOS.find((r) => r.key === selectedRamo)?.label}
                      </p>
                      <span className="block text-[10px] text-gray-500 text-right mt-1">14:31</span>
                    </div>
                  </motion.div>
                )}

                {/* Mensagens scroll-driven */}
                {selectedRamo &&
                  mensagens.slice(0, visibleCount).map((msg) => (
                    <motion.div
                      key={`${selectedRamo}-${msg.id}`}
                      initial={{ opacity: 0, x: msg.isUser ? 12 : -12 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
                    >
                      <Bolha msg={msg} />
                    </motion.div>
                  ))}

                {/* Hint de scroll - so aparece apos selecionar ramo e antes de completar */}
                {selectedRamo && visibleCount === 0 && (
                  <div className="flex justify-center pt-4">
                    <motion.div
                      animate={{ y: [0, 6, 0] }}
                      transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                      className="flex flex-col items-center gap-1"
                    >
                      <ChevronDown className="w-5 h-5 text-gray-400" />
                      <span className="text-[11px] text-gray-400 font-poppins">{t('scroll_hint')}</span>
                    </motion.div>
                  </div>
                )}
              </div>

              {/* Input bar */}
              <div className="bg-[#f0f0f0] px-3 py-2.5 flex items-center gap-2">
                <div className="flex-1 bg-white rounded-full px-4 py-2.5">
                  <span className="text-[14px] text-gray-400">{t('input_placeholder')}</span>
                </div>
                <div className="w-11 h-11 rounded-full bg-[#075e54] flex items-center justify-center shrink-0">
                  <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z" />
                  </svg>
                </div>
              </div>

              {/* Home indicator */}
              <div className="bg-[#f0f0f0] pb-4 pt-1.5 flex justify-center">
                <div className="w-[140px] h-[5px] rounded-full bg-gray-800/20" />
              </div>
            </div>
          </div>
        </div>

        {/* Hint / CTA */}
        <div className="mt-4 lg:mt-6 flex flex-col items-center gap-3 h-[48px]">
          {selectedRamo && !isComplete && visibleCount > 0 && (
            <motion.div
              animate={{ y: [0, 4, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
              className="flex items-center gap-1.5 text-[12px] text-[#7d8a9a]"
            >
              <ChevronDown className="w-4 h-4" />
              {t('continue_scrolling')}
            </motion.div>
          )}

          {isComplete && (
            <button
              onClick={handleReset}
              className="inline-flex items-center gap-2 text-[13px] text-[#7d8a9a] hover:text-white transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              {t('try_another')}
            </button>
          )}
        </div>
      </div>
    </section>
  );
};

export default OrientoWhatsAppScroll;
