import React from 'react';
import { Toggle } from './Toggle';

const VARIANTS = ['default', 'primary'];
const SIZES = ['sm', 'md', 'lg'];

const meta = {
  title: 'Components/Toggle',
  component: Toggle,
  tags: ['autodocs'],
  argTypes: {
    variant: { control: 'select', options: VARIANTS },
    size: { control: 'select', options: SIZES },
    disabled: { control: 'boolean' },
    defaultPressed: { control: 'boolean' },
    children: { control: 'text' },
  },
  args: {
    children: 'Bold',
    variant: 'default',
    size: 'md',
    disabled: false,
    defaultPressed: false,
    'aria-label': 'Toggle bold',
  },
};

export default meta;

export const Playground = {};

export const Pressed = { args: { defaultPressed: true, children: 'Active' } };

export const AllVariants = {
  name: 'All Variants',
  render: () => (
    <div style={{ display: 'flex', gap: '8px' }}>
      {VARIANTS.map((v) => (
        <Toggle key={v} variant={v} aria-label={v}>{v}</Toggle>
      ))}
    </div>
  ),
};

export const AllSizes = {
  name: 'All Sizes',
  render: () => (
    <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
      {SIZES.map((s) => (
        <Toggle key={s} size={s} aria-label={`size ${s}`}>Size {s}</Toggle>
      ))}
    </div>
  ),
};

export const IconToggle = {
  name: 'Icon Toggle',
  render: () => (
    <div style={{ display: 'flex', gap: '4px' }}>
      <Toggle aria-label="Bold" size="sm">
        <strong>B</strong>
      </Toggle>
      <Toggle aria-label="Italic" size="sm">
        <em>I</em>
      </Toggle>
      <Toggle aria-label="Underline" size="sm">
        <u>U</u>
      </Toggle>
    </div>
  ),
};
