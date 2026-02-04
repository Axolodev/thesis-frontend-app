import { Meta, StoryObj } from '@storybook/nextjs-vite';

import Tracker from '.';

const meta = {
  title: 'Pages/Assessment/Tracker',
  component: Tracker,
  decorators: [
    (Story) => (
      <div style={{ margin: '2rem' }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Tracker>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Base: Story = {
  args: {},
};
