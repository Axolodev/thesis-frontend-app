import { Box } from '@mui/material';

import TitleTypography from './TitleTypography';

const Logo = () => {
  return (
    <Box display="flex" alignItems="center" gap={0.5}>
      <Box
        sx={{
          width: 20,
          height: 20,
          bgcolor: 'primary.main',
          outline: '1px solid white',
        }}
      />
      <TitleTypography variant="title1" fontWeight="bold">
        LOGO
      </TitleTypography>
    </Box>
  );
};

export default Logo;
