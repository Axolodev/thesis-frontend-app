import { Meta, StoryObj } from '@storybook/nextjs-vite';
import { Play, SparkleIcon } from 'lucide-react';

import ShortcutCard from './ShortcutCard';

const meta = {
  title: 'Pages/Assessment/ShortcutCard',
  component: ShortcutCard,
  decorators: [
    (Story) => (
      <div style={{ margin: '2rem' }}>
        <Story />
      </div>
    ),
  ],
  tags: ['autodocs'],
} satisfies Meta<typeof ShortcutCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const ContinueAssessment: Story = {
  args: {
    title: 'Continue Assessment',
    subtitle: 'Resume where you left off',
    description:
      "You're currently working on the Execution Phase. Complete all sections and the remaining questions to get personalized recommendations.",
    Icon: Play,
    buttonText: 'Continue Assessment',
    href: '',
  },
};

export const AIInsights: Story = {
  args: {
    title: 'AI Insights',
    subtitle: 'Based on your current progress',
    description:
      "Your Planning & Logistics score shows strong digital maturity. We've identified 3 tools that could enhance your Information Phase workflow.",
    Icon: SparkleIcon,
    buttonText: 'View Recommendations',
    href: '',
  },
};
