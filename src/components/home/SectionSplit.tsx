import { LotusEmblem } from '../common/TempleOrnaments';

export function SectionSplit() {
  return (
    <div
      className="relative flex items-center justify-center py-2 px-4 sm:px-8 parchment-bg overflow-hidden"
      aria-hidden="true"
    >
      <div className="flex w-full max-w-4xl items-center gap-3 sm:gap-5">
        <span className="h-[1.5px] flex-1 bg-gradient-to-r from-transparent via-[#D69E3A]/60 to-[#C89234]" />
        <span className="h-2 w-2 rotate-45 bg-[#C89234] shrink-0" />
        <div className="inline-flex h-9 w-12 shrink-0 items-center justify-center rounded-full border border-[#E5BC64] bg-[#FFF8EA] shadow-[0_4px_14px_-4px_rgba(180,122,28,0.35)]">
          <LotusEmblem className="h-5 w-7" />
        </div>
        <span className="h-2 w-2 rotate-45 bg-[#C89234] shrink-0" />
        <span className="h-[1.5px] flex-1 bg-gradient-to-l from-transparent via-[#D69E3A]/60 to-[#C89234]" />
      </div>
    </div>
  );
}
