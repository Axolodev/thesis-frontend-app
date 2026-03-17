import { Box } from '@mui/material';

const DecorativePolygons = () => {
  return (
    <>
      <Box
        sx={{
          position: 'absolute',
          left: 50,
          top: 180,
          width: 0,
          height: 0,
          borderLeft: '40px solid transparent',
          borderRight: '40px solid transparent',
          borderBottom: '50px solid',
          borderBottomColor: 'primary.300',
          transform: 'rotate(51deg)',
          opacity: 0.6,
        }}
      />
      <Box
        sx={{
          position: 'absolute',
          left: 55,
          top: 195,
          width: 0,
          height: 0,
          borderLeft: '40px solid transparent',
          borderRight: '40px solid transparent',
          borderBottom: '50px solid',
          borderBottomColor: 'primary.400',
          transform: 'rotate(51deg)',
          opacity: 0.8,
        }}
      />

      <Box
        sx={{
          position: 'absolute',
          right: 200,
          bottom: 180,
          width: 0,
          height: 0,
          borderLeft: '40px solid transparent',
          borderRight: '40px solid transparent',
          borderBottom: '50px solid',
          borderBottomColor: 'primary.300',
          transform: 'rotate(-24deg)',
          opacity: 0.7,
        }}
      />
    </>
  );
};

export default DecorativePolygons;
