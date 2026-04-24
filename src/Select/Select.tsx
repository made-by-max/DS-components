import React from 'react';
import * as RadixSelect from '@radix-ui/react-select';
import styles from './Select.module.css';

export interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface SelectGroup {
  label: string;
  options: SelectOption[];
}

export interface SelectProps {
  options?: SelectOption[];
  groups?: SelectGroup[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  placeholder?: string;
  disabled?: boolean;
  label?: string;
  id?: string;
  required?: boolean;
}

const ChevronIcon = () => (
  <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
    <path d="M2 4l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const CheckIcon = () => (
  <svg width="12" height="10" viewBox="0 0 12 10" fill="none" aria-hidden="true">
    <path d="M1 5l4 4 6-8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export function Select({
  options,
  groups,
  value,
  defaultValue,
  onValueChange,
  placeholder = 'Select an option',
  disabled,
  label,
  id,
  required,
}: SelectProps) {
  const selectId = id ?? `select-${Math.random().toString(36).slice(2, 8)}`;

  const renderOptions = (opts: SelectOption[]) =>
    opts.map((opt) => (
      <RadixSelect.Item
        key={opt.value}
        value={opt.value}
        disabled={opt.disabled}
        className={styles.item}
      >
        <RadixSelect.ItemText>{opt.label}</RadixSelect.ItemText>
        <RadixSelect.ItemIndicator className={styles.itemIndicator}>
          <CheckIcon />
        </RadixSelect.ItemIndicator>
      </RadixSelect.Item>
    ));

  return (
    <div className={styles.wrapper}>
      {label && (
        <label htmlFor={selectId} className={styles.label}>
          {label}
        </label>
      )}
      <RadixSelect.Root
        value={value}
        defaultValue={defaultValue}
        onValueChange={onValueChange}
        disabled={disabled}
        required={required}
      >
        <RadixSelect.Trigger className={styles.trigger} id={selectId} aria-label={label ?? placeholder}>
          <RadixSelect.Value placeholder={placeholder} />
          <RadixSelect.Icon className={styles.triggerIcon}>
            <ChevronIcon />
          </RadixSelect.Icon>
        </RadixSelect.Trigger>

        <RadixSelect.Portal>
          <RadixSelect.Content className={styles.content} position="popper" sideOffset={4}>
            <RadixSelect.Viewport className={styles.viewport}>
              {groups
                ? groups.map((group) => (
                    <RadixSelect.Group key={group.label}>
                      <RadixSelect.Label className={styles.groupLabel}>{group.label}</RadixSelect.Label>
                      {renderOptions(group.options)}
                    </RadixSelect.Group>
                  ))
                : renderOptions(options ?? [])}
            </RadixSelect.Viewport>
          </RadixSelect.Content>
        </RadixSelect.Portal>
      </RadixSelect.Root>
    </div>
  );
}
