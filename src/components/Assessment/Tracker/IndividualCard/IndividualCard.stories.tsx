import { Meta, StoryObj } from '@storybook/nextjs-vite';
import { Box } from 'lucide-react';

import IndividualCard from '.';

const meta = {
  title: 'Pages/Assessment/Tracker/Individual Card',
  component: IndividualCard,
  tags: ['autodocs'],
  argTypes: {
    Icon: {
      control: false,
    },
  },
  args: {
    title: 'Planning & Logistics',
    description: 'Material ordering & workflow',
    Icon: Box,
  },
  decorators: [
    (Story) => (
      <div style={{ margin: '2rem' }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof IndividualCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Base: Story = {
  args: {
    progress: 0,
  },
};

export const Completed: Story = {
  args: {
    progress: 100,
  },
};

export const InProgress: Story = {
  args: {
    progress: 45,
  },
};

export const XRemaining: Story = {
  args: {
    progress: 50,
    remainingCount: 2,
  },
};
