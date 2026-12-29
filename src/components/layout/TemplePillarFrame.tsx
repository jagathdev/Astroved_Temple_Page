import type { ReactNode } from 'react';
import { PILLAR_ASSETS } from '../../config/assets';

/**
 * Full-height carved golden South Indian temple pillars framing BOTH the left and right sides
 * on ALL screen sizes — slender gilded strips on mobile (320px+) expanding into full sculpted
 * Vishnu & Lakshmi pillars on desktop.
 */
export function TemplePillarFrame({
  children,
  fullHeight = false,
}: {
  children: ReactNode;
  /** When true (Homepage without navbar), pillars span from very top edge (top-0). */
  fullHeight?: boolean;
}) {
  const topClass = fullHeight ? 'top-0' : 'top-[64px]';

  return (
    <div className="relative flex min-h-screen w-full overflow-x-clip parchment-bg">
      {/* Left Carved Golden Temple Pillar (visible subtly even on 320px mobile!) */}
      <aside
        aria-hidden="true"
        className={`pointer-events-none fixed ${topClass} bottom-0 left-0 w-[12px] sm:w-[24px] md:w-[44px] lg:w-[86px] xl:w-[138px] 2xl:w-[178px] z-30 overflow-hidden border-r border-[#D69E3A]/90 lg:border-r-2 shadow-[4px_0_18px_-4px_rgba(92,50,12,0.38)]`}
      >
        <img
          src={PILLAR_ASSETS.leftGold}
          alt=""
          className="h-full w-full object-cover object-top"
        />
        <div className="absolute inset-0 bg-gradient-to-l from-[#D69E3A]/20 via-transparent to-transparent dark:from-[#0D4A58]/30 dark:via-transparent" />
      </aside>

      {/* Right Carved Golden Temple Pillar (visible subtly even on 320px mobile!) */}
      <aside
        aria-hidden="true"
        className={`pointer-events-none fixed ${topClass} bottom-0 right-0 w-[12px] sm:w-[24px] md:w-[44px] lg:w-[86px] xl:w-[138px] 2xl:w-[178px] z-30 overflow-hidden border-l border-[#D69E3A]/90 lg:border-l-2 shadow-[-4px_0_18px_-4px_rgba(92,50,12,0.38)]`}
      >
        <img
          src={PILLAR_ASSETS.rightGold}
          alt=""
          className="h-full w-full object-cover object-top"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#D69E3A]/20 via-transparent to-transparent dark:from-[#0D4A58]/30 dark:via-transparent" />
      </aside>

      {/* Central Sanctuary Content safely inset between both pillars on every screen */}
      <div className="flex-1 flex flex-col min-w-0 pl-[12px] pr-[12px] sm:pl-[24px] sm:pr-[24px] md:pl-[44px] md:pr-[44px] lg:pl-[86px] lg:pr-[86px] xl:pl-[138px] xl:pr-[138px] 2xl:pl-[178px] 2xl:pr-[178px]">
        {children}
      </div>
    </div>
  );
}
