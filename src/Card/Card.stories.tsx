import type { Meta, StoryObj } from '@storybook/react-vite';
import { Card, CardHeader, CardBody, CardFooter } from './Card';

const VARIANTS = ['default', 'primary', 'secondary', 'danger'] as const;

const meta: Meta<typeof Card> = {
  title: 'Components/Card',
  component: Card,
  tags: ['autodocs'],
  argTypes: {
    variant: { control: 'select', options: VARIANTS },
  },
};

export default meta;
type Story = StoryObj<typeof Card>;

export const Default: Story = {
  render: (args) => (
    <Card {...args} style={{ width: 360 }}>
      <CardHeader>Card Title</CardHeader>
      <CardBody>
        This is the card body. It grows to fill available space and holds the main content.
      </CardBody>
      <CardFooter>Footer action or metadata</CardFooter>
    </Card>
  ),
  args: { variant: 'default' },
};

export const AllVariants: Story = {
  name: 'All Variants',
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '16px', maxWidth: 800 }}>
      {VARIANTS.map((variant) => (
        <Card key={variant} variant={variant}>
          <CardHeader>Card — {variant}</CardHeader>
          <CardBody>
            Body content for the {variant} card variant. Flexbox layout with header border-bottom
            and footer border-top.
          </CardBody>
          <CardFooter>Footer</CardFooter>
        </Card>
      ))}
    </div>
  ),
};

export const HeaderOnly: Story = {
  name: 'Header + Body',
  render: () => (
    <Card style={{ width: 360 }}>
      <CardHeader>Header without footer</CardHeader>
      <CardBody>A card with just a header and body section, no footer.</CardBody>
    </Card>
  ),
};

export const BodyOnly: Story = {
  name: 'Body Only',
  render: () => (
    <Card style={{ width: 360 }}>
      <CardBody>A minimal card with no header or footer.</CardBody>
    </Card>
  ),
};
