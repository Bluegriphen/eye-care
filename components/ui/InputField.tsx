import React, { useId } from 'react';

export interface SelectOption {
  value: string | number;
  label: string;
  disabled?: boolean;
}

export interface FormFieldProps
  extends Omit<
    React.InputHTMLAttributes<HTMLInputElement>,
    'type' | 'value' | 'onChange' | 'className'
  > {
  label?: string;
  id?: string;
  type?: 'text' | 'email' | 'tel' | 'number' | 'password' | 'select';
  placeholder?: string;
  value?: string | number | null;
  onChange?: (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => void;
  icon?: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  options?: SelectOption[];
  helperText?: string;
  error?: string;
  successText?: string;
  disabled?: boolean;
  className?: string;
}

export function FormField({
  label,
  id,
  type = 'text',
  placeholder,
  value,
  onChange,
  icon: Icon,
  options = [],
  helperText,
  error,
  successText,
  disabled = false,
  className = '',
  ...props
}: FormFieldProps) {
  const generatedId = useId();
  const fieldId = id ?? generatedId;

  const hasValue =
    value !== undefined && value !== null && String(value).length > 0;
  const statusMessage = error || successText || helperText || '';
  const describedById = statusMessage ? `${fieldId}-feedback` : undefined;

  const getBoxStyles = (): string => {
    if (disabled) {
      return 'bg-[var(--surface-container-low)] border-[var(--outline-variant)] opacity-60 cursor-not-allowed';
    }
    if (error) {
      return 'bg-[var(--surface-container-lowest)] border-[var(--error)] focus-within:ring-2 focus-within:ring-[var(--error-container)]';
    }
    if (hasValue) {
      return 'bg-[var(--surface-container-lowest)] border-[var(--outline)] focus-within:border-[var(--primary)] focus-within:ring-2 focus-within:ring-[var(--primary-container)]';
    }
    return 'bg-[var(--surface-container-low)] border-[var(--outline-variant)] focus-within:bg-[var(--surface-container-lowest)] focus-within:border-[var(--primary)] focus-within:ring-2 focus-within:ring-[var(--primary-container)]';
  };

  const controlClasses =
    'w-full bg-transparent text-[var(--on-surface)] placeholder:text-[var(--on-surface-variant)] focus:outline-none disabled:cursor-not-allowed type-body-md';

  return (
    <div
      className={`flex flex-col gap-[var(--spacing-gutter-xs)] w-full ${className}`}
    >
      {label && (
        <label
          htmlFor={fieldId}
          className="text-[var(--on-surface)] type-label-md"
        >
          {label}
        </label>
      )}

      <div
        className={`flex items-center rounded-[var(--radius-default)] border px-3.5 py-2.5 motion-state ${getBoxStyles()}`}
      >
        {Icon && (
          <Icon
            aria-hidden="true"
            className="w-4 h-4 text-[var(--on-surface-variant)] mr-2.5 shrink-0"
          />
        )}

        {type === 'select' ? (
          <select
            id={fieldId}
            value={value ?? ''}
            onChange={onChange}
            disabled={disabled}
            aria-invalid={Boolean(error)}
            aria-describedby={describedById}
            className={`${controlClasses} cursor-pointer`}
            {...(props as React.SelectHTMLAttributes<HTMLSelectElement>)}
          >
            {options.map((opt) => (
              <option
                key={String(opt.value)}
                value={opt.value}
                disabled={Boolean(opt.disabled)}
              >
                {opt.label}
              </option>
            ))}
          </select>
        ) : (
          <input
            id={fieldId}
            type={type}
            value={value ?? ''}
            onChange={onChange}
            placeholder={placeholder}
            disabled={disabled}
            aria-invalid={Boolean(error)}
            aria-describedby={describedById}
            className={controlClasses}
            {...props}
          />
        )}
      </div>

      {error ? (
        <p
          id={describedById}
          role="alert"
          className="text-[var(--error)] type-label-sm"
        >
          {error}
        </p>
      ) : successText ? (
        <p id={describedById} className="text-[var(--success)] type-label-sm">
          {successText}
        </p>
      ) : helperText ? (
        <p
          id={describedById}
          className="text-[var(--on-surface-variant)] type-label-sm"
        >
          {helperText}
        </p>
      ) : null}
    </div>
  );
}
