import { Meta, StoryObj } from '@storybook/nextjs-vite';

import IndividualActivity from './IndividualActivity';

const meta = {
  title: 'Pages/Assessment/ActivityCard/IndividualActivity',
  component: IndividualActivity,
  decorators: [
    (Story) => (
      <div style={{ margin: '2rem' }}>
        <Story />
      </div>
    ),
  ],
  tags: ['autodocs'],
} satisfies Meta<typeof IndividualActivity>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Completed: Story = {
  args: {
    title: 'Completed Planning & Logistics assessment',
    timeOfActivity: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
    status: 'success',
  },
};

export const Primary: Story = {
  args: {
    title: 'Updated Information Phase responses',
    timeOfActivity: new Date(Date.now() - 1000 * 60 * 60 * 24), // 1 day ago
    status: 'primary',
  },
};

export const Error: Story = {
  args: {
    title: 'Started digital maturity assessment',
    timeOfActivity: new Date(Date.now() - 1000 * 60 * 60 * 24 * 3), // 3 days ago
    status: 'error',
  },
};
