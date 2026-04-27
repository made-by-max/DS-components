import React from 'react';
import * as RadixNavigationMenu from '@radix-ui/react-navigation-menu';
import styles from './NavigationMenu.module.css';

const ChevronIcon = () => (
  <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true" className={styles.chevron}>
    <path d="M2 4l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export function NavigationMenu({ children, className }) {
  return (
    <RadixNavigationMenu.Root className={[styles.root, className].filter(Boolean).join(' ')}>
      <RadixNavigationMenu.List className={styles.list}>
        {children}
      </RadixNavigationMenu.List>
      <div className={styles.viewportWrapper}>
        <RadixNavigationMenu.Viewport className={styles.viewport} />
      </div>
    </RadixNavigationMenu.Root>
  );
}

export function NavigationMenuItem({ children }) {
  return <RadixNavigationMenu.Item>{children}</RadixNavigationMenu.Item>;
}

export function NavigationMenuTrigger({ children, className }) {
  return (
    <RadixNavigationMenu.Trigger className={[styles.trigger, className].filter(Boolean).join(' ')}>
      {children}
      <ChevronIcon />
    </RadixNavigationMenu.Trigger>
  );
}

export function NavigationMenuContent({ children, className }) {
  return (
    <RadixNavigationMenu.Content className={[styles.content, className].filter(Boolean).join(' ')}>
      {children}
    </RadixNavigationMenu.Content>
  );
}

export function NavigationMenuLink({ children, href, asChild, className, ...props }) {
  return (
    <RadixNavigationMenu.Link
      asChild={asChild}
      href={href}
      className={[styles.link, className].filter(Boolean).join(' ')}
      {...props}
    >
      {children}
    </RadixNavigationMenu.Link>
  );
}
