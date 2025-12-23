import { Meta, StoryObj } from '@storybook/nextjs-vite';

import Features from './Features';

const meta = {
  title: 'Pages/Home/Components/Features',
  component: Features,
} satisfies Meta<typeof Features>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Base: Story = {
  args: {},
};
