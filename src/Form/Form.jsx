import React from 'react';
import * as RadixForm from '@radix-ui/react-form';
import styles from './Form.module.css';

export function Form({ children, onSubmit, className }) {
  return (
    <RadixForm.Root className={[styles.root, className].filter(Boolean).join(' ')} onSubmit={onSubmit}>
      {children}
    </RadixForm.Root>
  );
}

export function FormField({ name, children, className }) {
  return (
    <RadixForm.Field name={name} className={[styles.field, className].filter(Boolean).join(' ')}>
      {children}
    </RadixForm.Field>
  );
}

export function FormLabel({ children, className }) {
  return (
    <RadixForm.Label className={[styles.label, className].filter(Boolean).join(' ')}>
      {children}
    </RadixForm.Label>
  );
}

export function FormControl({ children }) {
  return <RadixForm.Control asChild>{children}</RadixForm.Control>;
}

export function FormMessage({ children, match, className }) {
  return (
    <RadixForm.Message
      className={[styles.message, className].filter(Boolean).join(' ')}
      match={match}
    >
      {children}
    </RadixForm.Message>
  );
}

export function FormSubmit({ children, asChild, className }) {
  return (
    <RadixForm.Submit asChild={asChild} className={[styles.submit, className].filter(Boolean).join(' ')}>
      {children}
    </RadixForm.Submit>
  );
}
