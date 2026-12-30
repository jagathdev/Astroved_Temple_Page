import { Globe, HeartHandshake, ShieldCheck, Sparkles } from 'lucide-react';
import { PILLAR_ASSETS } from '../../config/assets';

export function LotusEmblem({ className = 'h-6 w-8' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 44"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path d="M32 4C27 12 25 22 32 34C39 22 37 12 32 4Z" fill="#EE5A70" />
      <path d="M32 34C23 28 16 20 18 11C25 14 29 22 32 34Z" fill="#F58FA0" />
      <path d="M32 34C41 28 48 20 46 11C39 14 35 22 32 34Z" fill="#F58FA0" />
      <path d="M32 34C20 33 10 28 8 20C16 21 24 25 32 34Z" fill="#CF3851" />
      <path d="M32 34C44 33 54 28 56 20C48 21 40 25 32 34Z" fill="#CF3851" />
      <path d="M16 36C22 39 42 39 48 36C42 34 22 34 16 36Z" fill="#E8B24A" />
    </svg>
  );
}

export function OrnamentalDivider({
  className = '',
  light = false,
}: {
  className?: string;
  light?: boolean;
}) {
  const lineColor = light ? 'bg-[#F6CB6B]/85' : 'bg-[#D69E3A]/75 dark:bg-[#F6CB6B]/75';
  const dotColor = light ? 'bg-[#FFE298]' : 'bg-[#D69E3A] dark:bg-[#F6CB6B]';
  return (
    <div
      className={`flex items-center justify-center gap-3 ${className}`}
      aria-hidden="true"
    >
      <span className={`h-px flex-1 max-w-[110px] ${lineColor}`} />
      <span className={`h-1.5 w-1.5 rotate-45 ${dotColor}`} />
      <LotusEmblem className="h-5 w-7 shrink-0" />
      <span className={`h-1.5 w-1.5 rotate-45 ${dotColor}`} />
      <span className={`h-px flex-1 max-w-[110px] ${lineColor}`} />
    </div>
  );
}

