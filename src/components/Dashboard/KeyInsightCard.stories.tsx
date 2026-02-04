import { Meta, StoryObj } from '@storybook/nextjs-vite';

import KeyInsightCard from './KeyInsightCard';

const meta = {
  title: 'Pages/Dashboard/KeyInsightCard',
  component: KeyInsightCard,
  decorators: [
    (Story) => (
      <div style={{ margin: '2rem', maxWidth: '520px' }}>
        <Story />
      </div>
    ),
  ],
  tags: ['autodocs'],
} satisfies Meta<typeof KeyInsightCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const BillingInsight: Story = {
  args: {
    title: 'Billing is your biggest growth opportunity',
    description: (
      <>
        Automating invoicing and payment tracking could save you{' '}
        <b>6-8 hours per month</b> and reduce late payments.
      </>
    ),
    primaryAction: {
      label: 'Improve billing',
      href: '/assessment?phase=billing',
    },
    secondaryAction: {
      label: 'View details',
      href: '/assessment?phase=billing',
    },
  },
};

export const AftercareInsight: Story = {
  args: {
    title: 'Aftercare is yet underdeveloped',
    description: (
      <>
        Simple follow-ups after doing a job could increase{' '}
        <b>repeat customers</b> and referrals.
      </>
    ),
    primaryAction: {
      label: 'Strengthen aftercare',
      href: '/assessment?phase=aftercare',
    },
    secondaryAction: {
      label: 'View details',
      href: '/assessment?phase=aftercare',
    },
  },
};

export const WithoutSecondaryAction: Story = {
  args: {
    title: 'Planning efficiency can be improved',
    description:
      'Implementing digital project planning tools could streamline your workflow and reduce scheduling conflicts.',
    primaryAction: {
      label: 'Improve planning',
      href: '/assessment?phase=planning',
    },
  },
};
