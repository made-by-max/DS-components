import React from 'react';
import { RadioGroup, RadioItem } from './RadioGroup';

const meta = {
  title: 'Components/RadioGroup',
  component: RadioGroup,
  tags: ['autodocs'],
  argTypes: {
    label: { control: 'text' },
    disabled: { control: 'boolean' },
  },
  args: { label: 'Notification preference', disabled: false },
};

export default meta;

export const Playground = {
  render: (args) => (
    <RadioGroup {...args} defaultValue="email">
      <RadioItem value="email" label="Email" />
      <RadioItem value="sms" label="SMS" />
      <RadioItem value="push" label="Push notification" />
    </RadioGroup>
  ),
};

export const WithDisabledItem = {
  name: 'With Disabled Item',
  render: () => (
    <RadioGroup label="Plan" defaultValue="pro">
      <RadioItem value="free" label="Free" />
      <RadioItem value="pro" label="Pro" />
      <RadioItem value="enterprise" label="Enterprise (unavailable)" disabled />
    </RadioGroup>
  ),
};

export const GroupDisabled = {
  name: 'Group Disabled',
  render: () => (
    <RadioGroup label="Status" defaultValue="active" disabled>
      <RadioItem value="active" label="Active" />
      <RadioItem value="inactive" label="Inactive" />
    </RadioGroup>
  ),
};
