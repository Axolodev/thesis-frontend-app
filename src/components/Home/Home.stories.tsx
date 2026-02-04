import { Meta, StoryObj } from '@storybook/nextjs-vite';

import Home from './';

const meta = {
  title: 'Pages/Home',
  component: Home,
} satisfies Meta<typeof Home>;

export default meta;
type Story = StoryObj<typeof meta>;

export const FullPage: Story = {
  args: {},
};
