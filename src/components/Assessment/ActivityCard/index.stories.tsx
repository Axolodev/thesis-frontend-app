import { Meta, StoryObj } from '@storybook/nextjs-vite';

import ActivityCard from '.';

const meta = {
  title: 'Pages/Assessment/ActivityCard',
  component: ActivityCard,
  decorators: [
    (Story) => (
      <div style={{ margin: '2rem' }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof ActivityCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Base: Story = {
  args: {
    individualActivities: [
      {
        title: 'Completed Planning & Logistics assessment',
        timeOfActivity: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
        status: 'success',
      },
      {
        title: 'Updated Information Phase responses',
        timeOfActivity: new Date(Date.now() - 1000 * 60 * 60 * 24), // 1 day ago
        status: 'primary',
      },
      {
        title: 'Started digital maturity assessment',
        timeOfActivity: new Date(Date.now() - 1000 * 60 * 60 * 24 * 3), // 3 days ago
        status: 'error',
      },
    ],
  },
};
