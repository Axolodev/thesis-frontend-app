'use client';

import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  cssVariables: true,
  typography: {
    fontFamily: `Lato, sans-serif`,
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
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          fontFamily: `sans-serif`,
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
      styleOverrides: {
        root: {
          fontFamily: `sans-serif`,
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
