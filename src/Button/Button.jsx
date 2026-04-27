import React from 'react';
import { Slot } from '@radix-ui/react-slot';
import styles from './Button.module.css';

const variantClass = {
  primary: styles.primary,
  danger: styles.danger,
  default: styles.btnDefault,
  'default-outline': styles.defaultOutline,
  'primary-outline': styles.primaryOutline,
  link: styles.link,
  ghost: styles.ghost,
};

const sizeClass = {
  sm: styles.sm,
  md: styles.md,
  lg: styles.lg,
};

export const Button = React.forwardRef(
  ({ variant = 'primary', size = 'md', asChild = false, className, children, ...props }, ref) => {
    const Comp = asChild ? Slot : 'button';
    return (
      <Comp
        ref={ref}
        className={[styles.button, variantClass[variant], sizeClass[size], className]
          .filter(Boolean)
          .join(' ')}
        {...props}
      >
        {children}
      </Comp>
    );
  }
);

Button.displayName = 'Button';
