import { Meta, StoryObj } from '@storybook/nextjs-vite';

import UpcomingTasksCard from '.';

const meta = {
  title: 'Pages/Dashboard/UpcomingTasksCard',
  component: UpcomingTasksCard,
  decorators: [
    (Story) => (
      <div style={{ margin: '2rem', maxWidth: '475px' }}>
        <Story />
      </div>
    ),
  ],
  tags: ['autodocs'],
} satisfies Meta<typeof UpcomingTasksCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
