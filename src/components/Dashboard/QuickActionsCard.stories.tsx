import { Meta, StoryObj } from '@storybook/nextjs-vite';

import QuickActionsCard from './QuickActionsCard';

const meta = {
  title: 'Pages/Dashboard/QuickActionsCard',
  component: QuickActionsCard,
  decorators: [
    (Story) => (
      <div style={{ margin: '2rem', maxWidth: '508px' }}>
        <Story />
      </div>
    ),
  ],
  tags: ['autodocs'],
} satisfies Meta<typeof QuickActionsCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {},
};

export const WithHandlers: Story = {
  args: {
    onRetakeQuestionnaire: () => console.log('Retake questionnaire clicked'),
    onDownloadReport: () => console.log('Download report clicked'),
    onShareResults: () => console.log('Share results clicked'),
  },
};
