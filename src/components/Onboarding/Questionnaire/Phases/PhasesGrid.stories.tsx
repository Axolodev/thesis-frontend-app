import { Meta, StoryObj } from '@storybook/nextjs-vite';
import { useState } from 'react';

import phases from '@/lib/testContent/phases';

import PhasesGrid from './PhasesGrid';

const PhasesGridTest = () => {
  const [activeElementIndex, setActiveElementIndex] = useState(0);

  const handlePhaseClick = (index: number) => {
    setActiveElementIndex(index);
  };

  return (
    <PhasesGrid
      phases={phases}
      handlePhaseClick={handlePhaseClick}
      activeElementIndex={activeElementIndex}
    />
  );
};

const meta = {
  title: 'Pages/Onboarding/Questionnaire/Phases Grid',
  component: PhasesGridTest,
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <div style={{ margin: '2rem' }}>
        <Story />
      </div>
    ),
  ],
  args: {
    phases,
  },
} satisfies Meta<typeof PhasesGridTest>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Base: Story = {};
