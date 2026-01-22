import { Meta, StoryObj } from '@storybook/nextjs-vite';

import ImpactCard from './ImpactCard';

const meta = {
  title: 'Pages/Dashboard/ImpactCard',
  component: ImpactCard,
  decorators: [
    (Story) => (
      <div style={{ margin: '2rem', maxWidth: '520px' }}>
        <Story />
      </div>
    ),
  ],
  tags: ['autodocs'],
} satisfies Meta<typeof ImpactCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
