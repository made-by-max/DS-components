import React from 'react';
import * as RadixToggle from '@radix-ui/react-toggle';
import styles from './Toggle.module.css';

export function Toggle({ pressed, defaultPressed, onPressedChange, disabled, variant = 'default', size = 'md', children, className, 'aria-label': ariaLabel }) {
  return (
    <RadixToggle.Root
      pressed={pressed}
      defaultPressed={defaultPressed}
      onPressedChange={onPressedChange}
      disabled={disabled}
      aria-label={ariaLabel}
      className={[
        styles.toggle,
        styles[variant],
        styles[size],
        className,
      ].filter(Boolean).join(' ')}
    >
      {children}
    </RadixToggle.Root>
  );
}
