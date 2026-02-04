import { Meta, StoryObj } from '@storybook/nextjs-vite';

import selectionQuestionOptions from '@/lib/testContent/selectionQuestionOptions';

import SelectionQuestion from './SelectionQuestion';

const meta = {
  title: 'Pages/Onboarding/Questionnaire/Selection Question',
  component: SelectionQuestion,
  decorators: [
    (Story) => (
      <div style={{ margin: '1rem' }}>
        <Story />
      </div>
    ),
  ],
  argTypes: {
    label: { control: 'text' },
    name: { control: false },
    options: { control: false },
    defaultCheckedOptionIndex: { control: 'number' },
  },
  args: {
    options: selectionQuestionOptions,
    name: 'radio-buttons-group',
    defaultCheckedOptionIndex: 0,
  },
  tags: ['autodocs'],
} satisfies Meta<typeof SelectionQuestion>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Base: Story = {
  args: {
    label: 'Basic Manual Tracking',
  },
};

export const DefaultOptionDifferentTo0: Story = {
  args: {
    label: 'Default Option Different to 0',
    defaultCheckedOptionIndex: 3,
  },
};
