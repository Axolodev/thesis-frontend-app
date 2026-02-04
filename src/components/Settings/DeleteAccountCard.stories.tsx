import { Meta, StoryObj } from '@storybook/nextjs-vite';

import DeleteAccountCard from './DeleteAccountCard';

const meta = {
  title: 'Pages/Settings/Delete Account Card',
  component: DeleteAccountCard,
  decorators: [
    (Story) => (
      <div style={{ margin: '2rem' }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof DeleteAccountCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Base: Story = {
  args: {},
};