export function GoldFlourish({
  className = 'h-5 w-10',
  flip = false,
}: {
  className?: string;
  flip?: boolean;
}) {
  return (
    <svg
      viewBox="0 0 60 28"
      fill="none"
      className={`${className} ${flip ? '-scale-x-100' : ''}`}
      aria-hidden="true"
    >
      <path
        d="M58 14H28C22 14 18 8 12 8C7 8 4 11 4 14C4 17 7 20 12 20C18 20 22 14 28 14Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="text-[#C89234] dark:text-[#F6CB6B]"
      />
      <path
        d="M36 14C32 10 27 4 20 4M36 14C32 18 27 24 20 24"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
        className="text-[#E5B44D] dark:text-[#FFE094]"
      />
      <circle cx="11" cy="14" r="2.3" className="fill-[#C89234] dark:fill-[#F6CB6B]" />
    </svg>
  );
}

export function OmEmblem({ className = 'h-10 w-10' }: { className?: string }) {
  return (
    <div
      className={`inline-flex items-center justify-center rounded-full border-2 border-[#E8BA55] bg-[#FFF8EA]/95 dark:bg-[#196B7D]/95 shadow-md ${className}`}
    >
      <span className="font-display text-xl font-bold text-[#8E1A26] dark:text-[#FFE08A] leading-none">
        ॐ
      </span>
    </div>
  );
}

/**
 * Realistic 3D antique South Indian brass temple bell swinging continuously with silent sound waves.
 */
export function RingingTempleBell({
  side,
  className = 'w-14 h-24 sm:w-20 sm:h-36 lg:w-24 lg:h-44',
}: {
  side: 'left' | 'right';
  className?: string;
}) {
  const swingClass = side === 'left' ? 'bell-swing-left' : 'bell-swing-right';

  return (
    <div
      className={`relative select-none ${swingClass} ${className}`}
      aria-hidden="true"
    >
      {/* Subtle silent golden sound-wave rings emanating from the bell rim */}
      <svg
        viewBox="0 0 120 120"
        fill="none"
        className="pointer-events-none absolute -bottom-2 left-1/2 -translate-x-1/2 w-[140%] aspect-square overflow-visible"
      >
        <path
          d="M28 46 C14 60, 14 78, 28 90"
          stroke="#FFE498"
          strokeWidth="2.4"
          strokeLinecap="round"
          className="bell-wave-1"
        />
        <path
          d="M92 46 C106 60, 106 78, 92 90"
          stroke="#FFE498"
          strokeWidth="2.4"
          strokeLinecap="round"
          className="bell-wave-1"
        />
        <path
          d="M16 38 C-2 58, -2 84, 16 100"
          stroke="#F6B83C"
          strokeWidth="1.9"
          strokeLinecap="round"
          className="bell-wave-2"
        />
        <path
          d="M104 38 C122 58, 122 84, 104 100"
          stroke="#F6B83C"
          strokeWidth="1.9"
          strokeLinecap="round"
          className="bell-wave-2"
        />
      </svg>

      {/* Authentic 3D carved brass South Indian temple bell */}
      <img
        src={PILLAR_ASSETS.brassBell3d}
        alt=""
        draggable={false}
        className="relative z-10 h-full w-full object-contain object-top drop-shadow-[0_12px_20px_rgba(32,16,4,0.58)]"
      />
    </div>
  );
}

/** Backwards-compatible alias */
export function HangingBell({ className = 'w-16 h-28' }: { className?: string }) {
  return <RingingTempleBell side="left" className={className} />;
}

export function HangingLamp({ className = 'w-12 h-28' }: { className?: string }) {
  return (
    <svg viewBox="0 0 60 140" fill="none" className={className} aria-hidden="true">
      <line x1="30" y1="0" x2="30" y2="82" stroke="#D69E3A" strokeWidth="2" strokeDasharray="3 3" />
      <path d="M30 78C26 88 26 95 30 98C34 95 34 88 30 78Z" fill="#FFDD70" />
      <path d="M30 84C28 89 28 93 30 95C32 93 32 89 30 84Z" fill="#FF8C24" />
      <path
        d="M8 98C12 114 48 114 52 98H8Z"
        fill="url(#lampGold)"
        stroke="#8A5E14"
        strokeWidth="1.2"
      />
      <path d="M26 110H34L36 120H24L26 110Z" fill="#B57E22" />
      <defs>
        <linearGradient id="lampGold" x1="8" y1="98" x2="52" y2="112" gradientUnits="userSpaceOnUse">
          <stop stopColor="#F8DB8A" />
          <stop offset="0.5" stopColor="#CE9734" />
          <stop offset="1" stopColor="#8E5F14" />
        </linearGradient>
      </defs>
    </svg>
  );
}

/**
 * Miniature golden South Indian temple gopuram crest (Kalasam finial) for shrine cards.
 */
export function TempleCardCrest({ className = 'w-full h-7' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 180 30"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      {/* Side mini-kalasams */}
      <circle cx="52" cy="19" r="3" fill="#F6CB6B" stroke="#9A6614" strokeWidth="1" />
      <circle cx="128" cy="19" r="3" fill="#F6CB6B" stroke="#9A6614" strokeWidth="1" />
      {/* Carved dome pediment */}
      <path
        d="M12 29 C38 28, 60 22, 74 13 C81 8, 86 6, 90 4 C94 6, 99 8, 106 13 C120 22, 142 28, 168 29 Z"
        fill="url(#crestGold)"
        stroke="#8F5E12"
        strokeWidth="1.1"
      />
      {/* Central Kalasam spire */}
      <path d="M90 0 L94 7 L90 9 L86 7 Z" fill="#FFF0B8" stroke="#8F5E12" strokeWidth="0.9" />
      {/* Inner carved jewel */}
      <circle cx="90" cy="19" r="4.2" fill="#8E1A26" stroke="#FFE08A" strokeWidth="1.2" />
      <defs>
        <linearGradient id="crestGold" x1="12" y1="4" x2="168" y2="29" gradientUnits="userSpaceOnUse">
          <stop stopColor="#E6B249" />
          <stop offset="0.5" stopColor="#FFF0B8" />
          <stop offset="1" stopColor="#C98E2B" />
        </linearGradient>
      </defs>
    </svg>
  );
}

/**
 * Minimal falling lotus, marigold & jasmine flower petals triggered on shrine card hover.
 */
const PETALS = [
  { left: '12%', delay: '0s', duration: '2.1s', drift: '10px', color: '#F58DA2' },
  { left: '28%', delay: '0.45s', duration: '2.4s', drift: '-12px', color: '#FBC555' },
  { left: '46%', delay: '0.18s', duration: '1.9s', drift: '16px', color: '#FFF6E8' },
  { left: '63%', delay: '0.68s', duration: '2.3s', drift: '-10px', color: '#F0758B' },
  { left: '79%', delay: '0.32s', duration: '2.0s', drift: '12px', color: '#FCD066' },
  { left: '88%', delay: '0.9s', duration: '2.2s', drift: '-14px', color: '#FFEBF0' },
];

export function FallingPetalsOverlay() {
  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden z-20"
      aria-hidden="true"
    >
      {PETALS.map((petal, idx) => (
        <span
          key={idx}
          style={
            {
              left: petal.left,
              top: '-10px',
              backgroundColor: petal.color,
              animationDelay: petal.delay,
              animationDuration: petal.duration,
              '--petal-drift': petal.drift,
            } as React.CSSProperties
          }
          className="petal-drop absolute h-2.5 w-3.5 rounded-tl-full rounded-br-full opacity-0 shadow-xs"
        />
      ))}
    </div>
  );
}

export function TrustBar() {
  const items = [
    { label: 'Divine Blessings', sub: 'Peace & prosperity', Icon: Sparkles },
    { label: 'Trusted by Millions', sub: 'Devotees since 2000', Icon: ShieldCheck },
    { label: 'Worldwide Services', sub: '120+ countries', Icon: Globe },
    { label: 'Spiritual Support', sub: 'Always with you', Icon: HeartHandshake },
  ];

  return (
    <div className="mx-auto max-w-6xl px-3 sm:px-4">
      <div className="rounded-2xl border-2 border-[#E5BC64] crimson-cta-gradient shadow-[0_18px_42px_-16px_rgba(126,13,27,0.52)] overflow-hidden">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 lg:divide-x divide-[#E5BC64]/35">
          {items.map(({ label, sub, Icon }) => (
            <div
              key={label}
              className="flex items-center justify-center lg:justify-start gap-3.5 px-5 py-4 sm:py-5 transition-colors hover:bg-white/5"
            >
              <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#F5D88A]/80 bg-[#FFE08A]/15 text-[#FFE08A]">
                <Icon className="h-5 w-5" strokeWidth={2} />
              </span>
              <div className="min-w-0 text-left">
                <p className="font-display text-sm sm:text-[15px] font-bold text-[#FFF6DE] leading-tight">
                  {label}
                </p>
                <p className="mt-0.5 text-[11.5px] font-medium text-[#F5D88A]/90">
                  {sub}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
