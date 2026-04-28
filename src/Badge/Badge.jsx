import React from 'react';
import styles from './Badge.module.css';

const classMap = {
  neutral:     { solid: styles.neutralSolid,     outline: styles.neutralOutline },
  danger:      { solid: styles.dangerSolid,      outline: styles.dangerOutline },
  brand:       { solid: styles.brandSolid,       outline: styles.brandOutline },
  success:     { solid: styles.successSolid,     outline: styles.successOutline },
  warning:     { solid: styles.warningSolid,     outline: styles.warningOutline },
  information: { solid: styles.informationSolid, outline: styles.informationOutline },
};

export function Badge({ color = 'neutral', variant = 'solid', children, className }) {
  return (
    <span className={[styles.badge, classMap[color][variant], className].filter(Boolean).join(' ')}>
      {children}
    </span>
  );
}
