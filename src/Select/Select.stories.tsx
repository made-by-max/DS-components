import React, { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Select } from './Select';

const FRUIT_OPTIONS = [
  { value: 'apple', label: 'Apple' },
  { value: 'banana', label: 'Banana' },
  { value: 'blueberry', label: 'Blueberry' },
  { value: 'grapes', label: 'Grapes' },
  { value: 'pineapple', label: 'Pineapple' },
];

const GROUPED_OPTIONS = [
  {
    label: 'Fruits',
    options: [
      { value: 'apple', label: 'Apple' },
      { value: 'banana', label: 'Banana' },
      { value: 'blueberry', label: 'Blueberry' },
    ],
  },
  {
    label: 'Vegetables',
    options: [
      { value: 'carrot', label: 'Carrot' },
      { value: 'broccoli', label: 'Broccoli' },
      { value: 'spinach', label: 'Spinach', disabled: true },
    ],
  },
];

const meta: Meta<typeof Select> = {
  title: 'Components/Select',
  component: Select,
  tags: ['autodocs'],
  argTypes: {
    placeholder: { control: 'text' },
    disabled: { control: 'boolean' },
    label: { control: 'text' },
  },
  args: {
    options: FRUIT_OPTIONS,
    placeholder: 'Select a fruit',
    label: 'Favourite fruit',
    disabled: false,
  },
  decorators: [(Story) => <div style={{ maxWidth: 360 }}><Story /></div>],
};

export default meta;
type Story = StoryObj<typeof Select>;

export const Default: Story = {};

export const Controlled: Story = {
  render: () => {
    const [value, setValue] = useState('');
    return (
      <div style={{ maxWidth: 360, display: 'flex', flexDirection: 'column', gap: 8 }}>
        <Select
          label="Favourite fruit"
          options={FRUIT_OPTIONS}
          value={value}
          onValueChange={setValue}
          placeholder="Select a fruit"
        />
        {value && <p style={{ margin: 0, fontSize: 12, color: '#666' }}>Selected: {value}</p>}
      </div>
    );
  },
};

export const WithGroups: Story = {
  name: 'Grouped Options',
  render: () => (
    <div style={{ maxWidth: 360 }}>
      <Select label="Pick an item" groups={GROUPED_OPTIONS} placeholder="Select..." />
    </div>
  ),
};

export const Disabled: Story = {
  args: { disabled: true, defaultValue: 'apple' },
};

export const NoLabel: Story = {
  name: 'No Label',
  args: { label: undefined, placeholder: 'Select a fruit' },
};
