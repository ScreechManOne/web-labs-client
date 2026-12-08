import type { InputHTMLAttributes, Ref } from 'react';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  ref?: Ref<HTMLInputElement>;
  hasError?: boolean;
}

/** У React 19 ref передається як звичайний prop — forwardRef не потрібен */
export function Input({ ref, hasError, className = '', ...rest }: InputProps) {
  return (
    <input
      ref={ref}
      {...rest}
      aria-invalid={hasError || undefined}
      className={`w-full rounded-lg border bg-white px-3 py-2 text-sm outline-none transition focus:ring-2 dark:bg-gray-900 ${
        hasError
          ? 'border-red-500 focus:ring-red-300'
          : 'border-gray-300 focus:ring-primary-300 dark:border-gray-700'
      } ${className}`}
    />
  );
}
