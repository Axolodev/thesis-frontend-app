import { Meta, StoryObj } from '@storybook/nextjs-vite';

import TextField from './TextField';

const meta = {
  title: 'Components/Input/Text Field',
  component: TextField,
  decorators: [
    (Story) => (
      <div style={{ padding: '2rem' }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof TextField>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Base: Story = {
  args: {
    label: 'Text Field',
    id: 'text-field',
    inputProps: {
      placeholder: 'Enter text here',
    },
  },
};
