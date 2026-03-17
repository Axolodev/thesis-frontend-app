import { Meta, StoryObj } from '@storybook/nextjs-vite';

import Hero from './Hero';

const meta = {
  title: 'Pages/Home/Components/Hero',
  component: Hero,
} satisfies Meta<typeof Hero>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Base: Story = {
  args: {
    ctaURL: '#',
  },
};
