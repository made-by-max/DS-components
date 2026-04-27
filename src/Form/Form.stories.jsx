import React from 'react';
import { Button } from '../Button/Button';
import { Input } from '../Input/Input';
import { Form, FormField, FormLabel, FormControl, FormMessage, FormSubmit } from './Form';

const meta = {
  title: 'Components/Form',
  component: Form,
  tags: ['autodocs'],
  decorators: [(Story) => <div style={{ maxWidth: 400 }}><Story /></div>],
};

export default meta;

export const BasicForm = {
  name: 'Basic Form',
  render: () => (
    <Form onSubmit={(e) => { e.preventDefault(); alert('Submitted!'); }}>
      <FormField name="email">
        <FormLabel>Email address</FormLabel>
        <FormControl>
          <Input type="email" placeholder="you@example.com" required />
        </FormControl>
        <FormMessage match="valueMissing">Email is required.</FormMessage>
        <FormMessage match="typeMismatch">Please enter a valid email.</FormMessage>
      </FormField>

      <FormField name="password">
        <FormLabel>Password</FormLabel>
        <FormControl>
          <Input type="password" placeholder="At least 8 characters" minLength={8} required />
        </FormControl>
        <FormMessage match="valueMissing">Password is required.</FormMessage>
        <FormMessage match="tooShort">Password must be at least 8 characters.</FormMessage>
      </FormField>

      <FormSubmit asChild>
        <Button type="submit">Sign in</Button>
      </FormSubmit>
    </Form>
  ),
};

export const SingleField = {
  name: 'Single Field',
  render: () => (
    <Form onSubmit={(e) => e.preventDefault()}>
      <FormField name="username">
        <FormLabel>Username</FormLabel>
        <FormControl>
          <Input placeholder="johndoe" required pattern="[a-z0-9]+" />
        </FormControl>
        <FormMessage match="valueMissing">Username is required.</FormMessage>
        <FormMessage match="patternMismatch">Lowercase letters and numbers only.</FormMessage>
      </FormField>
      <FormSubmit asChild>
        <Button>Check availability</Button>
      </FormSubmit>
    </Form>
  ),
};
