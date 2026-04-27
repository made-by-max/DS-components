import React from 'react';
import { Select } from './Select';

const OPTIONS = [
  { value: 'apple', label: 'Apple' },
  { value: 'banana', label: 'Banana' },
  { value: 'cherry', label: 'Cherry' },
  { value: 'durian', label: 'Durian', disabled: true },
  { value: 'elderberry', label: 'Elderberry' },
];

const GROUPS = [
  {
    label: 'Fruits',
    options: [
      { value: 'apple', label: 'Apple' },
      { value: 'banana', label: 'Banana' },
    ],
  },
  {
    label: 'Vegetables',
    options: [
      { value: 'carrot', label: 'Carrot' },
      { value: 'broccoli', label: 'Broccoli' },
    ],
  },
];

const meta = {
  title: 'Components/Select',
  component: Select,
  tags: ['autodocs'],
  argTypes: {
    label: { control: 'text' },
    placeholder: { control: 'text' },
    disabled: { control: 'boolean' },
  },
  args: {
    label: 'Favourite fruit',
    placeholder: 'Pick one…',
    disabled: false,
    options: OPTIONS,
  },
  decorators: [(Story) => <div style={{ maxWidth: 300 }}><Story /></div>],
};

export default meta;

export const Playground = {};

export const WithGroups = {
  name: 'With Groups',
  args: { options: undefined, groups: GROUPS, label: 'Food item' },
};

export const Disabled = {
  args: { disabled: true },
};

export const NoLabel = {
  name: 'No Label',
  args: { label: undefined, placeholder: 'Select a fruit…' },
};
