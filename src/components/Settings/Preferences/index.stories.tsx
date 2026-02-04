import { Meta, StoryObj } from '@storybook/nextjs-vite';

import PreferencesSection from '.';

const meta = {
  title: 'Pages/Settings/Preferences',
  component: PreferencesSection,
  decorators: [
    (Story) => (
      <div style={{ margin: '2rem' }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof PreferencesSection>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Base: Story = {
  args: {},
};
