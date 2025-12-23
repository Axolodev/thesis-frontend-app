import { Meta, StoryObj } from '@storybook/nextjs-vite';

import FullNavbar from './FullNavbar';

const meta = {
  title: 'Components/Navigation/Full Navbar',
  component: FullNavbar,
} satisfies Meta<typeof FullNavbar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Base: Story = {
  args: {},
};
