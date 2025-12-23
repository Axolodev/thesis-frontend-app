import { Meta, StoryObj } from '@storybook/nextjs-vite';

import FAQ from './FAQ';

const meta = {
  title: 'Pages/Home/Components/FAQ',
  component: FAQ,
} satisfies Meta<typeof FAQ>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Base: Story = {
  args: {},
};
