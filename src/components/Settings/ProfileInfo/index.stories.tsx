import { Meta, StoryObj } from '@storybook/nextjs-vite';

import ProfileInfo from './';

const meta = {
  title: 'Pages/Settings/Profile Info',
  component: ProfileInfo,
  decorators: [
    (Story) => (
      <div style={{ margin: '2rem' }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof ProfileInfo>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Base: Story = {
  args: {},
};
