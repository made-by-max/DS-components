import React from 'react';
import { Checkbox } from './Checkbox';

const VARIANTS = ['primary', 'neutral', 'danger'];

const meta = {
  title: 'Components/Checkbox',
  component: Checkbox,
  tags: ['autodocs'],
  argTypes: {
    variant: { control: 'select', options: VARIANTS },
    label: { control: 'text' },
    disabled: { control: 'boolean' },
    defaultChecked: { control: 'boolean' },
  },
  args: {
    label: 'Accept terms and conditions',
    variant: 'primary',
    disabled: false,
    defaultChecked: false,
  },
};

export default meta;

export const Playground = {};

export const AllVariants = {
  name: 'All Variants',
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
      {VARIANTS.map((v) => (
        <Checkbox key={v} variant={v} label={`${v} checkbox`} defaultChecked />
      ))}
    </div>
  ),
};

export const States = {
  name: 'States',
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
      <Checkbox label="Unchecked" />
      <Checkbox label="Checked" defaultChecked />
      <Checkbox label="Disabled unchecked" disabled />
      <Checkbox label="Disabled checked" disabled defaultChecked />
    </div>
  ),
};

export const AllVariantsAndStates = {
  name: 'All Variants & States',
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      {VARIANTS.map((variant) => (
        <div key={variant} style={{ display: 'flex', gap: '24px' }}>
          <Checkbox variant={variant} label="Unchecked" />
          <Checkbox variant={variant} label="Checked" defaultChecked />
          <Checkbox variant={variant} label="Disabled" disabled />
        </div>
      ))}
    </div>
  ),
};
