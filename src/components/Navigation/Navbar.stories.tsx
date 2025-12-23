import { Meta, StoryObj } from '@storybook/nextjs-vite';

import Navbar from './Navbar';

const meta = {
  title: 'Components/Navigation/Navbar',
  component: Navbar,
} satisfies Meta<typeof Navbar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Base: Story = {
  args: {},
};
