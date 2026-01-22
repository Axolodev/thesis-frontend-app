import { Meta, StoryObj } from '@storybook/nextjs-vite';

import ProgressRadarCard, { RadarDataPoint } from './ProgressRadarCard';

const meta = {
  title: 'Pages/Dashboard/ProgressRadarCard',
  component: ProgressRadarCard,
  decorators: [
    (Story) => (
      <div style={{ margin: '2rem', maxWidth: '600px' }}>
        <Story />
      </div>
    ),
  ],
  tags: ['autodocs'],
} satisfies Meta<typeof ProgressRadarCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const HighPerformer: Story = {
  args: {
    data: [
      { category: 'Planning & Logistics', value: 95, fullMark: 100 },
      { category: 'Execution', value: 90, fullMark: 100 },
      { category: 'Billing', value: 85, fullMark: 100 },
      { category: 'Aftercare', value: 88, fullMark: 100 },
      { category: 'Controlling', value: 92, fullMark: 100 },
      { category: 'Information', value: 87, fullMark: 100 },
    ] as RadarDataPoint[],
  },
};

export const Beginner: Story = {
  args: {
    data: [
      { category: 'Planning & Logistics', value: 25, fullMark: 100 },
      { category: 'Execution', value: 20, fullMark: 100 },
      { category: 'Billing', value: 15, fullMark: 100 },
      { category: 'Aftercare', value: 10, fullMark: 100 },
      { category: 'Controlling', value: 30, fullMark: 100 },
      { category: 'Information', value: 35, fullMark: 100 },
    ] as RadarDataPoint[],
  },
};

export const Unbalanced: Story = {
  args: {
    data: [
      { category: 'Planning & Logistics', value: 90, fullMark: 100 },
      { category: 'Execution', value: 85, fullMark: 100 },
      { category: 'Billing', value: 20, fullMark: 100 },
      { category: 'Aftercare', value: 15, fullMark: 100 },
      { category: 'Controlling', value: 75, fullMark: 100 },
      { category: 'Information', value: 80, fullMark: 100 },
    ] as RadarDataPoint[],
  },
};
