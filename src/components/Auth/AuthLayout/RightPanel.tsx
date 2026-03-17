import { Box, Grid, Paper } from '@mui/material';

interface RightPanelProps {
  children: React.ReactNode;
}

const RightPanel = ({ children }: RightPanelProps) => {
  return (
    <Grid
      size={{ xs: 12, md: 6 }}
      sx={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '100vh',
        bgcolor: 'white',
        py: 4,
        px: 2,
      }}
    >
      <Paper
        elevation={0}
        sx={{
          width: '100%',
          maxWidth: 480,
          p: { xs: 3, sm: 5 },
          border: '1px solid',
          borderColor: 'greyscale.100',
          borderRadius: 2,
          boxShadow: '0px 2px 4px 0px rgba(23, 23, 23, 0.06)',
        }}
      >
        <Box display="flex" flexDirection="column" alignItems="center" gap={2}>
          {children}
        </Box>
      </Paper>
    </Grid>
  );
};

export default RightPanel;
