import React from 'react';
import * as RadixDropdownMenu from '@radix-ui/react-dropdown-menu';
import styles from './DropdownMenu.module.css';

const CheckIcon = () => (
  <svg width="10" height="8" viewBox="0 0 10 8" fill="none" aria-hidden="true">
    <path d="M1 4l3 3 5-6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const ChevronIcon = () => (
  <svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden="true">
    <path d="M3 4l2 2 2-2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export function DropdownMenu({ children, open, defaultOpen, onOpenChange, modal }) {
  return (
    <RadixDropdownMenu.Root open={open} defaultOpen={defaultOpen} onOpenChange={onOpenChange} modal={modal}>
      {children}
    </RadixDropdownMenu.Root>
  );
}

export function DropdownMenuTrigger({ children, asChild = true }) {
  return <RadixDropdownMenu.Trigger asChild={asChild}>{children}</RadixDropdownMenu.Trigger>;
}

export function DropdownMenuContent({ children, align = 'start', side = 'bottom', sideOffset = 4, className }) {
  return (
    <RadixDropdownMenu.Portal>
      <RadixDropdownMenu.Content
        className={[styles.content, className].filter(Boolean).join(' ')}
        align={align}
        side={side}
        sideOffset={sideOffset}
      >
        {children}
      </RadixDropdownMenu.Content>
    </RadixDropdownMenu.Portal>
  );
}

export function DropdownMenuItem({ children, onSelect, disabled, className }) {
  return (
    <RadixDropdownMenu.Item
      className={[styles.item, className].filter(Boolean).join(' ')}
      onSelect={onSelect}
      disabled={disabled}
    >
      {children}
    </RadixDropdownMenu.Item>
  );
}

export function DropdownMenuCheckboxItem({ children, checked, onCheckedChange, disabled, className }) {
  return (
    <RadixDropdownMenu.CheckboxItem
      className={[styles.item, styles.checkboxItem, className].filter(Boolean).join(' ')}
      checked={checked}
      onCheckedChange={onCheckedChange}
      disabled={disabled}
    >
      <RadixDropdownMenu.ItemIndicator className={styles.itemIndicator}>
        <CheckIcon />
      </RadixDropdownMenu.ItemIndicator>
      {children}
    </RadixDropdownMenu.CheckboxItem>
  );
}

export function DropdownMenuRadioGroup({ children, value, onValueChange }) {
  return (
    <RadixDropdownMenu.RadioGroup value={value} onValueChange={onValueChange}>
      {children}
    </RadixDropdownMenu.RadioGroup>
  );
}

export function DropdownMenuRadioItem({ children, value, disabled, className }) {
  return (
    <RadixDropdownMenu.RadioItem
      className={[styles.item, styles.radioItem, className].filter(Boolean).join(' ')}
      value={value}
      disabled={disabled}
    >
      <RadixDropdownMenu.ItemIndicator className={styles.itemIndicator}>
        <span className={styles.radioDot} />
      </RadixDropdownMenu.ItemIndicator>
      {children}
    </RadixDropdownMenu.RadioItem>
  );
}

export function DropdownMenuSub({ children }) {
  return <RadixDropdownMenu.Sub>{children}</RadixDropdownMenu.Sub>;
}

export function DropdownMenuSubTrigger({ children, className }) {
  return (
    <RadixDropdownMenu.SubTrigger className={[styles.item, styles.subTrigger, className].filter(Boolean).join(' ')}>
      {children}
      <span className={styles.subChevron}><ChevronIcon /></span>
    </RadixDropdownMenu.SubTrigger>
  );
}

export function DropdownMenuSubContent({ children, className }) {
  return (
    <RadixDropdownMenu.Portal>
      <RadixDropdownMenu.SubContent
        className={[styles.content, className].filter(Boolean).join(' ')}
        sideOffset={2}
        alignOffset={-4}
      >
        {children}
      </RadixDropdownMenu.SubContent>
    </RadixDropdownMenu.Portal>
  );
}

export function DropdownMenuLabel({ children, className }) {
  return (
    <RadixDropdownMenu.Label className={[styles.label, className].filter(Boolean).join(' ')}>
      {children}
    </RadixDropdownMenu.Label>
  );
}

export function DropdownMenuSeparator({ className }) {
  return <RadixDropdownMenu.Separator className={[styles.separator, className].filter(Boolean).join(' ')} />;
}
