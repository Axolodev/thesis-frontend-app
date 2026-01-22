import { Meta, StoryObj } from '@storybook/nextjs-vite';

import StatusBadge from './StatusBadge';

const meta = {
  title: 'Pages/Dashboard/StatusBadge',
  component: StatusBadge,
  decorators: [
    (Story) => (
      <div style={{ margin: '2rem' }}>
        <Story />
      </div>
    ),
  ],
  tags: ['autodocs'],
} satisfies Meta<typeof StatusBadge>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    level: 'Digital Journeyman',
    stars: 3,
  },
};

export const OneStar: Story = {
  args: {
    level: 'Digital Apprentice',
    stars: 1,
  },
};

export const TwoStars: Story = {
  args: {
    level: 'Digital Craftsman',
    stars: 2,
  },
};

export const ThreeStars: Story = {
  args: {
    level: 'Digital Master',
    stars: 3,
  },
};
