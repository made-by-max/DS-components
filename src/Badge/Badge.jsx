import React from 'react';
import styles from './Badge.module.css';

const classMap = {
  neutral: { solid: styles.neutralSolid, outline: styles.neutralOutline },
  red:     { solid: styles.redSolid,     outline: styles.redOutline },
  indigo:  { solid: styles.indigoSolid,  outline: styles.indigoOutline },
  green:   { solid: styles.greenSolid,   outline: styles.greenOutline },
  yellow:  { solid: styles.yellowSolid,  outline: styles.yellowOutline },
  blue:    { solid: styles.blueSolid,    outline: styles.blueOutline },
};

export function Badge({ color = 'neutral', variant = 'solid', children, className }) {
  return (
    <span className={[styles.badge, classMap[color][variant], className].filter(Boolean).join(' ')}>
      {children}
    </span>
  );
}
