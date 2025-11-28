import { Typography, TypographyProps } from '@mui/material';

const TitleTypography = ({ children, ...restProps }: TypographyProps) => (
  <Typography {...restProps} fontFamily={`Inter, sans-serif`}>
    {children}
  </Typography>
);

export default TitleTypography;
