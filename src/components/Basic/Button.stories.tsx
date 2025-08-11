import { Meta, StoryObj } from '@storybook/nextjs-vite';

import Button from './Button';

const meta = {
  title: 'Basics/Button',
  component: Button,
  tags: ['autodocs'],
  argTypes: {
    variant: {
      options: ['contained', 'outlined', 'text'],
      control: { type: 'radio' },
    },
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
  args: {
    children: 'Click Me',
    variant: 'contained',
  },
};

export const Outlined: Story = {
  args: {
    children: 'Click Me',
    variant: 'outlined',
  },
};

export const Text: Story = {
  args: {
    children: 'Click Me',
    variant: 'text',
  },
};
