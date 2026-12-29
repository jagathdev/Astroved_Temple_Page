export function LotusEmblem({ className = 'h-6 w-8' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 44"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M32 4C27 12 25 22 32 34C39 22 37 12 32 4Z"
        fill="#E04E68"
      />
      <path
        d="M32 34C23 28 16 20 18 11C25 14 29 22 32 34Z"
        fill="#EE7A8E"
      />
      <path
        d="M32 34C41 28 48 20 46 11C39 14 35 22 32 34Z"
        fill="#EE7A8E"
      />
      <path
        d="M32 34C20 33 10 28 8 20C16 21 24 25 32 34Z"
        fill="#C93350"
      />
      <path
        d="M32 34C44 33 54 28 56 20C48 21 40 25 32 34Z"
        fill="#C93350"
      />
      <path
        d="M16 36C22 39 42 39 48 36C42 34 22 34 16 36Z"
        fill="#D4A246"
      />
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
  const lineColor = light ? 'bg-[#E5B95E]/70' : 'bg-[#C8943A]/65';
  const dotColor = light ? 'bg-[#E5B95E]' : 'bg-[#C8943A]';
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

export function GoldFlourish({ className = 'h-5 w-10', flip = false }: { className?: string; flip?: boolean }) {
  return (
    <svg
      viewBox="0 0 60 28"
      fill="none"
      className={`${className} ${flip ? '-scale-x-100' : ''}`}
      aria-hidden="true"
    >
      <path
        d="M58 14H28C22 14 18 8 12 8C7 8 4 11 4 14C4 17 7 20 12 20C18 20 22 14 28 14Z"
        stroke="#C8943A"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M36 14C32 10 27 4 20 4M36 14C32 18 27 24 20 24"
        stroke="#E0B45A"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
      <circle cx="11" cy="14" r="2.2" fill="#C8943A" />
    </svg>
  );
}

export function OmEmblem({ className = 'h-9 w-9' }: { className?: string }) {
  return (
    <div className={`inline-flex items-center justify-center rounded-full border border-[#C8943A]/70 bg-[#FFF5DF]/80 dark:bg-[#23133D]/80 shadow-sm ${className}`}>
      <span className="font-display text-xl font-bold text-[#9C1526] dark:text-[#F0CB78] leading-none">
        ॐ
      </span>
    </div>
  );
}

export function HangingBell({ className = 'w-12 h-24' }: { className?: string }) {
  return (
    <svg viewBox="0 0 60 120" fill="none" className={className} aria-hidden="true">
      <line x1="30" y1="0" x2="30" y2="54" stroke="#C8943A" strokeWidth="2.5" strokeDasharray="3 3" />
      <circle cx="30" cy="56" r="4.5" fill="#E5B95E" stroke="#9A6B1C" strokeWidth="1.2" />
      <path
        d="M30 60C20 60 14 70 12 86L6 96H54L48 86C46 70 40 60 30 60Z"
        fill="url(#bellGold)"
        stroke="#8E5F14"
        strokeWidth="1.2"
      />
      <ellipse cx="30" cy="96" rx="24" ry="4" fill="#9E6E1F" />
      <circle cx="30" cy="103" r="4.2" fill="#E0B45A" stroke="#8E5F14" strokeWidth="1" />
      <defs>
        <linearGradient id="bellGold" x1="8" y1="60" x2="52" y2="96" gradientUnits="userSpaceOnUse">
          <stop stopColor="#F5D88A" />
          <stop offset="0.5" stopColor="#D39D3B" />
          <stop offset="1" stopColor="#946515" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function HangingLamp({ className = 'w-12 h-28' }: { className?: string }) {
  return (
    <svg viewBox="0 0 60 140" fill="none" className={className} aria-hidden="true">
      <line x1="30" y1="0" x2="30" y2="82" stroke="#C8943A" strokeWidth="2" strokeDasharray="3 3" />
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
          <stop stopColor="#F5D37E" />
          <stop offset="0.5" stopColor="#CE9734" />
          <stop offset="1" stopColor="#8E5F14" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function TrustBar() {
  const items = [
    { label: 'Divine Blessings for a Better Life', icon: 'lotus' as const },
    { label: 'Trusted by Millions', icon: 'shield' as const },
    { label: 'Worldwide Services', icon: 'globe' as const },
    { label: 'Spiritual Support Always', icon: 'heart' as const },
  ];

  return (
    <div className="mx-auto max-w-6xl px-4">
      <div className="rounded-2xl border border-[#DFC07F]/80 dark:border-[#E5B95E]/40 bg-[#FFF6E3]/95 dark:bg-[#3B2B63]/95 shadow-md backdrop-blur-sm">
        <div className="grid grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 lg:divide-x divide-[#DFC07F]/60 dark:divide-[#E5B95E]/25">
          {items.map((item) => (
            <div
              key={item.label}
              className="flex items-center justify-center gap-3 px-4 py-4 sm:py-5"
            >
              {item.icon === 'lotus' && <LotusEmblem className="h-7 w-9 shrink-0" />}
              {item.icon === 'shield' && (
                <svg viewBox="0 0 32 32" className="h-7 w-7 shrink-0" aria-hidden="true">
                  <path
                    d="M16 3L5 7.5V15.5C5 22.3 9.7 27.6 16 29.5C22.3 27.6 27 22.3 27 15.5V7.5L16 3Z"
                    fill="#E5A22D"
                    stroke="#7E0D1B"
                    strokeWidth="1.5"
                  />
                  <path
                    d="M11.5 16L14.8 19.2L20.8 12.8"
                    stroke="#FFFFFF"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    fill="none"
                  />
                </svg>
              )}
              {item.icon === 'globe' && (
                <svg viewBox="0 0 32 32" className="h-7 w-7 shrink-0" aria-hidden="true">
                  <circle cx="16" cy="16" r="12" fill="#E8F1FC" stroke="#162B5F" strokeWidth="1.5" />
                  <ellipse cx="16" cy="16" rx="6" ry="12" fill="none" stroke="#C8943A" strokeWidth="1.4" />
                  <line x1="4" y1="16" x2="28" y2="16" stroke="#C8943A" strokeWidth="1.4" />
                  <path d="M6.5 10.5H25.5M6.5 21.5H25.5" stroke="#162B5F" strokeWidth="1" opacity="0.55" />
                </svg>
              )}
              {item.icon === 'heart' && (
                <svg viewBox="0 0 32 32" className="h-7 w-7 shrink-0" aria-hidden="true">
                  <path
                    d="M16 27C16 27 5 20 5 12C5 8.2 8 5.5 11.4 5.5C13.6 5.5 15.2 6.7 16 8.3C16.8 6.7 18.4 5.5 20.6 5.5C24 5.5 27 8.2 27 12C27 20 16 27 16 27Z"
                    fill="#E34B67"
                  />
                </svg>
              )}
              <span className="text-xs sm:text-[13px] font-semibold leading-snug text-[#2A1710] dark:text-[#FAF2E1]">
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
