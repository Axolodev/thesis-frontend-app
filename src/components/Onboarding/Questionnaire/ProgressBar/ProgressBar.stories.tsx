import { Meta, StoryObj } from '@storybook/nextjs-vite';

import ProgressBarLayout from '.';
import ProgressBarSkeleton from './Skeleton';

const meta = {
  title: 'Pages/Onboarding/Questionnaire/Progress Bar',
  component: ProgressBarLayout,
  decorators: [
    (Story) => (
      <div style={{ margin: '2rem' }}>
        <Story />
      </div>
    ),
  ],
  tags: ['autodocs'],
} satisfies Meta<typeof ProgressBarLayout>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Base: Story = {
  args: {
    currentValue: 3,
    minValue: 0,
    maxValue: 10,
  },
};

export const Skeleton = {
  render: () => <ProgressBarSkeleton />,
};
