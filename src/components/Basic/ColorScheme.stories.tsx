import { Box, Grid, Typography } from '@mui/material';
import { Meta, StoryObj } from '@storybook/nextjs-vite';

import { palette } from '@/theme';

const ColorBlock = ({
  color,
  colorName,
}: {
  color: string;
  colorName: string;
}) => (
  <Grid container>
    <Grid size={6}>
      <div
        style={{
          width: 106,
          height: 56,
          backgroundColor: color,
          borderRadius: '4px',
        }}
      />
    </Grid>
    <Grid size={6} gap={1} display="flex" flexDirection="column">
      <Typography variant="body1" fontWeight="bold" color="greyscale.black">
        {colorName}
      </Typography>
      <Typography variant="body2" fontWeight="bold" color="greyscale.500">
        {color}
      </Typography>
    </Grid>
  </Grid>
);

const ColorSwatch = ({
  title,
  scheme,
}: {
  title: string;
  scheme: Record<string, string>;
}) => {
  return (
    <Box>
      <Typography variant="h3" mb={2}>
        {title} Color Scheme
      </Typography>
      {Object.entries(scheme).map(([key, value]) => (
        <Grid key={key} width={250} mb={2}>
          <ColorBlock
            color={value}
            colorName={`${title.toLowerCase()} ${key}`}
          />
        </Grid>
      ))}
    </Box>
  );
};

const meta = {
  title: 'Components/Basics/Color Scheme',
  component: ColorSwatch,
  argTypes: {
    title: {
      control: false,
    },
    scheme: {
      control: false,
    },
  },

  decorators: [
    (Story) => (
      <div style={{ margin: '1rem 2rem' }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof ColorSwatch>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Error: Story = {
  args: {
    title: 'Error',
    scheme: palette.error,
  },
};

export const Greyscale: Story = {
  args: {
    title: 'Greyscale',
    scheme: palette.greyscale,
  },
};

export const Primary: Story = {
  args: {
    title: 'Primary',
    scheme: palette.primary,
  },
};

export const Success: Story = {
  args: {
    title: 'Success',
    scheme: palette.success,
  },
};
