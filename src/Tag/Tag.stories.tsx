import React, { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Tag } from './Tag';

const meta: Meta<typeof Tag> = {
  title: 'Components/Tag',
  component: Tag,
  tags: ['autodocs'],
  argTypes: {
    dismissible: { control: 'boolean' },
    children: { control: 'text' },
  },
  args: {
    children: 'Design System',
    dismissible: false,
  },
};

export default meta;
type Story = StoryObj<typeof Tag>;

export const Default: Story = {};

export const Dismissible: Story = {
  render: () => {
    const [tags, setTags] = useState(['React', 'TypeScript', 'Design System', 'Radix UI', 'CSS Modules']);
    return (
      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
        {tags.map((tag) => (
          <Tag key={tag} dismissible onDismiss={() => setTags((t) => t.filter((x) => x !== tag))}>
            {tag}
          </Tag>
        ))}
      </div>
    );
  },
};

export const Clickable: Story = {
  render: () => {
    const [active, setActive] = useState<string | null>(null);
    const tags = ['All', 'Articles', 'Videos', 'Tutorials', 'Tools'];
    return (
      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
        {tags.map((tag) => (
          <Tag key={tag} onClick={() => setActive(tag)} style={{ opacity: active && active !== tag ? 0.5 : 1 }}>
            {tag}
          </Tag>
        ))}
      </div>
    );
  },
};

export const Group: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', maxWidth: 400 }}>
      {['react', 'typescript', 'css-modules', 'vite', 'storybook', 'radix-ui', 'design-tokens'].map(
        (tag) => <Tag key={tag}>{tag}</Tag>
      )}
    </div>
  ),
};
