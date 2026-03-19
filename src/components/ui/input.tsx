import { type InputHTMLAttributes, forwardRef } from 'react';
import { cn } from '@/lib/utils';

/* ------------------------------------------------------------------ */
/*  Types                                                              */
/* ------------------------------------------------------------------ */

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

/* ------------------------------------------------------------------ */
/*  Component                                                          */
/* ------------------------------------------------------------------ */

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, className, id, ...rest }, ref) => {
    const inputId = id ?? (label ? label.toLowerCase().replace(/\s+/g, '-') : undefined);

    return (
      <div className="flex flex-col gap-1.5">
        {label && (
          <label
            htmlFor={inputId}
            className="font-sans text-sm tracking-wider text-cream/80"
          >
            {label}
          </label>
        )}

        <input
          ref={ref}
          id={inputId}
          className={cn(
            'w-full bg-[#1A1A1A] border border-[#333] rounded-none px-4 py-3',
            'font-sans text-sm text-cream placeholder:text-[#8A8A8A]',
            'transition-colors duration-300',
            'focus:outline-none focus:border-gold-500',
            'disabled:opacity-40 disabled:cursor-not-allowed',
            error && 'border-red-500 focus:border-red-500',
            className,
          )}
          {...rest}
        />

        {error && (
          <p className="font-sans text-xs text-red-500 mt-0.5">{error}</p>
        )}
      </div>
    );
  },
);

Input.displayName = 'Input';

export { Input, type InputProps };
