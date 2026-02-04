import { Meta, StoryObj } from '@storybook/nextjs-vite';

import Stepper from './Stepper';

const meta = {
  title: 'Pages/Onboarding/Welcome/Steps',
  component: Stepper,
} satisfies Meta<typeof Stepper>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Base: Story = {
  args: {
    handleFinishWelcome: () => console.log('Finish Assessment'),
  },
};
