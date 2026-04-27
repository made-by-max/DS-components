import React from 'react';
import { Switch } from './Switch';

const meta = {
  title: 'Components/Switch',
  component: Switch,
  tags: ['autodocs'],
  argTypes: {
    label: { control: 'text' },
    disabled: { control: 'boolean' },
    defaultChecked: { control: 'boolean' },
  },
  args: { label: 'Enable notifications', disabled: false, defaultChecked: false },
};

export default meta;

export const Playground = {};

export const Checked = { args: { defaultChecked: true, label: 'Enabled' } };

export const Disabled = { args: { disabled: true, label: 'Disabled off' } };

export const DisabledChecked = {
  name: 'Disabled + Checked',
  args: { disabled: true, defaultChecked: true, label: 'Disabled on' },
};

export const AllStates = {
  name: 'All States',
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
      <Switch label="Off" />
      <Switch label="On" defaultChecked />
      <Switch label="Disabled off" disabled />
      <Switch label="Disabled on" disabled defaultChecked />
    </div>
  ),
};
