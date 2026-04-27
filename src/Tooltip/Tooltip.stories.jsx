import React from 'react';
import { Button } from '../Button/Button';
import { Tooltip, TooltipProvider } from './Tooltip';

const meta = {
  title: 'Components/Tooltip',
  component: Tooltip,
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <TooltipProvider>
        <div style={{ padding: '60px', display: 'flex', justifyContent: 'center' }}>
          <Story />
        </div>
      </TooltipProvider>
    ),
  ],
  argTypes: {
    content: { control: 'text' },
    side: { control: 'select', options: ['top', 'right', 'bottom', 'left'] },
    align: { control: 'select', options: ['start', 'center', 'end'] },
  },
  args: { content: 'Helpful tooltip text', side: 'top', align: 'center' },
};

export default meta;

export const Playground = {
  render: (args) => (
    <Tooltip {...args}>
      <Button variant="default-outline">Hover me</Button>
    </Tooltip>
  ),
};

export const AllSides = {
  name: 'All Sides',
  render: () => (
    <TooltipProvider>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, auto)', gap: '16px', placeItems: 'center', padding: '40px' }}>
        {['top', 'right', 'bottom', 'left'].map((side) => (
          <Tooltip key={side} content={`Side: ${side}`} side={side}>
            <Button variant="default-outline" size="sm">{side}</Button>
          </Tooltip>
        ))}
      </div>
    </TooltipProvider>
  ),
};

export const LongContent = {
  name: 'Long Content',
  render: () => (
    <Tooltip content="This tooltip has a longer description that wraps across multiple lines when it exceeds the max width.">
      <Button variant="ghost">Long tooltip</Button>
    </Tooltip>
  ),
};
