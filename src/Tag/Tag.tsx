import React from 'react';
import styles from './Tag.module.css';

export interface TagProps extends React.HTMLAttributes<HTMLSpanElement> {
  dismissible?: boolean;
  onDismiss?: () => void;
}

export function Tag({ children, dismissible, onDismiss, onClick, className, ...props }: TagProps) {
  const handleKeyDown = (e: React.KeyboardEvent<HTMLSpanElement>) => {
    if (onClick && (e.key === 'Enter' || e.key === ' ')) {
      e.preventDefault();
      (e.currentTarget as HTMLElement).click();
    }
  };

  return (
    <span
      className={[styles.tag, onClick ? styles.clickable : '', className].filter(Boolean).join(' ')}
      onClick={onClick}
      onKeyDown={handleKeyDown}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      {...props}
    >
      {children}
      {dismissible && (
        <button
          type="button"
          className={styles.dismiss}
          onClick={(e) => {
            e.stopPropagation();
            onDismiss?.();
          }}
          aria-label="Remove"
        >
          <svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden="true">
            <path d="M1 1l8 8M9 1L1 9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </button>
      )}
    </span>
  );
}
