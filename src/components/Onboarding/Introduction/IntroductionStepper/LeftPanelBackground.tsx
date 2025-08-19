import { Box } from '@mui/material';

const LeftPanelBackground = () => {
  return (
    <Box
      sx={{ left: 0, top: 0 }}
      position={'absolute'}
      height="100%"
      width={'100%'}
      padding={'inherit'}
    />
  );
};

export default LeftPanelBackground;
