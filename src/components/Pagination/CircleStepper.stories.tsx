import { Meta, StoryObj } from '@storybook/nextjs-vite';

import CircleStepper from './CircleStepper';

const meta = {
  title: 'Components/Pagination/Circle Stepper Pagination',
  component: CircleStepper,
  tags: ['autodocs'],
  argTypes: {
    activeStep: {
      control: {
        type: 'number',
        min: 0,
        max: 10,
        step: 1,
      },
      defaultValue: 0,
    },
    totalSteps: {
      control: {
        type: 'number',
        min: 1,
        max: 10,
        step: 1,
      },
      defaultValue: 5,
    },
  },
  decorators: [
    (Story) => (
      <div style={{ margin: '2rem' }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof CircleStepper>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    activeStep: 0,
    totalSteps: 5,
  },
};
