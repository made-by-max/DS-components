import React from 'react';
import styles from './Card.module.css';

const variantClass = {
  default: styles.variantDefault,
  primary: styles.variantPrimary,
  danger: styles.variantDanger,
};

export function Card({ variant = 'default', className, children, ...props }) {
  return (
    <div
      className={[styles.card, variantClass[variant], className].filter(Boolean).join(' ')}
      {...props}
    >
      {children}
    </div>
  );
}

export function CardHeader({ children, className }) {
  return (
    <div className={[styles.header, className].filter(Boolean).join(' ')}>
      {children}
    </div>
  );
}

export function CardBody({ children, className }) {
  return (
    <div className={[styles.body, className].filter(Boolean).join(' ')}>
      {children}
    </div>
  );
}

export function CardFooter({ children, className }) {
  return (
    <div className={[styles.footer, className].filter(Boolean).join(' ')}>
      {children}
    </div>
  );
}
