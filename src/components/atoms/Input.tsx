import { forwardRef } from 'react';
import type { InputHTMLAttributes } from 'react';

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  hint?: string;
  variant?: 'light' | 'dark';
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, hint, variant = 'light', className = '', id, ...props }, ref) => {
    const inputId = id ?? label?.toLowerCase().replace(/\s/g, '-');
    const isDark = variant === 'dark';
    const base = 'w-full rounded-xl border px-4 py-3 placeholder:text-slate-400 focus:outline-none focus:ring-2 disabled:opacity-60 ';
    const lightClass = 'bg-white text-slate-900 focus:border-primary-500 focus:ring-primary-500/20 border-slate-300';
    const darkClass = 'bg-slate-800 text-white border-slate-600 focus:border-cyan-500 focus:ring-cyan-500/30 placeholder:text-slate-500';
    const errorClass = error ? (isDark ? 'border-red-500 focus:ring-red-500/30' : 'border-red-400 focus:ring-red-500/20') : '';
    return (
      <div className="w-full">
        {label && (
          <label htmlFor={inputId} className={`mb-1.5 block text-sm font-medium ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
            {label}
          </label>
        )}
        <input
          ref={ref}
          id={inputId}
          className={`${base} ${isDark ? darkClass : lightClass} ${errorClass} ${className}`}
          aria-invalid={!!error}
          aria-describedby={error ? `${inputId}-error` : hint ? `${inputId}-hint` : undefined}
          {...props}
        />
        {error && (
          <p id={`${inputId}-error`} className="mt-1.5 text-sm text-red-600" role="alert">
            {error}
          </p>
        )}
        {hint && !error && (
          <p id={`${inputId}-hint`} className="mt-1.5 text-sm text-slate-500">
            {hint}
          </p>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';
