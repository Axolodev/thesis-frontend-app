'use client';

import { Box, IconButton } from '@mui/material';
import { BellIcon } from 'lucide-react';
import { useTranslations } from 'next-intl';

import SearchInput from '../Input/SearchInput';
import AccountMenu from './AccountMenu';
import LanguageSelector from './LanguageSelector';

const Navbar = () => {
  const t = useTranslations('ui');

  return (
    <Box
      display="flex"
      alignItems="center"
      justifyContent="center"
      border="1px solid"
      borderColor="greyscale.100"
      bgcolor="greyscale.50"
      py={{ xs: 1, sm: 1.5 }}
      minHeight={64}
    >
      <Box
        maxWidth={1240}
        width="100%"
        display="flex"
        alignItems="center"
        justifyContent={'space-between'}
        px={4}
      >
        <Box>
          <SearchInput
            placeholder={t('search.placeholder')}
            id="search-input"
          />
        </Box>
        <Box display="flex" alignItems="center">
          <LanguageSelector />
          <Box>
            <IconButton
              aria-label={t('navigation.notifications')}
              sx={{ p: 1, width: 40, height: 40, color: 'greyscale.black' }}
            >
              <BellIcon width={18} />
            </IconButton>
          </Box>
          <AccountMenu />
        </Box>
      </Box>
    </Box>
  );
};

export default Navbar;
