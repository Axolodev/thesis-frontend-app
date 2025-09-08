import { Box } from '@mui/material';

import Logo from '../Basic/Logo';
import AccountMenu from './AccountMenu';

const Navbar = () => {
  return (
    <Box
      display="flex"
      alignItems="center"
      justifyContent="center"
      border="1px solid"
      borderColor="grey.200"
      py={{ xs: 1, sm: 1.5 }}
      minHeight={64}
    >
      <Box
        maxWidth={1160}
        width="100%"
        display="flex"
        alignItems="center"
        justifyContent={'space-between'}
        px={2}
      >
        <Logo />
        <Box display="flex" alignItems="center">
          <AccountMenu />
        </Box>
      </Box>
    </Box>
  );
};

export default Navbar;
