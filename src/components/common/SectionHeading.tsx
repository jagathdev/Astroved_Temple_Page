interface SectionHeadingProps {
  kicker?: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  invert?: boolean;
  className?: string;
}

export function SectionHeading({
  kicker,
  title,
  subtitle,
  align = 'left',
  invert = false,
  className = '',
}: SectionHeadingProps) {
  const alignment = align === 'center' ? 'text-center mx-auto items-center' : 'text-left items-start';
  return (
    <div className={`flex flex-col max-w-2xl ${alignment} ${className}`}>
      {kicker && (
        <p
          className={`text-xs font-medium tracking-[0.14em] uppercase mb-3 ${
            invert
              ? 'text-[#DFBF7D]'
              : 'text-[#9C7125] dark:text-[#DFBF7D]'
          }`}
        >
          {kicker}
        </p>
      )}
      <h2
        className={`font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold leading-[1.12] text-balance ${
          invert
            ? 'text-[#FFF6E5]'
            : 'text-[#5E1119] dark:text-[#F5D88A]'
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-3 text-base leading-relaxed max-w-xl ${
            invert
              ? 'text-[#E5D8F5]'
              : 'text-[#543A2C] dark:text-[#E2D4F5]'
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
