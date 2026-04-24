import React from 'react';
import styles from './SearchBox.module.css';

export interface SearchBoxProps {
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  placeholder?: string;
  disabled?: boolean;
  className?: string;
  id?: string;
}

export const SearchBox = React.forwardRef<HTMLInputElement, SearchBoxProps>(
  (
    {
      value,
      defaultValue,
      onChange,
      placeholder = 'Search bookmarks...',
      disabled,
      className,
      id,
    },
    ref
  ) => {
    return (
      <div className={[styles.wrapper, className].filter(Boolean).join(' ')}>
        <span className={styles.icon} aria-hidden="true">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <circle cx="7" cy="7" r="5" stroke="currentColor" strokeWidth="1.5" />
            <path d="M11 11l3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </span>
        <input
          ref={ref}
          id={id}
          type="search"
          className={styles.input}
          value={value}
          defaultValue={defaultValue}
          onChange={(e) => onChange?.(e.target.value)}
          placeholder={placeholder}
          disabled={disabled}
          aria-label={placeholder}
        />
      </div>
    );
  }
);

SearchBox.displayName = 'SearchBox';
