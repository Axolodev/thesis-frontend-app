import { Meta, StoryObj } from '@storybook/nextjs-vite';

import SearchInput from './SearchInput';

const meta = {
  title: 'Components/Input/Search',
  component: SearchInput,
  tags: ['autodocs'],
  argTypes: {
    onChange: {
      control: false,
    },
    id: {
      control: false,
    },
  },
  decorators: [
    (Story) => (
      <div style={{ margin: '2rem' }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof SearchInput>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Base: Story = {
  args: {
    placeholder: 'Search...',
    id: 'search-input',
  },
};
