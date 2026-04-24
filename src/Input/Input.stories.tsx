import type { Meta, StoryObj } from '@storybook/react-vite';
import { Input } from './Input';

const meta: Meta<typeof Input> = {
  title: 'Components/Input',
  component: Input,
  tags: ['autodocs'],
  argTypes: {
    variant: { control: 'select', options: ['default', 'error'] },
    label: { control: 'text' },
    helperText: { control: 'text' },
    placeholder: { control: 'text' },
    disabled: { control: 'boolean' },
  },
  args: {
    variant: 'default',
    label: 'Email address',
    placeholder: 'you@example.com',
    disabled: false,
  },
};

export default meta;
type Story = StoryObj<typeof Input>;

export const Default: Story = {};

export const WithHelper: Story = {
  name: 'With Helper Text',
  args: {
    label: 'Username',
    placeholder: 'john_doe',
    helperText: 'Must be 3–20 characters, letters and numbers only.',
  },
};

export const ErrorState: Story = {
  name: 'Error',
  args: {
    variant: 'error',
    label: 'Email address',
    placeholder: 'you@example.com',
    defaultValue: 'not-an-email',
    helperText: 'Please enter a valid email address.',
  },
};

export const Disabled: Story = {
  args: {
    label: 'Disabled input',
    defaultValue: 'Cannot edit',
    disabled: true,
  },
};

export const AllStates: Story = {
  name: 'All States',
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', maxWidth: 360 }}>
      <Input label="Default" placeholder="Placeholder text" />
      <Input label="With value" defaultValue="Some input value" />
      <Input label="Error" variant="error" defaultValue="bad input" helperText="This field has an error." />
      <Input label="Disabled" defaultValue="Read only value" disabled />
    </div>
  ),
};
