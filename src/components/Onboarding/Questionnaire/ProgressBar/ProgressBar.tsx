import { LinearProgress } from '@mui/material';

const ProgressBar = ({
  percentageProgress,
}: {
  percentageProgress: number;
}) => {
  return (
    <LinearProgress
      variant="determinate"
      value={percentageProgress}
      sx={{
        background: (theme) => theme.palette.grey[300],
        height: (theme) => theme.spacing(1),
        borderRadius: (theme) => theme.spacing(0.5),
      }}
    />
  );
};

export default ProgressBar;
