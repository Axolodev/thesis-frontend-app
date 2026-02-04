import { Meta, StoryObj } from '@storybook/nextjs-vite';

import PasswordField from './PasswordField';

const meta = {
  title: 'Components/Input/Password Field',
  component: PasswordField,
  decorators: [
    (Story) => (
      <div style={{ margin: '2rem' }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof PasswordField>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Base: Story = {
  args: {
    label: 'Password',
    id: 'password-field',
    inputProps: {
      placeholder: 'Enter your password',
    },
  },
};
