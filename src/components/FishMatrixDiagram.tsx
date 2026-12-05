import React, { useEffect, useState } from 'react';
import { ArrowRight, Compass, Flame, ShieldAlert, Sparkles } from 'lucide-react';
import { useI18n } from '../i18n/LanguageContext';
import {
  FISH_MATRIX_COPY,
  type FishMatrixItemId,
} from '../i18n/fishMatrixStrings';

interface FishMatrixDiagramProps {
  currentSlug: string;
  initialFocus?: FishMatrixItemId;
  onSelectConcept: (slug: string) => void;
}

const ITEM_ACCENT: Record<
  FishMatrixItemId,
  { badge: string; border: string; text: string; bg: string }
> = {
  'a-tope': {
    badge: 'bg-cyan-400/18 text-cyan-200 border-cyan-400/35',
    border: 'border-cyan-400/30',
    text: 'text-cyan-200',
    bg: 'from-cyan-500/[0.10] via-emerald-500/[0.04] to-transparent',
  },
  sesgos: {
    badge: 'bg-amber-400/18 text-amber-200 border-amber-400/35',
    border: 'border-amber-400/30',
    text: 'text-amber-200',
    bg: 'from-amber-500/[0.10] via-rose-500/[0.04] to-transparent',
  },
  verificar: {
    badge: 'bg-orange-400/18 text-orange-200 border-orange-400/35',
    border: 'border-orange-400/30',
    text: 'text-orange-200',
    bg: 'from-orange-500/[0.09] via-amber-500/[0.03] to-transparent',
  },
  'ni-puto-caso': {
    badge: 'bg-rose-500/20 text-rose-200 border-rose-400/40',
    border: 'border-rose-400/35',
    text: 'text-rose-200',
    bg: 'from-rose-500/[0.12] via-rose-600/[0.04] to-transparent',
  },
  'umbral-fanatico': {
    badge: 'bg-fuchsia-500/20 text-fuchsia-200 border-fuchsia-400/40',
    border: 'border-fuchsia-400/35',
    text: 'text-fuchsia-200',
    bg: 'from-fuchsia-500/[0.11] via-rose-500/[0.04] to-transparent',
  },
  'umbral-cunado': {
    badge: 'bg-amber-500/20 text-amber-200 border-amber-400/40',
    border: 'border-amber-400/35',
    text: 'text-amber-200',
    bg: 'from-amber-500/[0.11] via-orange-500/[0.04] to-transparent',
  },
  snowden: {
    badge: 'bg-sky-400/20 text-sky-200 border-sky-400/40',
    border: 'border-sky-400/35',
    text: 'text-sky-200',
    bg: 'from-sky-500/[0.12] via-cyan-500/[0.04] to-transparent',
  },
  taleb: {
    badge: 'bg-violet-400/20 text-violet-200 border-violet-400/40',
    border: 'border-violet-400/35',
    text: 'text-violet-200',
    bg: 'from-violet-500/[0.12] via-fuchsia-500/[0.04] to-transparent',
  },
  netapadeh: {
    badge: 'bg-rose-500/20 text-rose-200 border-sky-400/45',
    border: 'border-sky-400/35',
    text: 'text-rose-200',
    bg: 'from-sky-500/[0.12] via-rose-500/[0.06] to-transparent',
  },
};

