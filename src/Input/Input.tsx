import React from 'react';
import styles from './Input.module.css';

export type InputVariant = 'default' | 'error';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  variant?: InputVariant;
  label?: string;
  helperText?: string;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ variant = 'default', label, helperText, id, className, ...props }, ref) => {
    const inputId = id ?? `input-${Math.random().toString(36).slice(2, 8)}`;

    return (
      <div className={styles.wrapper}>
        {label && (
          <label htmlFor={inputId} className={styles.label}>
            {label}
          </label>
        )}
        <input
          ref={ref}
          id={inputId}
          className={[
            styles.input,
            variant === 'error' ? styles.error : styles.variantDefault,
            className,
          ]
            .filter(Boolean)
            .join(' ')}
          {...props}
        />
        {helperText && (
          <span className={[styles.helper, variant === 'error' ? styles.helperError : ''].filter(Boolean).join(' ')}>
            {helperText}
          </span>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';
