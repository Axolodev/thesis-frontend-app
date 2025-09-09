import { Typography, TypographyProps } from '@mui/material';

const TitleTypography = ({ children, ...restProps }: TypographyProps) => (
  <Typography {...restProps} fontFamily={`Lato, sans-serif`}>
    {children}
  </Typography>
);

export default TitleTypography;
