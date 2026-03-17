import { Meta, StoryObj } from '@storybook/nextjs-vite';

import CallToAction from './CallToAction';

const meta = {
  title: 'Pages/Home/Components/CallToAction',
  component: CallToAction,
} satisfies Meta<typeof CallToAction>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Base: Story = {
  args: {
    ctaURL: '#',
  },
};
