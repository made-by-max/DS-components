import React from 'react';
import { Input } from './Input';

const meta = {
  title: 'Components/Input',
  component: Input,
  tags: ['autodocs'],
  argTypes: {
    variant: { control: 'select', options: ['default', 'error'] },
    label: { control: 'text' },
    helperText: { control: 'text' },
    placeholder: { control: 'text' },
    disabled: { control: 'boolean' },
  },
  args: {
    label: 'Email address',
    placeholder: 'you@example.com',
    variant: 'default',
    disabled: false,
  },
};

export default meta;

export const Playground = {};

export const WithHelper = {
  name: 'With Helper Text',
  args: { helperText: "We'll never share your email." },
};

export const ErrorState = {
  name: 'Error',
  args: {
    variant: 'error',
    label: 'Email address',
    helperText: 'Please enter a valid email.',
    defaultValue: 'bad-email',
  },
};

export const Disabled = {
  args: { disabled: true, defaultValue: 'disabled@example.com' },
};

export const AllStates = {
  name: 'All States',
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', maxWidth: 360 }}>
      <Input label="Default" placeholder="Placeholder text" />
      <Input label="With value" defaultValue="Filled value" />
      <Input label="With helper" helperText="Helpful hint below." placeholder="..." />
      <Input label="Error" variant="error" defaultValue="invalid" helperText="This field has an error." />
      <Input label="Disabled" disabled defaultValue="Can't touch this" />
    </div>
  ),
};
