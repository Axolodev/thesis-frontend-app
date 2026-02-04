import { Meta, StoryObj } from '@storybook/nextjs-vite';
import { Package } from 'lucide-react';

import PhaseCard from './PhaseCard';

const meta = {
  title: 'Pages/Onboarding/Questionnaire/Phase Card',
  component: PhaseCard,
  tags: ['autodocs'],
  argTypes: {
    active: {
      control: {
        type: 'boolean',
      },
      defaultValue: false,
    },
    title: {
      control: 'text',
    },
    description: {
      control: 'text',
    },
    Icon: {
      control: false,
      description:
        'A Lucide icon component. You should only pass the icon itself without rendering it, i.e. pass this prop as "Package" instead of "&lt;Package /&gt;", without the quotes.',
    },
  },
  decorators: [
    (Story) => (
      <div style={{ margin: '2rem' }}>
        <Story />
      </div>
    ),
  ],
  args: {
    Icon: Package,
    title: 'Planning & Logistics Phase',
    description:
      'Strategic planning, resource allocation, timeline management, and logistics coordination to ensure smooth project initiation and execution.',
    onClickHandler: () => {},
  },
} satisfies Meta<typeof PhaseCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const NonActiveCard: Story = {
  args: {
    active: false,
    Icon: Package,
    title: 'Planning & Logistics Phase',
    description:
      'Strategic planning, resource allocation, timeline management, and logistics coordination to ensure smooth project initiation and execution.',
  },
};

export const ActiveCard: Story = {
  args: {
    Icon: Package,
    title: 'Planning & Logistics Phase',
    description:
      'Strategic planning, resource allocation, timeline management, and logistics coordination to ensure smooth project initiation and execution.',
    active: true,
  },
};
