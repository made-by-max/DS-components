import React from 'react';
import * as RadixSwitch from '@radix-ui/react-switch';
import styles from './Switch.module.css';

export function Switch({ checked, defaultChecked, onCheckedChange, disabled, label, id, required }) {
  const switchId = id ?? `switch-${Math.random().toString(36).slice(2, 8)}`;

  return (
    <div className={styles.wrapper}>
      <RadixSwitch.Root
        className={styles.root}
        id={switchId}
        checked={checked}
        defaultChecked={defaultChecked}
        onCheckedChange={onCheckedChange}
        disabled={disabled}
        required={required}
      >
        <RadixSwitch.Thumb className={styles.thumb} />
      </RadixSwitch.Root>
      {label && (
        <label
          htmlFor={switchId}
          className={[styles.label, disabled ? styles.labelDisabled : ''].filter(Boolean).join(' ')}
        >
          {label}
        </label>
      )}
    </div>
  );
}
