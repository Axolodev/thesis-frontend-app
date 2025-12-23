import { Grid, Typography } from '@mui/material';
import { Meta, StoryObj } from '@storybook/nextjs-vite';

const meta = {
  title: 'Components/Basics/Typography',
  component: Typography,
  decorators: [
    (Story) => (
      <div style={{ margin: '1rem 2rem' }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Typography>;

export default meta;

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const typographyVariants: any[] = [
  'h1',
  'h2',
  'h3',
  'h4',
  'h5',
  'h6',
  'title1',
  'title2',
  'body',
  'caption',
];

const typographyWeights = ['regular', 'bold'];

type Story = StoryObj<typeof meta>;

export const LatoFonts: Story = {
  render: (args) => (
    <Grid>
      {typographyVariants.map((variant) =>
        typographyWeights.map((weight) => (
          <Grid key={`${variant}-${weight}`} mb={6}>
            <Typography variant={'body1'} color="text.secondary">
              {variant} {weight} | Lato
            </Typography>
            <Typography
              variant={variant}
              fontWeight={weight}
              fontFamily={`Lato, sans-serif`}
              {...args}
            >
              Digitalize your product.
            </Typography>
          </Grid>
        )),
      )}
    </Grid>
  ),
};

export const InterFonts: Story = {
  render: (args) => (
    <Grid>
      {typographyVariants.map((variant) =>
        typographyWeights.map((weight) => (
          <Grid key={`${variant}-${weight}`} mb={6}>
            <Typography variant={'body1'} color="text.secondary">
              {variant} {weight} | Inter
            </Typography>
            <Typography
              variant={variant}
              fontWeight={weight}
              fontFamily={`Inter, sans-serif`}
              {...args}
            >
              Digitalize your product.
            </Typography>
          </Grid>
        )),
      )}
    </Grid>
  ),
};
