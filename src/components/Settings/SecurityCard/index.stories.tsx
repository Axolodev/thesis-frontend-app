import { Meta, StoryObj } from '@storybook/nextjs-vite';

import Security from '.';

const meta = {
  title: 'Pages/Settings/Security',
  component: Security,
  decorators: [
    (Story) => (
      <div style={{ margin: '2rem' }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Security>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Base: Story = {
  args: {
    onSaveNewPassword: async () => {},
  },
};
