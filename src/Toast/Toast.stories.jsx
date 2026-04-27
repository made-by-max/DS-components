import React from 'react';
import { useState } from 'react';
import { Button } from '../Button/Button';
import { Toast, ToastProvider } from './Toast';

const VARIANTS = ['default', 'success', 'danger', 'warning', 'information'];

const meta = {
  title: 'Components/Toast',
  component: Toast,
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <ToastProvider>
        <div style={{ padding: '24px', minHeight: 200 }}>
          <Story />
        </div>
      </ToastProvider>
    ),
  ],
};

export default meta;

export const Playground = {
  render: () => {
    const [open, setOpen] = useState(false);
    return (
      <>
        <Button onClick={() => setOpen(true)}>Show toast</Button>
        <Toast
          open={open}
          onOpenChange={setOpen}
          title="Changes saved"
          description="Your profile has been updated successfully."
        />
      </>
    );
  },
};

export const AllVariants = {
  name: 'All Variants',
  render: () => {
    const [visible, setVisible] = useState(null);
    return (
      <>
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          {VARIANTS.map((v) => (
            <Button key={v} variant="default-outline" size="sm" onClick={() => setVisible(v)}>
              {v}
            </Button>
          ))}
        </div>
        {VARIANTS.map((v) => (
          <Toast
            key={v}
            variant={v}
            open={visible === v}
            onOpenChange={(o) => !o && setVisible(null)}
            title={`${v.charAt(0).toUpperCase() + v.slice(1)} toast`}
            description={`This is a ${v} notification message.`}
          />
        ))}
      </>
    );
  },
};

export const WithAction = {
  name: 'With Action',
  render: () => {
    const [open, setOpen] = useState(false);
    return (
      <>
        <Button onClick={() => setOpen(true)}>File deleted</Button>
        <Toast
          open={open}
          onOpenChange={setOpen}
          title="File deleted"
          description="report-2026.pdf has been moved to trash."
          action={<Button size="sm" variant="default-outline">Undo</Button>}
          actionLabel="Undo deletion"
        />
      </>
    );
  },
};
