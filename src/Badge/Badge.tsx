import React from 'react';
import styles from './Badge.module.css';

export type BadgeColor = 'neutral' | 'red' | 'pink' | 'indigo' | 'green' | 'yellow' | 'blue';
export type BadgeVariant = 'solid' | 'outline';

export interface BadgeProps {
  color?: BadgeColor;
  variant?: BadgeVariant;
  children?: React.ReactNode;
  className?: string;
}

const classMap: Record<BadgeColor, Record<BadgeVariant, string>> = {
  neutral: { solid: styles.neutralSolid, outline: styles.neutralOutline },
  red:     { solid: styles.redSolid,     outline: styles.redOutline },
  pink:    { solid: styles.pinkSolid,    outline: styles.pinkOutline },
  indigo:  { solid: styles.indigoSolid,  outline: styles.indigoOutline },
  green:   { solid: styles.greenSolid,   outline: styles.greenOutline },
  yellow:  { solid: styles.yellowSolid,  outline: styles.yellowOutline },
  blue:    { solid: styles.blueSolid,    outline: styles.blueOutline },
};

export function Badge({ color = 'neutral', variant = 'solid', children, className }: BadgeProps) {
  return (
    <span className={[styles.badge, classMap[color][variant], className].filter(Boolean).join(' ')}>
      {children}
    </span>
  );
}
