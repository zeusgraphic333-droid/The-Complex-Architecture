import React from 'react';

interface InputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'> {
  label: string;
  error?: string;
  hint?: string;
  size?: 'sm' | 'md';
}

export function Input({
  label,
  error,
  hint,
  size = 'md',
  id,
  style,
  ...props
}: InputProps) {
  const inputId = id || `input-${label.toLowerCase().replace(/\s+/g, '-')}`;
  const [focused, setFocused] = React.useState(false);
  const hasValue = Boolean(props.value || props.defaultValue);

  return (
    <div style={{ position: 'relative', ...style }}>
      <div
        style={{
          position: 'relative',
          borderRadius: 'var(--radius-md)',
          border: `1px solid ${error ? 'var(--color-danger)' : focused ? 'var(--color-accent)' : 'var(--color-border)'}`,
          backgroundColor: 'var(--color-bg)',
          transition: 'all var(--transition-base)',
          boxShadow: focused ? `0 0 0 3px ${error ? 'rgba(220,38,38,0.1)' : 'rgba(37,99,235,0.1)'}` : 'none',
        }}
      >
        <input
          {...props}
          id={inputId}
          onFocus={(e) => {
            setFocused(true);
            props.onFocus?.(e);
          }}
          onBlur={(e) => {
            setFocused(false);
            props.onBlur?.(e);
          }}
          style={{
            width: '100%',
            padding: size === 'sm' ? '20px 12px 6px' : '24px 16px 8px',
            fontSize: size === 'sm' ? 'var(--font-size-sm)' : 'var(--font-size-base)',
            fontFamily: 'var(--font-family)',
            color: 'var(--color-text-primary)',
            backgroundColor: 'transparent',
            border: 'none',
            outline: 'none',
            lineHeight: 'var(--line-height-normal)',
          }}
          placeholder=" "
          aria-describedby={error ? `${inputId}-error` : hint ? `${inputId}-hint` : undefined}
          aria-invalid={Boolean(error)}
        />
        <label
          htmlFor={inputId}
          style={{
            position: 'absolute',
            left: size === 'sm' ? '12px' : '16px',
            top: focused || hasValue ? '6px' : '50%',
            transform: focused || hasValue ? 'none' : 'translateY(-50%)',
            fontSize: focused || hasValue ? 'var(--font-size-xs)' : 'var(--font-size-base)',
            fontWeight: focused || hasValue ? 'var(--font-weight-medium)' as never : 'var(--font-weight-regular)' as never,
            color: error
              ? 'var(--color-danger)'
              : focused
                ? 'var(--color-accent)'
                : 'var(--color-text-tertiary)',
            transition: 'all var(--transition-fast)',
            pointerEvents: 'none',
            letterSpacing: focused || hasValue ? '0.02em' : 'normal',
          }}
        >
          {label}
        </label>
      </div>

      {error && (
        <p
          id={`${inputId}-error`}
          role="alert"
          style={{
            marginTop: 'var(--space-1)',
            fontSize: 'var(--font-size-xs)',
            color: 'var(--color-danger)',
          }}
        >
          {error}
        </p>
      )}

      {hint && !error && (
        <p
          id={`${inputId}-hint`}
          style={{
            marginTop: 'var(--space-1)',
            fontSize: 'var(--font-size-xs)',
            color: 'var(--color-text-tertiary)',
          }}
        >
          {hint}
        </p>
      )}
    </div>
  );
}
