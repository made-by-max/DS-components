import React from 'react';
import { Card, CardHeader, CardBody, CardFooter } from './Card';

const VARIANTS = ['default', 'primary', 'danger'];

const meta = {
  title: 'Components/Card',
  component: Card,
  tags: ['autodocs'],
  argTypes: {
    variant: { control: 'select', options: VARIANTS },
  },
  args: { variant: 'default' },
};

export default meta;

export const Playground = {
  render: (args) => (
    <Card {...args} style={{ width: 320 }}>
      <CardHeader>Card Title</CardHeader>
      <CardBody>This is the card body content. It can contain any content.</CardBody>
      <CardFooter>Footer text</CardFooter>
    </Card>
  ),
};

export const AllVariants = {
  name: 'All Variants',
  render: () => (
    <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', alignItems: 'flex-start' }}>
      {VARIANTS.map((v) => (
        <Card key={v} variant={v} style={{ width: 280 }}>
          <CardHeader>{v} card</CardHeader>
          <CardBody>Card body content for the {v} variant.</CardBody>
          <CardFooter>Card footer</CardFooter>
        </Card>
      ))}
    </div>
  ),
};

export const BodyOnly = {
  name: 'Body Only',
  render: () => (
    <Card style={{ width: 320 }}>
      <CardBody>A card with just a body section and no header or footer.</CardBody>
    </Card>
  ),
};
