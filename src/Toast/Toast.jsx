import React from 'react';
import * as RadixToast from '@radix-ui/react-toast';
import styles from './Toast.module.css';

const CloseIcon = () => (
  <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
    <path d="M1 1l10 10M11 1L1 11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

export function ToastProvider({ children, duration = 5000, swipeDirection = 'right' }) {
  return (
    <RadixToast.Provider duration={duration} swipeDirection={swipeDirection}>
      {children}
      <ToastViewport />
    </RadixToast.Provider>
  );
}

export function ToastViewport({ className }) {
  return (
    <RadixToast.Viewport className={[styles.viewport, className].filter(Boolean).join(' ')} />
  );
}

export function Toast({ open, defaultOpen, onOpenChange, variant = 'default', title, description, action, actionLabel = 'Action', className }) {
  return (
    <RadixToast.Root
      className={[styles.toast, styles[variant], className].filter(Boolean).join(' ')}
      open={open}
      defaultOpen={defaultOpen}
      onOpenChange={onOpenChange}
    >
      <div className={styles.body}>
        {title && <RadixToast.Title className={styles.title}>{title}</RadixToast.Title>}
        {description && (
          <RadixToast.Description className={styles.description}>{description}</RadixToast.Description>
        )}
      </div>
      {action && (
        <RadixToast.Action className={styles.action} altText={actionLabel} asChild>
          {action}
        </RadixToast.Action>
      )}
      <RadixToast.Close className={styles.close} aria-label="Dismiss">
        <CloseIcon />
      </RadixToast.Close>
    </RadixToast.Root>
  );
}
