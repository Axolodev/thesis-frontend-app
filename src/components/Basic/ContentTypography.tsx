import { Typography, TypographyProps } from '@mui/material';

const ContentTypography = ({ children, ...restProps }: TypographyProps) => (
  <Typography {...restProps} fontFamily={`Lato, sans-serif`}>
    {children}
  </Typography>
);

export default ContentTypography;