export const FishMatrixDiagram: React.FC<FishMatrixDiagramProps> = ({
  currentSlug,
  initialFocus = 'netapadeh',
  onSelectConcept,
}) => {
  const { lang, conceptMap } = useI18n();
  const copy = FISH_MATRIX_COPY[lang] || FISH_MATRIX_COPY.es;
  const [selected, setSelected] = useState<FishMatrixItemId>(initialFocus);

  useEffect(() => {
    setSelected(initialFocus);
  }, [initialFocus, currentSlug]);

  const activeItem = copy.items[selected];
  const accent = ITEM_ACCENT[selected];
  const targetConcept =
    activeItem.conceptSlug && activeItem.conceptSlug !== currentSlug
      ? conceptMap[activeItem.conceptSlug]
      : null;

  const isSelected = (id: FishMatrixItemId) => selected === id;

  return (
    <div className="rounded-2xl border border-white/12 bg-gradient-to-b from-[#0d1529]/95 via-[#091022]/95 to-[#070c18]/98 p-3.5 sm:p-4 shadow-[0_14px_40px_rgba(0,0,0,0.45)] space-y-3">
      {/* Header */}
      <div className="flex items-start justify-between gap-2">
        <div>
          <p className="text-[10px] font-mono-meta uppercase tracking-[0.16em] text-violet-300/90 flex items-center gap-1.5">
            <Sparkles className="h-3 w-3 text-amber-300" />
            <span>{copy.eyebrow}</span>
          </p>
          <h3 className="mt-0.5 font-editorial text-[20px] sm:text-[22px] leading-tight text-white">
            {copy.title}
          </h3>
        </div>
        <span className="shrink-0 rounded-full border border-white/12 bg-white/[0.04] px-2.5 py-1 text-[10px] font-mono-meta text-slate-300">
          {copy.tapHint}
        </span>
      </div>

      {/* Interactive SVG Canvas */}
      <div className="relative overflow-hidden rounded-xl border border-white/10 bg-[#060b16]">
        <svg
          viewBox="0 0 620 434"
          className="block w-full h-auto select-none"
          role="img"
          aria-label={copy.title}
        >
          <defs>
            <radialGradient id="fm-bg-glow" cx="56%" cy="46%" r="62%">
              <stop offset="0%" stopColor="#1e293b" stopOpacity="0.42" />
              <stop offset="65%" stopColor="#0b1224" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#060b16" stopOpacity="0" />
            </radialGradient>

            <linearGradient id="fm-q-tope" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.20" />
              <stop offset="100%" stopColor="#10b981" stopOpacity="0.06" />
            </linearGradient>

            <linearGradient id="fm-q-sesgos" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.14" />
              <stop offset="100%" stopColor="#f43f5e" stopOpacity="0.14" />
            </linearGradient>

            <linearGradient id="fm-q-verif" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.13" />
              <stop offset="100%" stopColor="#ea580c" stopOpacity="0.05" />
            </linearGradient>

            <linearGradient id="fm-q-npc" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#f43f5e" stopOpacity="0.18" />
              <stop offset="100%" stopColor="#9f1239" stopOpacity="0.10" />
            </linearGradient>

            <linearGradient id="fm-zone-snowden" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#0284c7" stopOpacity="0.88" />
              <stop offset="100%" stopColor="#2563eb" stopOpacity="0.86" />
            </linearGradient>

            <linearGradient id="fm-zone-taleb" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#4f46e5" stopOpacity="0.90" />
              <stop offset="100%" stopColor="#7c3aed" stopOpacity="0.88" />
            </linearGradient>

            <linearGradient id="fm-zone-netapadeh" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.24" />
              <stop offset="55%" stopColor="#3b82f6" stopOpacity="0.20" />
              <stop offset="100%" stopColor="#f43f5e" stopOpacity="0.20" />
            </linearGradient>

            <pattern
              id="fm-neta-hatch"
              width="10"
              height="10"
              patternUnits="userSpaceOnUse"
              patternTransform="rotate(35)"
            >
              <line
                x1="0"
                y1="0"
                x2="0"
                y2="10"
                stroke="#7dd3fc"
                strokeOpacity="0.16"
                strokeWidth="1.2"
              />
            </pattern>

            <linearGradient
              id="fm-axis-y"
              gradientUnits="userSpaceOnUse"
              x1="78"
              y1="348"
              x2="78"
              y2="48"
            >
              <stop offset="0%" stopColor="#64748b" />
              <stop offset="55%" stopColor="#94a3b8" />
              <stop offset="100%" stopColor="#38bdf8" />
            </linearGradient>

            <linearGradient
              id="fm-axis-x"
              gradientUnits="userSpaceOnUse"
              x1="112"
              y1="376"
              x2="584"
              y2="376"
            >
              <stop offset="0%" stopColor="#38bdf8" />
              <stop offset="55%" stopColor="#a855f7" />
              <stop offset="100%" stopColor="#f43f5e" />
            </linearGradient>

            <filter id="fm-soft-glow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="4" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Subtle cosmic backdrop */}
          <rect x="0" y="0" width="620" height="434" fill="#060b16" />
          <rect x="0" y="0" width="620" height="434" fill="url(#fm-bg-glow)" />

          {/* Faint celestial grid dots inside matrix */}
          <g fill="#94a3b8" fillOpacity="0.18">
            {[150, 210, 270, 330, 390, 450, 510, 560].map((cx) =>
              [80, 140, 240, 310].map((cy) => (
                <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="1" />
              ))
            )}
          </g>

          {/* ==================== 4 QUADRANTS ==================== */}

          {/* Q1: Top-Left — A TOPE CON ÉL */}
          <g
            onClick={() => setSelected('a-tope')}
            className="cursor-pointer transition-opacity"
          >
            <rect
              x="104"
              y="40"
              width="240"
              height="154"
              rx="14"
              fill="url(#fm-q-tope)"
              stroke={isSelected('a-tope') ? '#22d3ee' : 'rgba(34,211,238,0.28)'}
              strokeWidth={isSelected('a-tope') ? 2.2 : 1.1}
            />
            <text
              x="120"
              y="66"
              fill="#67e8f9"
              fontSize="12.5"
              fontWeight="700"
              letterSpacing="0.08em"
              fontFamily="var(--font-mono)"
            >
              {copy.qTopLeft}
            </text>
          </g>

          {/* Q2: Top-Right — OJITO · SESGOS */}
          <g
            onClick={() => setSelected('sesgos')}
            className="cursor-pointer transition-opacity"
          >
            <rect
              x="352"
              y="40"
              width="240"
              height="154"
              rx="14"
              fill="url(#fm-q-sesgos)"
              stroke={isSelected('sesgos') ? '#fb7185' : 'rgba(251,113,133,0.28)'}
              strokeWidth={isSelected('sesgos') ? 2.2 : 1.1}
            />
            <text
              x="576"
              y="66"
              textAnchor="end"
              fill="#fda4af"
              fontSize="12.5"
              fontWeight="700"
              letterSpacing="0.07em"
              fontFamily="var(--font-mono)"
            >
              {copy.qTopRight}
            </text>
          </g>

          {/* Q3: Bottom-Left — OJITO · VERIFICAR INFO */}
          <g
            onClick={() => setSelected('verificar')}
            className="cursor-pointer transition-opacity"
          >
            <rect
              x="104"
              y="202"
              width="240"
              height="154"
              rx="14"
              fill="url(#fm-q-verif)"
              stroke={
                isSelected('verificar') ? '#fbbf24' : 'rgba(251,191,36,0.26)'
              }
              strokeWidth={isSelected('verificar') ? 2.2 : 1.1}
            />
            <text
              x="118"
              y="226"
              fill="#fcd34d"
              fontSize="11.5"
              fontWeight="700"
              letterSpacing="0.06em"
              fontFamily="var(--font-mono)"
            >
              {copy.qBottomLeftLine1}
            </text>
            <text
              x="118"
              y="241"
              fill="#fdba74"
              fontSize="10.5"
              fontWeight="600"
              letterSpacing="0.05em"
              fontFamily="var(--font-mono)"
            >
              {copy.qBottomLeftLine2}
            </text>
          </g>

          {/* Q4: Bottom-Right — NI PUTO CASO */}
          <g
            onClick={() => setSelected('ni-puto-caso')}
            className="cursor-pointer transition-opacity"
          >
            <rect
              x="352"
              y="202"
              width="240"
              height="154"
              rx="14"
              fill="url(#fm-q-npc)"
              stroke={
                isSelected('ni-puto-caso') ? '#f43f5e' : 'rgba(244,63,94,0.32)'
              }
              strokeWidth={isSelected('ni-puto-caso') ? 2.2 : 1.1}
            />
            <text
              x="578"
              y="226"
              textAnchor="end"
              fill="#fda4af"
              fontSize="12"
              fontWeight="700"
              letterSpacing="0.06em"
              fontFamily="var(--font-mono)"
            >
              {copy.qBottomRightLine1}
            </text>
            <text
              x="578"
              y="241"
              textAnchor="end"
              fill="#fecdd3"
              fontSize="11"
              fontWeight="600"
              letterSpacing="0.05em"
              fontFamily="var(--font-mono)"
            >
              {copy.qBottomRightLine2}
            </text>
          </g>

          {/* ==================== THRESHOLD LINES ==================== */}

          {/* UMBRAL FANÁTICO (Vertical line through right quadrants) */}
          <g
            onClick={() => setSelected('umbral-fanatico')}
            className="cursor-pointer"
          >
            {/* Invisible wider hit target */}
            <line
              x1="460"
              y1="26"
              x2="460"
              y2="362"
              stroke="transparent"
              strokeWidth="16"
            />
            <line
              x1="460"
              y1="30"
              x2="460"
              y2="360"
              stroke={isSelected('umbral-fanatico') ? '#f0abfc' : '#e879f9'}
              strokeWidth={isSelected('umbral-fanatico') ? 2.3 : 1.5}
              strokeDasharray="5 4"
              strokeOpacity={isSelected('umbral-fanatico') ? 0.98 : 0.72}
            />
            <polygon
              points="460,24 455.5,33 464.5,33"
              fill={isSelected('umbral-fanatico') ? '#f0abfc' : '#e879f9'}
            />
            <rect
              x="388"
              y="5"
              width="144"
              height="18"
              rx="9"
              fill={
                isSelected('umbral-fanatico')
                  ? 'rgba(192,38,211,0.34)'
                  : 'rgba(15,23,42,0.92)'
              }
              stroke={
                isSelected('umbral-fanatico')
                  ? '#f0abfc'
                  : 'rgba(232,121,249,0.55)'
              }
              strokeWidth="1.1"
            />
            <text
              x="460"
              y="17.5"
              textAnchor="middle"
              fill="#f5d0fe"
              fontSize="9.2"
              fontWeight="700"
              letterSpacing="0.08em"
              fontFamily="var(--font-mono)"
            >
              {copy.thresholdFanatic}
            </text>
          </g>

          {/* UMBRAL CUÑADO (Horizontal line through lower quadrants) */}
          <g
            onClick={() => setSelected('umbral-cunado')}
            className="cursor-pointer"
          >
            <line
              x1="96"
              y1="296"
              x2="600"
              y2="296"
              stroke="transparent"
              strokeWidth="16"
            />
            <line
              x1="99"
              y1="296"
              x2="596"
              y2="296"
              stroke={isSelected('umbral-cunado') ? '#fde68a' : '#f59e0b'}
              strokeWidth={isSelected('umbral-cunado') ? 2.3 : 1.5}
              strokeDasharray="5 4"
              strokeOpacity={isSelected('umbral-cunado') ? 0.98 : 0.75}
            />
            <polygon
              points="93,296 102,291.5 102,300.5"
              fill={isSelected('umbral-cunado') ? '#fde68a' : '#f59e0b'}
            />
            <polygon
              points="602,296 593,291.5 593,300.5"
              fill={isSelected('umbral-cunado') ? '#fde68a' : '#f59e0b'}
            />
            <rect
              x="496"
              y="273"
              width="92"
              height="18"
              rx="9"
              fill={
                isSelected('umbral-cunado')
                  ? 'rgba(217,119,6,0.38)'
                  : 'rgba(15,23,42,0.92)'
              }
              stroke={
                isSelected('umbral-cunado')
                  ? '#fde68a'
                  : 'rgba(245,158,11,0.55)'
              }
              strokeWidth="1.1"
            />
            <text
              x="542"
              y="285"
              textAnchor="middle"
              fill="#fde68a"
              fontSize="8.2"
              fontWeight="700"
              letterSpacing="0.05em"
              fontFamily="var(--font-mono)"
            >
              {copy.thresholdCunado}
            </text>
          </g>

          {/* ==================== 3 SPECIAL ZONES ==================== */}

          {/* Zona NETAPADEH (Large translucent danger overlay crossing center & both thresholds) */}
          <g
            onClick={() => setSelected('netapadeh')}
            className="cursor-pointer"
          >
            <rect
              x="236"
              y="174"
              width="252"
              height="148"
              rx="18"
              fill="url(#fm-zone-netapadeh)"
              stroke={isSelected('netapadeh') ? '#fb7185' : '#38bdf8'}
              strokeWidth={isSelected('netapadeh') ? 2.4 : 1.4}
              strokeDasharray={isSelected('netapadeh') ? undefined : '6 3'}
              strokeOpacity={isSelected('netapadeh') ? 0.96 : 0.72}
              filter={isSelected('netapadeh') ? 'url(#fm-soft-glow)' : undefined}
            />
            <rect
              x="236"
              y="174"
              width="252"
              height="148"
              rx="18"
              fill="url(#fm-neta-hatch)"
              pointerEvents="none"
            />
            {/* Floating crisp badge inside Zona NETAPADEH */}
            <rect
              x="284"
              y="194"
              width="156"
              height="26"
              rx="13"
              fill="rgba(15, 23, 42, 0.88)"
              stroke={
                isSelected('netapadeh')
                  ? 'rgba(251, 113, 133, 0.9)'
                  : 'rgba(244, 63, 94, 0.6)'
              }
              strokeWidth="1.2"
            />
            <text
              x="362"
              y="211"
              textAnchor="middle"
              fill="#fda4af"
              fontSize="11.5"
              fontWeight="800"
              letterSpacing="0.07em"
              fontFamily="var(--font-mono)"
            >
              {copy.zonePrefix} {copy.zoneNetapadeh}
            </text>
          </g>

          {/* Zona DAVE SNOWDEN (Upper-left quadrant near center) */}
          <g
            onClick={() => setSelected('snowden')}
            className="cursor-pointer"
          >
            <rect
              x="238"
              y="98"
              width="98"
              height="56"
              rx="13"
              fill="url(#fm-zone-snowden)"
              stroke={isSelected('snowden') ? '#7dd3fc' : 'rgba(125,211,252,0.55)'}
              strokeWidth={isSelected('snowden') ? 2.4 : 1.2}
              filter={isSelected('snowden') ? 'url(#fm-soft-glow)' : undefined}
            />
            <text
              x="287"
              y="117"
              textAnchor="middle"
              fill="#bae6fd"
              fontSize="9.5"
              fontWeight="600"
              fontFamily="var(--font-sans)"
            >
              {copy.zonePrefix}
            </text>
            <text
              x="287"
              y="133"
              textAnchor="middle"
              fill="#ffffff"
              fontSize="10.2"
              fontWeight="800"
              letterSpacing="0.04em"
              fontFamily="var(--font-mono)"
            >
              DAVE
            </text>
            <text
              x="287"
              y="146"
              textAnchor="middle"
              fill="#ffffff"
              fontSize="10.2"
              fontWeight="800"
              letterSpacing="0.04em"
              fontFamily="var(--font-mono)"
            >
              SNOWDEN
            </text>
          </g>

          {/* Zona TALEB (Upper-right quadrant straddling UMBRAL FANÁTICO) */}
          <g onClick={() => setSelected('taleb')} className="cursor-pointer">
            <rect
              x="414"
              y="98"
              width="92"
              height="56"
              rx="13"
              fill="url(#fm-zone-taleb)"
              stroke={isSelected('taleb') ? '#e9d5ff' : 'rgba(216,180,254,0.6)'}
              strokeWidth={isSelected('taleb') ? 2.4 : 1.2}
              filter={isSelected('taleb') ? 'url(#fm-soft-glow)' : undefined}
            />
            <text
              x="460"
              y="120"
              textAnchor="middle"
              fill="#ddd6fe"
              fontSize="9.5"
              fontWeight="600"
              fontFamily="var(--font-sans)"
            >
              {copy.zonePrefix}
            </text>
            <text
              x="460"
              y="139"
              textAnchor="middle"
              fill="#ffffff"
              fontSize="12"
              fontWeight="800"
              letterSpacing="0.07em"
              fontFamily="var(--font-mono)"
            >
              {copy.zoneTaleb}
            </text>
          </g>

          {/* ==================== AXES ==================== */}

          {/* Y-Axis Line + Arrows */}
          <line
            x1="78"
            y1="48"
            x2="78"
            y2="348"
            stroke="url(#fm-axis-y)"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          <polygon points="78,39 72.5,50 83.5,50" fill="#38bdf8" />
          <polygon points="78,357 72.5,346 83.5,346" fill="#64748b" />
          <text
            x="78"
            y="29"
            textAnchor="middle"
            fill="#cbd5e1"
            fontSize="10"
            fontWeight="700"
            fontFamily="var(--font-mono)"
          >
            {copy.high}
          </text>
          <text
            x="78"
            y="372"
            textAnchor="middle"
            fill="#94a3b8"
            fontSize="10"
            fontWeight="700"
            fontFamily="var(--font-mono)"
          >
            {copy.low}
          </text>

          {/* Y-Axis Rotated Title */}
          <g transform="rotate(-90 36 198)">
            <text
              x="36"
              y="191"
              textAnchor="middle"
              fill="#f1f5f9"
              fontSize="11.5"
              fontWeight="700"
              fontFamily="var(--font-sans)"
            >
              {copy.axisYTitle}
            </text>
            <text
              x="36"
              y="207"
              textAnchor="middle"
              fill="#94a3b8"
              fontSize="9.8"
              fontWeight="500"
              fontFamily="var(--font-sans)"
            >
              {copy.axisYSub}
            </text>
          </g>

          {/* X-Axis Line + Arrows */}
          <line
            x1="112"
            y1="376"
            x2="584"
            y2="376"
            stroke="url(#fm-axis-x)"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          <polygon points="103,376 114,370.5 114,381.5" fill="#38bdf8" />
          <polygon points="593,376 582,370.5 582,381.5" fill="#f43f5e" />
          <text
            x="104"
            y="394"
            textAnchor="start"
            fill="#94a3b8"
            fontSize="10"
            fontWeight="700"
            fontFamily="var(--font-mono)"
          >
            {copy.low}
          </text>
          <text
            x="592"
            y="394"
            textAnchor="end"
            fill="#fda4af"
            fontSize="10"
            fontWeight="700"
            fontFamily="var(--font-mono)"
          >
            {copy.high}
          </text>

          {/* X-Axis Title */}
          <text
            x="348"
            y="404"
            textAnchor="middle"
            fill="#f1f5f9"
            fontSize="11.5"
            fontWeight="700"
            fontFamily="var(--font-sans)"
          >
            {copy.axisXTitle}
          </text>
          <text
            x="348"
            y="421"
            textAnchor="middle"
            fill="#94a3b8"
            fontSize="9.8"
            fontWeight="500"
            fontFamily="var(--font-sans)"
          >
            {copy.axisXSub}
          </text>
        </svg>
      </div>

      {/* Quick-Select Strip for easy tapping on mobile */}
      <div className="flex flex-wrap gap-1.5">
        {(
          [
            ['a-tope', copy.qTopLeft],
            ['sesgos', copy.qTopRight],
            ['verificar', copy.qBottomLeftLine2],
            ['ni-puto-caso', `${copy.qBottomRightLine1} ${copy.qBottomRightLine2}`],
            ['netapadeh', `${copy.zonePrefix} ${copy.zoneNetapadeh}`],
            ['snowden', copy.zoneSnowden],
            ['taleb', copy.zoneTaleb],
            ['umbral-cunado', copy.thresholdCunado],
            ['umbral-fanatico', copy.thresholdFanatic],
          ] as [FishMatrixItemId, string][]
        ).map(([id, label]) => {
          const active = isSelected(id);
          return (
            <button
              key={id}
              type="button"
              onClick={() => setSelected(id)}
              className={`rounded-full px-2.5 py-1 text-[10px] font-mono-meta transition border ${
                active
                  ? ITEM_ACCENT[id].badge
                  : 'border-white/8 bg-white/[0.03] text-slate-400 hover:border-white/20 hover:text-slate-200'
              }`}
            >
              {label}
            </button>
          );
        })}
      </div>

      {/* Interactive Inspector Card */}
      <div
        className={`rounded-xl border bg-gradient-to-br p-3.5 transition-colors ${accent.border} ${accent.bg}`}
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            {activeItem.kind === 'zone' ? (
              <Flame className={`h-3.5 w-3.5 shrink-0 ${accent.text}`} />
            ) : activeItem.kind === 'threshold' ? (
              <ShieldAlert className={`h-3.5 w-3.5 shrink-0 ${accent.text}`} />
            ) : (
              <Compass className={`h-3.5 w-3.5 shrink-0 ${accent.text}`} />
            )}
            <span className="text-xs font-semibold text-white">
              {activeItem.title}
            </span>
          </div>
          <span
            className={`rounded-full border px-2 py-0.5 text-[10px] font-mono-meta ${accent.badge}`}
          >
            {activeItem.kindLabel}
          </span>
        </div>

        <p className="mt-1 text-[11px] font-mono-meta text-slate-400">
          {activeItem.coords}
        </p>

        <p className="mt-2 text-xs leading-relaxed text-slate-200">
          {activeItem.summary}
        </p>

        {targetConcept && (
          <button
            type="button"
            onClick={() => onSelectConcept(targetConcept.slug)}
            className="mt-2.5 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.07] px-3 py-1.5 text-[11px] font-medium text-white transition hover:border-white/30 hover:bg-white/14"
          >
            <span>
              {copy.openConceptCta}: {targetConcept.term}
            </span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        )}
      </div>
    </div>
  );
};
