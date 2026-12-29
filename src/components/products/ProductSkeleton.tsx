export function ProductSkeleton({ count = 3 }: { count?: number }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {Array.from({ length: count }).map((_, idx) => (
        <div
          key={idx}
          className="rounded-xl border border-[#DEC07D] dark:border-[#E5B95E]/25 bg-[#FFFBF2] dark:bg-[#135B6B] overflow-hidden animate-pulse"
        >
          <div className="aspect-[4/3] bg-[#F3E2BC] dark:bg-[#196B7D]" />
          <div className="p-5 space-y-3">
            <div className="h-3 w-24 rounded bg-[#EAD2A2] dark:bg-[#217C90]" />
            <div className="h-5 w-4/5 rounded bg-[#EAD2A2] dark:bg-[#217C90]" />
            <div className="h-3 w-full rounded bg-[#F5E7C8] dark:bg-[#196B7D]" />
            <div className="h-3 w-2/3 rounded bg-[#F5E7C8] dark:bg-[#196B7D]" />
            <div className="pt-3 flex items-center justify-between">
              <div className="h-5 w-24 rounded bg-[#EAD2A2] dark:bg-[#217C90]" />
              <div className="h-9 w-28 rounded-lg bg-[#EAD2A2] dark:bg-[#217C90]" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
