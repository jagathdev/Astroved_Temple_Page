import type { ReactNode } from 'react';
import { PILLAR_ASSETS } from '../../config/assets';

/**
 * Full-height carved golden South Indian temple pillars framing BOTH the left and right sides
 * of every page across desktop viewports — faithfully matching the reference temple sanctuary layout.
 */
export function TemplePillarFrame({ children }: { children: ReactNode }) {
  return (
    <div className="relative flex min-h-screen w-full overflow-x-clip parchment-bg">
      {/* Left Carved Golden Temple Pillar (fixed along viewport on desktop) */}
      <aside
        aria-hidden="true"
        className="pointer-events-none hidden lg:block fixed top-[64px] bottom-0 left-0 w-[86px] xl:w-[138px] 2xl:w-[178px] z-20 overflow-hidden border-r-2 border-[#D4A246]/90 shadow-[6px_0_24px_-6px_rgba(92,50,12,0.4)]"
      >
        <img
          src={PILLAR_ASSETS.leftGold}
          alt=""
          className="h-full w-full object-cover object-top"
        />
        <div className="absolute inset-0 bg-gradient-to-l from-[#D4A246]/20 via-transparent to-transparent dark:bg-[#2B1F4A]/20" />
      </aside>

      {/* Right Carved Golden Temple Pillar (fixed along viewport on desktop) */}
      <aside
        aria-hidden="true"
        className="pointer-events-none hidden lg:block fixed top-[64px] bottom-0 right-0 w-[86px] xl:w-[138px] 2xl:w-[178px] z-20 overflow-hidden border-l-2 border-[#D4A246]/90 shadow-[-6px_0_24px_-6px_rgba(92,50,12,0.4)]"
      >
        <img
          src={PILLAR_ASSETS.rightGold}
          alt=""
          className="h-full w-full object-cover object-top"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#D4A246]/20 via-transparent to-transparent dark:bg-[#2B1F4A]/20" />
      </aside>

      {/* Central Sanctuary Content safely inset between both pillars on lg+ */}
      <div className="flex-1 flex flex-col min-w-0 lg:pl-[86px] lg:pr-[86px] xl:pl-[138px] xl:pr-[138px] 2xl:pl-[178px] 2xl:pr-[178px]">
        {children}
      </div>
    </div>
  );
}
