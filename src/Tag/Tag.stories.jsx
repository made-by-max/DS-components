import React from 'react';
import { useState } from 'react';
import { Tag } from './Tag';

const meta = {
  title: 'Components/Tag',
  component: Tag,
  tags: ['autodocs'],
  argTypes: {
    dismissible: { control: 'boolean' },
    children: { control: 'text' },
  },
  args: { children: 'Design system', dismissible: false },
};

export default meta;

export const Playground = {};

export const Dismissible = {
  render: () => {
    const [tags, setTags] = useState(['React', 'TypeScript', 'CSS', 'Design Tokens']);
    return (
      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
        {tags.map((t) => (
          <Tag key={t} dismissible onDismiss={() => setTags((prev) => prev.filter((x) => x !== t))}>
            {t}
          </Tag>
        ))}
      </div>
    );
  },
};

export const Clickable = {
  name: 'Clickable',
  render: () => (
    <div style={{ display: 'flex', gap: '8px' }}>
      {['React', 'Vue', 'Svelte'].map((t) => (
        <Tag key={t} onClick={() => alert(`Clicked: ${t}`)}>{t}</Tag>
      ))}
    </div>
  ),
};

export const AllVariants = {
  name: 'All Variants',
  render: () => (
    <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
      <Tag>Static</Tag>
      <Tag onClick={() => {}}>Clickable</Tag>
      <Tag dismissible onDismiss={() => {}}>Dismissible</Tag>
      <Tag dismissible onClick={() => {}}>Both</Tag>
    </div>
  ),
};
