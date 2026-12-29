import { forwardRef } from 'react';
import type { ButtonHTMLAttributes } from 'react';

type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'gold';
type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    'bg-[#7E0D1B] text-[#FFF8EA] hover:bg-[#9D1727] dark:bg-[#F5D88A] dark:text-[#0B3A46] dark:hover:bg-[#FBE5A8]',
  secondary:
    'bg-[#F3E2BC] text-[#4B2314] hover:bg-[#EBD19B] dark:bg-[#196B7D] dark:text-[#FFF6E5] dark:hover:bg-[#24869B]',
  outline:
    'border border-[#D4A246] text-[#4B2314] hover:border-[#7E0D1B] hover:text-[#7E0D1B] dark:border-[#E5B95E]/40 dark:text-[#FFF6E5] dark:hover:border-[#F5D88A] dark:hover:text-[#F5D88A]',
  ghost:
    'text-[#5E1119] hover:bg-[#7E0D1B]/8 dark:text-[#F5D88A] dark:hover:bg-[#F5D88A]/12',
  gold:
    'bg-[#E5B95E] text-[#3B1E12] hover:bg-[#F5D88A] font-semibold',
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'min-h-[38px] px-4 py-2 text-xs tracking-wide',
  md: 'min-h-[44px] px-6 py-2.5 text-sm',
  lg: 'min-h-[50px] px-7 py-3 text-sm font-medium',
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = 'primary', size = 'md', className = '', type = 'button', ...props }, ref) => (
    <button
      ref={ref}
      type={type}
      className={`inline-flex items-center justify-center gap-2 rounded-lg font-medium whitespace-nowrap shrink-0 transition-all duration-200 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${className}`}
      {...props}
    />
  )
);

Button.displayName = 'Button';
