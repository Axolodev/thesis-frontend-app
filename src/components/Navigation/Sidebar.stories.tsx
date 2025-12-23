import { Meta, StoryObj } from '@storybook/nextjs-vite';

import Sidebar from './Sidebar';

const meta = {
  title: 'Components/Navigation/Sidebar',
  component: Sidebar,
} satisfies Meta<typeof Sidebar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Base: Story = {
  args: {},
};
