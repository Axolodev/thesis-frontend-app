'use client';

import {
  Box,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Toolbar,
} from '@mui/material';
import {
  CompassIcon,
  LogOutIcon,
  MonitorSmartphoneIcon,
  SettingsIcon,
  UserRoundSearchIcon,
} from 'lucide-react';
import { useTranslations } from 'next-intl';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useRouter } from 'next/navigation';
import { useCallback } from 'react';

import { TitleTypography } from '../Basic';
import Logo from '../Basic/Logo';

const drawerWidth = 180;
const activeLinkColor = 'greyscale.800';
const inactiveLinkColor = 'greyscale.600';

const sidebarLinks = [
  /* { textContentKey: 'dashboard', Icon: CompassIcon, path: '/dashboard' }, */
  {
    textContentKey: 'digitalisation',
    Icon: MonitorSmartphoneIcon,
    path: '/digitalisation',
  },
  /*   {
    textContentKey: 'assessment',
    Icon: UserRoundSearchIcon,
    path: '/assessment',
  }, */
  { textContentKey: 'settings', Icon: SettingsIcon, path: '/settings' },
];

const Sidebar = () => {
  const currentPath = usePathname();
  const activeLinkIndex = sidebarLinks.findIndex(
    (link) => currentPath === link.path,
  );
  const t = useTranslations('ui.navigation');
  const router = useRouter();

  const getLinkColor = useCallback(
    (index: number) => {
      return index === activeLinkIndex ? activeLinkColor : inactiveLinkColor;
    },
    [activeLinkIndex],
  );

  return (
    <Drawer
      sx={{
        width: drawerWidth,
        flexShrink: 0,
        '& .MuiDrawer-paper': {
          width: drawerWidth,
          boxSizing: 'border-box',
          backgroundColor: 'white',
          border: 1,
          borderColor: 'greyscale.100',
        },
      }}
      variant="permanent"
      anchor="left"
    >
      <Toolbar>
        <Box pt={4} pb={2} px={1}>
          <Logo />
        </Box>
      </Toolbar>
      <Box
        display={'flex'}
        flexDirection="column"
        justifyContent="space-between"
        height="100%"
      >
        <List sx={{ px: 2, py: 0 }}>
          {sidebarLinks.map((link, index) => (
            <ListItem key={link.textContentKey} disablePadding sx={{ mb: 0.5 }}>
              <ListItemButton
                LinkComponent={Link}
                href={link.path}
                sx={{
                  gap: 1,
                  px: 1,
                  borderRadius: 1,
                  bgcolor:
                    activeLinkIndex === index ? 'greyscale.100' : 'transparent',
                }}
              >
                <ListItemIcon
                  sx={{
                    minWidth: 'initial',
                    height: 22,
                    width: '22px',
                    color: getLinkColor(index),
                  }}
                >
                  <link.Icon strokeWidth={1.25} />
                </ListItemIcon>
                <ListItemText>
                  <TitleTypography
                    variant="body"
                    color={getLinkColor(index)}
                    fontWeight={activeLinkIndex === index ? 'bold' : 'normal'}
                  >
                    {t(link.textContentKey)}
                  </TitleTypography>
                </ListItemText>
              </ListItemButton>
            </ListItem>
          ))}
        </List>
        <Box display="flex" alignItems="center" px={2} pb={3} gap={1}>
          <ListItemButton
            sx={{ gap: 1, px: 1, borderRadius: 1 }}
            onClick={() => {
              router.push('/');
            }}
          >
            <ListItemIcon
              sx={{
                minWidth: 'initial',
                height: 22,
                width: '22px',
                color: inactiveLinkColor,
              }}
            >
              <LogOutIcon />
            </ListItemIcon>
            <ListItemText>
              <TitleTypography variant="body" color={inactiveLinkColor}>
                {t('logout')}
              </TitleTypography>
            </ListItemText>
          </ListItemButton>
        </Box>
      </Box>
    </Drawer>
  );
};

export default Sidebar;
