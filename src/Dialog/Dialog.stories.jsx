import React from 'react';
import { Button } from '../Button/Button';
import { Dialog } from './Dialog';

const meta = {
  title: 'Components/Dialog',
  component: Dialog,
  tags: ['autodocs'],
  argTypes: {
    title: { control: 'text' },
    description: { control: 'text' },
  },
  args: {
    title: 'Confirm action',
    description: 'Are you sure you want to proceed? This action cannot be undone.',
  },
};

export default meta;

export const Playground = {
  render: (args) => (
    <Dialog {...args} trigger={<Button>Open Dialog</Button>}>
      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '8px' }}>
        <Button variant="default-outline">Cancel</Button>
        <Button variant="danger">Delete</Button>
      </div>
    </Dialog>
  ),
};

export const WithActions = {
  name: 'With Form Actions',
  render: () => (
    <Dialog
      title="Edit profile"
      description="Make changes to your profile below."
      trigger={<Button variant="primary-outline">Edit Profile</Button>}
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '16px' }}>
        <input placeholder="Name" style={{ padding: '8px', border: '1px solid #ccc', borderRadius: '6px' }} />
        <input placeholder="Email" style={{ padding: '8px', border: '1px solid #ccc', borderRadius: '6px' }} />
      </div>
      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '8px' }}>
        <Button variant="ghost">Cancel</Button>
        <Button>Save changes</Button>
      </div>
    </Dialog>
  ),
};
