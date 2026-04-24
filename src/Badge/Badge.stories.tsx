import type { Meta, StoryObj } from '@storybook/react-vite';
import { Badge } from './Badge';

const COLORS = ['neutral', 'red', 'pink', 'indigo', 'green', 'yellow', 'blue'] as const;
const VARIANTS = ['solid', 'outline'] as const;

const meta: Meta<typeof Badge> = {
  title: 'Components/Badge',
  component: Badge,
  tags: ['autodocs'],
  argTypes: {
    color: { control: 'select', options: COLORS },
    variant: { control: 'select', options: VARIANTS },
    children: { control: 'text' },
  },
  args: {
    children: 'Badge',
    color: 'indigo',
    variant: 'solid',
  },
};

export default meta;
type Story = StoryObj<typeof Badge>;

export const Playground: Story = {};

export const AllSolid: Story = {
  name: 'All Solid',
  render: () => (
    <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
      {COLORS.map((color) => (
        <Badge key={color} color={color} variant="solid">
          {color}
        </Badge>
      ))}
    </div>
  ),
};

export const AllOutline: Story = {
  name: 'All Outline',
  render: () => (
    <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
      {COLORS.map((color) => (
        <Badge key={color} color={color} variant="outline">
          {color}
        </Badge>
      ))}
    </div>
  ),
};

export const AllCombinations: Story = {
  name: 'All Combinations',
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
      {VARIANTS.map((variant) => (
        <div key={variant} style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', alignItems: 'center' }}>
          <span style={{ fontSize: '12px', color: '#666', width: 56, textAlign: 'right', marginRight: 4 }}>
            {variant}
          </span>
          {COLORS.map((color) => (
            <Badge key={color} color={color} variant={variant}>
              {color}
            </Badge>
          ))}
        </div>
      ))}
    </div>
  ),
};
