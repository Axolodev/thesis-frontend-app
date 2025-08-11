import { Box } from '@mui/material';

import TitleTypography from './TitleTypography';

const Logo = () => {
  return (
    <Box display="flex" alignItems="center" gap={0.5}>
      <Box sx={{ width: 20, height: 20, bgcolor: 'black' }} />
      <TitleTypography variant="h6">LOGO</TitleTypography>
    </Box>
  );
};

export default Logo;
