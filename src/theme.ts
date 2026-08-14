'use client';

import { createTheme } from '@mui/material/styles';

export const palette = {
  primary: {
    '50': '#ECEEFE',
    '100': '#D8DDFD',
    '200': '#B1BAFB',
    '300': '#8B98FB',
    '400': '#6475F7',
    '500': '#3D53F5',
    '600': '#3142C4',
    '700': '#253293',
    '800': '#182162',
    '900': '#0C1131',
    '950': '#060818',
  },
  greyscale: {
    '50': '#FCFCFC',
    '100': '#F5F5F5',
    '200': '#EEEEEE',
    '300': '#E0E0E0',
    '400': '#BDBDBD',
    '500': '#9E9E9E',
    '600': '#757575',
    '700': '#616161',
    '800': '#424242',
    '900': '#323232',
    '950': '#212121',
    black: '#171717',
  },
  error: {
    '50': '#fef4f2',
    '100': '#ffe5e1',
    '200': '#ffd0c9',
    '300': '#ffb0a2',
    '400': '#fd816c',
    '500': '#f6583d',
    '600': '#e33c1f',
    '700': '#b92d15',
    '800': '#9e2a16',
    '900': '#832919',
    '950': '#471108',
  },
  success: {
    '50': '#f0fcf5',
    '100': '#e1f8ec',
    '200': '#d2f5e2',
    '300': '#b4eecf',
    '400': '#96e7bb',
    '500': '#69dc9e',
    '600': '#5fc68e',
    '700': '#4a9a6f',
    '800': '#356e4f',
    '900': '#1f422f',
    '950': '#0a1610',
  },
  neutral: {
    main: '#F5F5F5',
    light: '#FCFCFC',
    dark: '#EEEEEE',
    contrastText: '#9E9E9E',
  },
};

const theme = createTheme({
  palette,
  cssVariables: true,
  typography: {
    fontFamily: `Lato, sans-serif`,
    h1: {
      fontSize: 56,
      lineHeight: 1.26,
    },
    h2: {
      fontSize: 48,
      lineHeight: 1.5,
    },
    h3: {
      fontSize: 40,
      lineHeight: 1.5,
    },
    h4: {
      fontSize: 32,
      lineHeight: 1.5,
    },
    h5: {
      fontSize: 28,
      lineHeight: 1.5,
    },
    h6: {
      fontSize: 24,
      lineHeight: 1.5,
    },
    title1: {
      fontSize: 18,
      lineHeight: 1.5,
    },
    title2: {
      fontSize: 16,
      lineHeight: 1.5,
    },
    body: {
      fontSize: 14,
      lineHeight: 1.5,
    },

    button: {
      fontFamily: 'Inter, sans-serif',
    },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          fontFamily: `Inter, sans-serif`,
        },
      },
    },
    MuiInputBase: {
      styleOverrides: {
        root: {
          fontFamily: `Inter, sans-serif`,
          '&.Mui-disabled': {},
        },
      },
    },
    MuiButton: {
      defaultProps: {
        disableElevation: true,
      },
      styleOverrides: {
        root: {
          fontFamily: `Inter, sans-serif`,
          textTransform: 'capitalize',
          fontWeight: 'bold',
        },

        sizeSmall: ({ theme }) => ({
          padding: theme.spacing(1, 2),
          fontSize: 14,
          lineHeight: 1.428,
        }),
        sizeMedium: ({ theme }) => ({
          padding: theme.spacing(1, 4),
          fontSize: 16,
          lineHeight: 1.5,
        }),
        sizeLarge: ({ theme }) => ({
          padding: theme.spacing(1, 6), // 16px 32px
          fontSize: 20,
          lineHeight: 1.5,
        }),
      },
    },
    MuiIconButton: {
      styleOverrides: {
        root: {
          // Guarantee a touch-friendly hit area (WCAG 2.5.5 / Apple HIG) even
          // when a button explicitly sets a smaller visual width/height —
          // min-width/min-height always win over width/height in CSS.
          minWidth: 44,
          minHeight: 44,
        },
      },
    },
    MuiTypography: {
      defaultProps: {
        variantMapping: {
          title1: 'span',
          title2: 'span',
          body: 'p',
        },
      },
    },
  },
});

export default theme;

declare module '@mui/material/styles' {
  interface Palette {
    neutral: Palette['primary'];
  }

  interface PaletteOptions {
    neutral?: PaletteOptions['primary'];
  }

  interface TypographyVariants {
    title1: React.CSSProperties;
    title2: React.CSSProperties;
    body: React.CSSProperties;
  }

  // allow configuration using `createTheme()`
  interface TypographyVariantsOptions {
    title1?: React.CSSProperties;
    title2?: React.CSSProperties;
    body?: React.CSSProperties;
  }
}

// Update the Typography's variant prop options
declare module '@mui/material/Typography' {
  interface TypographyPropsVariantOverrides {
    title1: true;
    title2: true;
    body: true;
  }
}

// Allow neutral color on Buttons
declare module '@mui/material/Button' {
  interface ButtonPropsColorOverrides {
    neutral: true;
  }
}
