import { Box } from '@mui/material';
import { Meta, StoryObj } from '@storybook/nextjs-vite';

import LanguageSelector from './LanguageSelector';

const meta = {
  title: 'Components/Navigation/Language Selector',
  component: LanguageSelector,
  parameters: {
    layout: 'centered',
  },
  decorators: [
    (Story) => (
      <Box p={4} bgcolor="greyscale.50">
        <Story />
      </Box>
    ),
  ],
} satisfies Meta<typeof LanguageSelector>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Base: Story = {
  args: {},
};

/**
 * Matches the placement used below the Login/Sign up buttons on the
 * auth pages, and in the top-right corner of the homepage/dashboard navbars:
 * click the trigger to open the dropdown with both supported languages.
 */
export const Opened: Story = {
  args: {},
  play: async ({ canvasElement, step }) => {
    const { within, userEvent } = await import('storybook/test');
    const canvas = within(canvasElement);
    await step('Open the language dropdown', async () => {
      const trigger = canvas.getByRole('button');
      await userEvent.click(trigger);
    });
  },
};
