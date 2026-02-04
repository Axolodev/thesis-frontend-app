import { Meta, StoryObj } from '@storybook/nextjs-vite';

import CurrentLevelCard from './CurrentLevelCard';

const meta = {
  title: 'Pages/Dashboard/CurrentLevelCard',
  component: CurrentLevelCard,
  decorators: [
    (Story) => (
      <div style={{ margin: '2rem', maxWidth: '520px' }}>
        <Story />
      </div>
    ),
  ],
  tags: ['autodocs'],
} satisfies Meta<typeof CurrentLevelCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    currentLevel: 'beginner',
    progressToMaster: 45,
  },
};

export const Apprentice: Story = {
  args: {
    currentLevel: 'beginner',
    progressToMaster: 15,
  },
};

export const AlmostMaster: Story = {
  args: {
    currentLevel: 'intermediate',
    progressToMaster: 85,
  },
};

export const Master: Story = {
  args: {
    currentLevel: 'master',
    progressToMaster: 100,
  },
};
