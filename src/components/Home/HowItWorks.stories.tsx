import { Meta, StoryObj } from '@storybook/nextjs-vite';

import HowItWorks from './HowItWorks';

const meta = {
  title: 'Pages/Home/Components/HowItWorks',
  component: HowItWorks,
} satisfies Meta<typeof HowItWorks>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Base: Story = {
  args: {},
};
