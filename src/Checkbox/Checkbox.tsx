import React from 'react';
import * as RadixCheckbox from '@radix-ui/react-checkbox';
import styles from './Checkbox.module.css';

export type CheckboxVariant = 'primary' | 'secondary' | 'danger';

export interface CheckboxProps {
  variant?: CheckboxVariant;
  label?: string;
  checked?: boolean;
  defaultChecked?: boolean;
  onCheckedChange?: (checked: boolean | 'indeterminate') => void;
  disabled?: boolean;
  id?: string;
  name?: string;
  required?: boolean;
}

const variantClass: Record<CheckboxVariant, string> = {
  primary: styles.variantPrimary,
  secondary: styles.variantSecondary,
  danger: styles.variantDanger,
};

export function Checkbox({
  variant = 'primary',
  label,
  id,
  disabled,
  ...props
}: CheckboxProps) {
  const checkboxId = id ?? `checkbox-${Math.random().toString(36).slice(2, 8)}`;

  return (
    <div className={[styles.wrapper, variantClass[variant]].join(' ')}>
      <RadixCheckbox.Root
        className={styles.root}
        id={checkboxId}
        disabled={disabled}
        {...props}
      >
        <RadixCheckbox.Indicator className={styles.indicator}>
          <svg width="10" height="8" viewBox="0 0 10 8" fill="none" aria-hidden="true">
            <path
              d="M1 4l3 3 5-6"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </RadixCheckbox.Indicator>
      </RadixCheckbox.Root>
      {label && (
        <label
          htmlFor={checkboxId}
          className={[styles.label, disabled ? styles.labelDisabled : ''].filter(Boolean).join(' ')}
        >
          {label}
        </label>
      )}
    </div>
  );
}
