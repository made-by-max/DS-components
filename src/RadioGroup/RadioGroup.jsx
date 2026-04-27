import React from 'react';
import * as RadixRadioGroup from '@radix-ui/react-radio-group';
import styles from './RadioGroup.module.css';

export function RadioGroup({ value, defaultValue, onValueChange, disabled, name, required, children, label, className }) {
  return (
    <div className={[styles.fieldset, className].filter(Boolean).join(' ')}>
      {label && <div className={styles.legend}>{label}</div>}
      <RadixRadioGroup.Root
        className={styles.root}
        value={value}
        defaultValue={defaultValue}
        onValueChange={onValueChange}
        disabled={disabled}
        name={name}
        required={required}
      >
        {children}
      </RadixRadioGroup.Root>
    </div>
  );
}

export function RadioItem({ value, label, disabled, id }) {
  const itemId = id ?? `radio-${Math.random().toString(36).slice(2, 8)}`;
  return (
    <div className={styles.item}>
      <RadixRadioGroup.Item
        className={styles.radio}
        value={value}
        id={itemId}
        disabled={disabled}
      >
        <RadixRadioGroup.Indicator className={styles.indicator} />
      </RadixRadioGroup.Item>
      {label && (
        <label
          htmlFor={itemId}
          className={[styles.label, disabled ? styles.labelDisabled : ''].filter(Boolean).join(' ')}
        >
          {label}
        </label>
      )}
    </div>
  );
}
