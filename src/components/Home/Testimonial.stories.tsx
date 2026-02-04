import { Meta, StoryObj } from '@storybook/nextjs-vite';

import Testimonial from './Testimonial';

const meta = {
  title: 'Pages/Home/Components/Testimonial',
  component: Testimonial,
} satisfies Meta<typeof Testimonial>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Base: Story = {
  args: {},
};
