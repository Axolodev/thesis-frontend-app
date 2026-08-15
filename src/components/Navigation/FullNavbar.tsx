'use client';

import { Box, IconButton } from '@mui/material';
import { BellIcon, MenuIcon } from 'lucide-react';
import { useTranslations } from 'next-intl';

import SearchInput from '../Input/SearchInput';
import AccountMenu from './AccountMenu';
import LanguageSelector from './LanguageSelector';

interface FullNavbarProps {
  /** Called when the mobile hamburger button is tapped, to open the sidebar drawer. */
  onMenuClick?: () => void;
}

const Navbar = ({ onMenuClick }: FullNavbarProps) => {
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
        gap={1}
        px={{ xs: 2, md: 4 }}
      >
        <Box display="flex" alignItems="center" gap={1} minWidth={0} flex={1}>
          <IconButton
            aria-label={t('navigation.openMenu')}
            onClick={onMenuClick}
            sx={{
              display: { xs: 'inline-flex', md: 'none' },
              color: 'greyscale.black',
              flexShrink: 0,
            }}
          >
            <MenuIcon size={22} />
          </IconButton>
          <Box minWidth={0} flex={1} maxWidth={{ xs: '100%', sm: 320 }}>
            {/* <SearchInput
              placeholder={t('search.placeholder')}
              id="search-input"
            /> */}
          </Box>
        </Box>
        <Box display="flex" alignItems="center" flexShrink={0}>
          <LanguageSelector />
          <Box>
            <IconButton
              aria-label={t('navigation.notifications')}
              sx={{ p: 1, color: 'greyscale.black' }}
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
