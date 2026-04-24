import React, { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Dialog } from './Dialog';
import { Button } from '../Button/Button';
import { Input } from '../Input/Input';

const meta: Meta<typeof Dialog> = {
  title: 'Components/Dialog',
  component: Dialog,
  tags: ['autodocs'],
  argTypes: {
    title: { control: 'text' },
    description: { control: 'text' },
  },
  parameters: {
    layout: 'centered',
  },
};

export default meta;
type Story = StoryObj<typeof Dialog>;

export const Default: Story = {
  render: () => (
    <Dialog
      title="Confirm action"
      description="Are you sure you want to proceed? This action cannot be undone."
      trigger={<Button variant="primary">Open dialog</Button>}
    >
      <div style={{ display: 'flex', gap: '8px', justifyContent: 'flex-end', marginTop: '8px' }}>
        <Button variant="default-outline">Cancel</Button>
        <Button variant="primary">Confirm</Button>
      </div>
    </Dialog>
  ),
};

export const WithForm: Story = {
  name: 'With Form',
  render: () => (
    <Dialog
      title="Edit profile"
      description="Update your profile information below."
      trigger={<Button variant="default-outline">Edit profile</Button>}
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <Input label="Display name" placeholder="John Doe" />
        <Input label="Email" placeholder="john@example.com" type="email" />
        <div style={{ display: 'flex', gap: '8px', justifyContent: 'flex-end', marginTop: '4px' }}>
          <Button variant="ghost">Cancel</Button>
          <Button variant="primary">Save changes</Button>
        </div>
      </div>
    </Dialog>
  ),
};

export const Destructive: Story = {
  render: () => (
    <Dialog
      title="Delete bookmark"
      description="This will permanently delete your bookmark. You cannot undo this action."
      trigger={<Button variant="danger">Delete</Button>}
    >
      <div style={{ display: 'flex', gap: '8px', justifyContent: 'flex-end', marginTop: '8px' }}>
        <Button variant="default-outline">Cancel</Button>
        <Button variant="danger">Yes, delete</Button>
      </div>
    </Dialog>
  ),
};

export const Controlled: Story = {
  render: () => {
    const [open, setOpen] = useState(false);
    return (
      <div style={{ display: 'flex', gap: '8px' }}>
        <Button variant="primary" onClick={() => setOpen(true)}>Open</Button>
        <Dialog
          open={open}
          onOpenChange={setOpen}
          title="Controlled dialog"
          description="This dialog is controlled externally via state."
        >
          <Button variant="default-outline" onClick={() => setOpen(false)}>Close me</Button>
        </Dialog>
      </div>
    );
  },
};
