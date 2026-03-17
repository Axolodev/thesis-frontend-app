import { Grid } from '@mui/material';

import LeftPanel from './LeftPanel';
import RightPanel from './RightPanel';

interface AuthLayoutProps {
  children: React.ReactNode;
}

const AuthLayout = ({ children }: AuthLayoutProps) => {
  return (
    <Grid container sx={{ minHeight: '100vh' }}>
      {children}
    </Grid>
  );
};

AuthLayout.LeftPanel = LeftPanel;
AuthLayout.RightPanel = RightPanel;

export default AuthLayout;
