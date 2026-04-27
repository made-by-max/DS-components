import React from 'react';
import { SearchBox } from './SearchBox';

const meta = {
  title: 'Components/SearchBox',
  component: SearchBox,
  tags: ['autodocs'],
  argTypes: {
    placeholder: { control: 'text' },
    disabled: { control: 'boolean' },
  },
  args: { placeholder: 'Search…', disabled: false },
  decorators: [(Story) => <div style={{ maxWidth: 360 }}><Story /></div>],
};

export default meta;

export const Playground = {};

export const Disabled = { args: { disabled: true } };

export const CustomPlaceholder = {
  name: 'Custom Placeholder',
  args: { placeholder: 'Search components…' },
};
