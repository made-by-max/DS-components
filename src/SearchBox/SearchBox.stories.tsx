import React, { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { SearchBox } from './SearchBox';

const meta: Meta<typeof SearchBox> = {
  title: 'Components/SearchBox',
  component: SearchBox,
  tags: ['autodocs'],
  argTypes: {
    placeholder: { control: 'text' },
    disabled: { control: 'boolean' },
  },
  args: {
    placeholder: 'Search bookmarks...',
    disabled: false,
  },
};

export default meta;
type Story = StoryObj<typeof SearchBox>;

export const Default: Story = {};

export const Controlled: Story = {
  render: () => {
    const [value, setValue] = useState('');
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', maxWidth: 360 }}>
        <SearchBox value={value} onChange={setValue} placeholder="Search bookmarks..." />
        {value && <p style={{ margin: 0, fontSize: '12px', color: '#666' }}>Query: "{value}"</p>}
      </div>
    );
  },
};

export const CustomPlaceholder: Story = {
  args: { placeholder: 'Search components...' },
};

export const Disabled: Story = {
  args: { disabled: true, defaultValue: 'cannot search' },
};

export const Sizes: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', maxWidth: 480 }}>
      <SearchBox placeholder="Search bookmarks..." />
      <div style={{ maxWidth: 280 }}>
        <SearchBox placeholder="Search bookmarks..." />
      </div>
    </div>
  ),
};
